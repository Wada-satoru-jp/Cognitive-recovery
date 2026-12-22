#!/usr/bin/env python3
"""
Cognitive recovery フローシミュレーター（v0.4.1）

index.html の会話エンジン（effects / 条件式 / condition ノード / showIf / 別シナリオ遷移 /
アクションの成功・未達 / ノード遷移ごとの時刻追従）を Python で再現し、
時間帯 × 曜日 × 訪問パターンの全組み合わせで全分岐を総当たりする。

検出するもの（FAIL）:
  - 存在しないノードへの遷移
  - condition ノードの連鎖が 12 ホップを超える（アプリ側で無反応になる）
  - condition ノードでどのルールにも合わず fallback も無い（無言でトップに戻る）
  - 次の無い会話ノード（ending 以外の行き止まり）
  - 到達した選択画面で、表示できる選択肢が 0 件
  - どのエンディングにもたどり着けない「出口の無いループ」
検出するもの（WARN）:
  - 一度も到達しないノード（全条件の組み合わせで）

使い方:
  python3 scripts/simulate_flows.py            # 検証のみ（結果を標準出力）
  python3 scripts/simulate_flows.py --report   # シミュレーション結果.md を書き出す
  python3 scripts/simulate_flows.py --walk     # 代表ペルソナの通し再生のみ表示
  python3 scripts/simulate_flows.py --quick    # 代表時間帯・平日のみの高速チェック（verify_app.py から呼ばれる）
"""
import json
import os
import re
import sys
from collections import defaultdict, deque

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "data", "scenario_data.json")
REPORT = os.path.join(ROOT, "シミュレーション結果.md")
MAX_HOPS = 12
STATE_CAP = 60000

# ---------------------------------------------------------------- engine
def parse_scalar(raw):
    s = str(raw if raw is not None else "").strip()
    s = re.sub(r'^["\']|["\']$', "", s)
    if s == "true":
        return True
    if s == "false":
        return False
    try:
        if s != "":
            f = float(s)
            return int(f) if f.is_integer() else f
    except ValueError:
        pass
    return s


def num(v):
    try:
        if v is None or v == "" or isinstance(v, bool):
            return float(v) if isinstance(v, bool) else None
        return float(v)
    except (TypeError, ValueError):
        return None


def apply_effects(vars_, eff):
    if not eff:
        return
    for expr in [x.strip() for x in re.split(r"[,;\n]+", str(eff)) if x.strip()]:
        m = re.match(r"^([a-zA-Z0-9_]+)\s*(\+=|-=|\*=|/=|=)\s*(.+)$", expr)
        if not m:
            continue
        k, op, v = m.group(1), m.group(2), parse_scalar(m.group(3))
        cur = num(vars_.get(k)) or 0
        if op == "+=":
            vars_[k] = cur + (num(v) or 0)
        elif op == "-=":
            vars_[k] = cur - (num(v) or 0)
        elif op == "*=":
            vars_[k] = round(cur * (num(v) or 1), 2)
        elif op == "/=":
            vars_[k] = round(cur / (num(v) or 1), 2)
        else:
            vars_[k] = v
        if k in ("reason", "lastReason"):
            vars_["lastReason"] = str(v)


def s_(v):
    if v is None:
        return ""
    if isinstance(v, float) and v.is_integer():
        return str(int(v))
    return str(v)


def eval_atom(vars_, atom):
    a = str(atom or "").strip()
    if not a:
        return True
    m = re.match(r"^([a-zA-Z0-9_]+)\s*(>=|<=|!=|==|~=|!~|=|>|<)\s*(.+)$", a)
    if not m:
        return bool(vars_.get(a))
    lhs = vars_.get(m.group(1))
    op = m.group(2)
    raw = m.group(3).strip()
    rhs = parse_scalar(raw)
    if re.match(r"^[a-zA-Z_][a-zA-Z0-9_]*$", raw) and raw not in ("true", "false") and raw in vars_:
        rhs = vars_[raw]
    ln, rn = num(lhs), num(rhs)
    both = lhs is not None and lhs != "" and ln is not None and rn is not None
    if op == ">=": return both and ln >= rn
    if op == "<=": return both and ln <= rn
    if op == ">": return both and ln > rn
    if op == "<": return both and ln < rn
    L = s_(lhs)
    R = s_(rhs)
    if op == "~=": return R in L
    if op == "!~": return R not in L
    if op == "!=": return L != R
    return L == R


def eval_cond(vars_, c):
    c = str(c or "").strip()
    if not c:
        return True
    return any(all(eval_atom(vars_, a) for a in o.split("&&")) for o in c.split("||"))


def interp(vars_, text):
    return re.sub(r"\{\{\s*([a-zA-Z0-9_]+)\s*\}\}", lambda m: s_(vars_.get(m.group(1), "")), str(text or ""))


def slot(h):
    if 0 <= h <= 4: return "late_night", "深夜"
    if 5 <= h <= 10: return "morning", "朝"
    if 11 <= h <= 16: return "daytime", "昼"
    if 17 <= h <= 20: return "evening", "夕方"
    return "night", "夜"


def refresh_clock(v):
    total = v["_clock"]  # 開始時刻からの経過分を含む「分」
    h = int(total // 60) % 24
    v["hour"] = h
    v["minute"] = int(total % 60)
    v["timeSlot"], v["timeLabel"] = slot(h)
    v["lateHour"] = h + 24 if h < 12 else h
    v["hoursTo17"] = max(0, 17 - h)
    v["hoursTo21"] = max(0, 21 - h)
    v["sessionMin"] = int(total - v["_clock0"])


class Engine:
    def __init__(self, data):
        self.data = data
        self.sits = {s["id"]: s for s in data["situations"]}
        self.nodes = {sid: {n["id"]: n for n in s["nodes"]} for sid, s in self.sits.items()}
        self.issues = []  # (level, message)
        self.passed = set()  # condition ノードも含めて通過したノード
        self._issue_keys = set()

    def issue(self, level, msg):
        if msg not in self._issue_keys:
            self._issue_keys.add(msg)
            self.issues.append((level, msg))

    def init_vars(self, sid, hour, weekend, profile):
        v = {
            "_clock": hour * 60 + 10, "_clock0": hour * 60 + 10,
            "dayOfWeek": 6 if weekend else 2, "isWeekend": 1 if weekend else 0,
            "todayCount": profile.get("todayCount", 1), "totalCount": 10, "streakDays": 1,
            "minsSinceLastRun": profile.get("minsSince", -1),
            "hoursSinceLastRun": -1, "daysSinceLastRun": -1,
            "lastRunText": "初回", "lastReason": profile.get("lastReason", ""),
            "lastEnding": profile.get("lastEnding", ""), "lastSituationId": "",
            "lastResponseMs": 0, "lastResponseSec": 0, "avgResponseMs": 0, "avgResponseSec": 0,
            "hesitationCount": profile.get("hesitation", 0), "rushCount": profile.get("rush", 0),
            "tapPace": profile.get("pace", "normal"), "meterResponseSec": profile.get("meter", 4),
            "microStep": "対象ファイルを開く", "fatigue": 0, "stress": 0, "ambiguity": 0,
            "stepCount": 0, "actionCompleted": 0, "actionElapsedSec": 0, "actionTimedOut": 0, "actionAwayMin": 0,
        }
        for cv in self.data.get("variables") or []:
            if cv.get("name") and cv["name"] not in v:
                if cv.get("type") == "text":
                    v[cv["name"]] = str(cv.get("initialValue") or "")
                else:
                    v[cv["name"]] = num(cv.get("initialValue")) or 0
        refresh_clock(v)
        return v

    def resolve(self, sid, nid, vars_, trail, hops=0):
        """goToNode 相当。condition を解決して表示ノード（またはトップ戻り）を返す。
        random は全分岐を返す。戻り値: [(sid, node or None, vars)]"""
        if hops > MAX_HOPS:
            self.issue("FAIL", f"condition の連鎖が {MAX_HOPS} ホップ超: {sid}/{trail}")
            return [(sid, None, vars_)]
        if "/" in nid:
            sid, nid = nid.split("/", 1)
            if sid not in self.sits:
                self.issue("FAIL", f"存在しないシチュエーションへ遷移: {sid}/{nid}（{trail}から）")
                return [(sid, None, vars_)]
        n = self.nodes[sid].get(nid)
        if n:
            self.passed.add((sid, nid))
        if not n:
            self.issue("FAIL", f"存在しないノードへ遷移: {sid}/{nid}（{trail}から）")
            return [(sid, None, vars_)]
        vars_ = dict(vars_)
        refresh_clock(vars_)
        apply_effects(vars_, n.get("effects"))
        if (n.get("type") or "dialogue") == "condition":
            rules = n.get("rules") or []
            if n.get("conditionMode") == "random":
                targets = [r["nextNodeId"] for r in rules if r.get("nextNodeId")] or [n.get("fallbackNodeId")]
            else:
                hit = next((r["nextNodeId"] for r in rules if r.get("nextNodeId") and eval_cond(vars_, r.get("when"))), None)
                targets = [hit or n.get("fallbackNodeId")]
            out = []
            for t in targets:
                if not t:
                    self.issue("FAIL", f"condition がどれにも合わず fallback 無し（無言でトップへ）: {sid}/{nid} @ {vars_['hour']}時")
                    out.append((sid, None, vars_))
                else:
                    out.extend(self.resolve(sid, t, vars_, nid, hops + 1))
            return out
        vars_["stepCount"] = vars_.get("stepCount", 0) + 1
        if n.get("type") == "action":
            end = int(vars_["_clock"] + self.action_sec(n, vars_) / 60)
            vars_["timerEndTime"] = f"{end // 60 % 24}時" + (f"{end % 60}分" if end % 60 else "")
        return [(sid, n, vars_)]

    @staticmethod
    def action_sec(n, vars_):
        return int(num(vars_.get(n.get("timerSecondsVar"))) or n.get("timerSeconds") or 30)

    def successors(self, sid, n, vars_):
        """表示ノードから、ユーザー操作ごとの (ラベル, 次の遷移先ID, vars) を返す"""
        t = n.get("type") or "dialogue"
        out = []
        if t == "dialogue":
            if n.get("nextNodeId"):
                out.append(("（タップ）", n["nextNodeId"], vars_))
            else:
                self.issue("FAIL", f"次の無い会話ノード（行き止まり）: {sid}/{n['id']}")
        elif t == "choice":
            ch = n.get("choices") or []
            vis = [c for c in ch if eval_cond(vars_, c.get("showIf"))]
            if not vis:
                self.issue("FAIL", f"表示できる選択肢が0件: {sid}/{n['id']} @ {vars_['hour']}時（全件表示で代用される）")
                vis = ch
            for c in vis:
                v2 = dict(vars_)
                apply_effects(v2, c.get("effects"))
                out.append((interp(vars_, c.get("label")), c.get("nextNodeId"), v2))
        elif t == "input":
            key = n.get("varName") or "inputValue"
            mode = n.get("inputMode") or "slider"
            if mode == "time":
                for h in (1, 17):
                    v2 = dict(vars_); v2[key] = (n.get("timePrefix") or "") + f"{h}時"
                    v2[key + "Hour"] = h; v2[key + "Min"] = 60
                    out.append((f"時刻={h}時", n.get("nextNodeId"), v2))
            elif mode == "slider":
                lo = num(n.get("minValue")); hi = num(n.get("maxValue"))
                lo = 1 if lo is None else lo; hi = 10 if hi is None else hi
                vals = sorted({int(lo + (hi - lo) * r) for r in (0.05, 0.3, 0.5, 0.9)}) if hi - lo > 10 else (3, 9)
                for val in vals:
                    v2 = dict(vars_); v2[key] = val
                    out.append((f"入力={val}", n.get("nextNodeId"), v2))
            else:
                v2 = dict(vars_); v2[key] = "テスト"
                out.append(("入力=テスト", n.get("nextNodeId"), v2))
        elif t == "action":
            sec = self.action_sec(n, vars_)
            for label, key, done in ((n.get("successLabel") or "成功", "successNodeId", 1),
                                     (n.get("retryLabel") or "未達", "retryNodeId", 0)):
                v2 = dict(vars_)
                v2["_clock"] = v2["_clock"] + sec / 60.0
                v2["actionCompleted"] = done
                v2["actionAwayMin"] = sec // 60
                if n.get(key):
                    out.append((interp(vars_, label), n[key], v2))
            # 戻り先が「かかった時間」で分岐するときは、15分遅れて戻った場合も調べる
            back = self.nodes[sid].get(n.get("successNodeId") or "") or {}
            if any("actionAwayMin" in str(r.get("when")) for r in back.get("rules") or []):
                late = dict(vars_)
                late["_clock"] += sec / 60.0 + 15
                late.update(actionCompleted=1, actionAwayMin=sec // 60 + 15)
                out.append(("（遅れて）" + interp(vars_, n.get("successLabel")), n["successNodeId"], late))
        return out


# 状態の同一視キー：条件式（rules.when / showIf）で参照される変数だけで区別する。
# 数値は「その変数の条件式に出てくるしきい値の最小-1〜最大+1」に丸める（ループで無限に増える状態を防ぐ）。
COND_VARS = {}
CLOCK_VARS = {"hour", "minute", "lateHour", "timeSlot", "timeLabel", "hoursTo17", "hoursTo21", "sessionMin"}


def collect_cond_vars(data):
    names = {}
    for s in data["situations"]:
        for n in s["nodes"]:
            exprs = [r.get("when") for r in n.get("rules") or []] + [c.get("showIf") for c in n.get("choices") or []]
            for e in exprs:
                for atom in re.split(r"\|\||&&", str(e or "")):
                    m = re.match(r"^\s*([a-zA-Z0-9_]+)\s*(?:>=|<=|!=|==|~=|!~|=|>|<)?\s*(.*)$", atom)
                    if not m:
                        continue
                    k = m.group(1)
                    if k in CLOCK_VARS:
                        continue
                    names.setdefault(k, {"num": [], "str": set()})
                    raw = m.group(2).strip()
                    c = num(parse_scalar(raw))
                    if c is not None and raw != "":
                        names[k]["num"].append(c)
                    else:
                        names[k]["str"].add(s_(parse_scalar(raw)))
    return names


def clampv(k, val):
    spec = COND_VARS.get(k) or {"num": [], "str": set()}
    n = num(val)
    is_num = n is not None and not (isinstance(val, str) and not re.match(r"^-?[0-9.]+$", val.strip()))
    if is_num and k in COUNTERS:
        # += / -= で増減するカウンターは、まとめると減算の行き先が変わるので実値で区別（暴走防止に -2〜12 で頭打ち）
        return s_(max(-2, min(12, n)))
    if is_num and spec["num"]:
        # しきい値のどちら側か（＝条件式の結果が変わる境目）だけで区別する
        return tuple((n > c) - (n < c) for c in sorted(set(spec["num"])))
    if spec["str"] and not spec["num"]:
        sv = s_(val)
        # 文字列変数は「条件式に出てくる定数のどれと一致／を含むか」だけで区別する
        return tuple(sorted((c, sv == c, c in sv) for c in spec["str"]))
    return s_(val)


COUNTERS = set()


def collect_counters(data):
    out = set()
    for sit in data["situations"]:
        for n in sit["nodes"]:
            effs = [n.get("effects")] + [c.get("effects") for c in n.get("choices") or []]
            for e in effs:
                out |= set(re.findall(r"([a-zA-Z0-9_]+)\s*(?:\+=|-=|\*=|/=)", str(e or "")))
    return out


LIVE = {}  # (sid, nid) -> その先で条件式に読まれうる変数（読まれない変数は状態の区別に使わない）


def build_live(data):
    sits = {s["id"]: {n["id"]: n for n in s["nodes"]} for s in data["situations"]}
    def atoms_vars(e):
        out = set()
        for atom in re.split(r"\|\||&&", str(e or "")):
            m = re.match(r"^\s*([a-zA-Z0-9_]+)", atom)
            if m and m.group(1) not in CLOCK_VARS:
                out.add(m.group(1))
        return out
    succ, reads = {}, {}
    for sid, nodes in sits.items():
        for nid, n in nodes.items():
            r = set()
            for x in n.get("rules") or []:
                r |= atoms_vars(x.get("when"))
            for c in n.get("choices") or []:
                r |= atoms_vars(c.get("showIf"))
            reads[(sid, nid)] = r
            ts = [n.get(k) for k in ("nextNodeId", "fallbackNodeId", "successNodeId", "retryNodeId")]
            ts += [c.get("nextNodeId") for c in n.get("choices") or []] + [x.get("nextNodeId") for x in n.get("rules") or []]
            out = []
            for t in ts:
                if not t:
                    continue
                s2, n2 = (t.split("/", 1) if "/" in t else (sid, t))
                if s2 in sits and n2 in sits[s2]:
                    out.append((s2, n2))
            succ[(sid, nid)] = out
    live = {k: set(v) for k, v in reads.items()}
    changed = True
    while changed:
        changed = False
        for k, ss in succ.items():
            before = len(live[k])
            for t in ss:
                live[k] |= live[t]
            if len(live[k]) != before:
                changed = True
    LIVE.clear()
    LIVE.update({k: tuple(sorted(v)) for k, v in live.items()})


def key_of(sid, nid, v):
    names = LIVE.get((sid, nid), tuple(sorted(COND_VARS)))
    return (sid, nid, int(v["_clock"] // 60), tuple((k, clampv(k, v.get(k))) for k in names))


PROFILES = {
    "初回": {"minsSince": -1, "todayCount": 1},
    "45分以内に再訪": {"minsSince": 30, "todayCount": 2, "lastReason": "タバコ逃避"},
    "今日3回目": {"minsSince": 120, "todayCount": 3},
    "25分集中のあと": {"minsSince": 40, "todayCount": 2, "lastEnding": "25分集中：締切が一番近いファイルを開く（1時間後まで）"},
    "家を出ると決めたあと": {"minsSince": 50, "todayCount": 2, "lastEnding": "15分後に家を出る（着いたら最初の1個）"},
    "撤収した翌朝": {"minsSince": 600, "todayCount": 1, "lastEnding": "撤収完了：帰宅記録・施錠 → 米 → 充電 → 風呂"},
    "焦り気味": {"minsSince": -1, "todayCount": 1, "rush": 3, "pace": "fast", "meter": 1},
    "迷い気味": {"minsSince": -1, "todayCount": 1, "hesitation": 3, "pace": "slow", "meter": 9},
    "作図25分のあと": {"todayCount": 2, "minsSince": 40, "lastEnding": "25分集中・作図：通り芯か壁の線を1本だけ引く（17時まで）"},
    "離席中に開き直した": {"todayCount": 2, "minsSince": 8, "lastReason": "10分離席中"},
    "今日4回目": {"todayCount": 4, "minsSince": 90},
}

QUICK_PROFILES = ("初回", "離席中に開き直した", "今日3回目", "25分集中のあと", "迷い気味")


def explore(eng, sid, hour, weekend, prof):
    v0 = eng.init_vars(sid, hour, weekend, PROFILES[prof])
    start = eng.sits[sid]["startNodeId"]
    graph = {}      # key -> list of child keys
    info = {}       # key -> (sid, node_id, type)
    terminals = set()
    q = deque()
    for (s2, n, v) in eng.resolve(sid, start, v0, "start"):
        k = key_of(s2, n["id"] if n else "__HOME__", v)
        info[k] = (s2, n["id"] if n else "__HOME__", (n.get("type") if n else "home"), v)
        q.append(k)
    seen = set(q)
    while q and len(seen) < STATE_CAP:
        k = q.popleft()
        s2, nid, typ, v = info[k]
        graph[k] = []
        if nid == "__HOME__" or typ == "ending":
            terminals.add(k)
            continue
        n = eng.nodes[s2][nid]
        succ = eng.successors(s2, n, v)
        if not succ and typ != "ending":
            terminals.add(k)  # 行き止まり（issue 済み）
        for (_, nxt, v2) in succ:
            for (s3, n3, v3) in eng.resolve(s2, nxt, v2, nid):
                ck = key_of(s3, n3["id"] if n3 else "__HOME__", v3)
                graph[k].append(ck)
                if ck not in seen:
                    seen.add(ck)
                    info[ck] = (s3, n3["id"] if n3 else "__HOME__", (n3.get("type") if n3 else "home"), v3)
                    q.append(ck)
    capped = len(seen) >= STATE_CAP
    # 出口の無いループ検出：終端へ到達できる状態を逆向きに塗る
    rev = defaultdict(list)
    for a, bs in graph.items():
        for b in bs:
            rev[b].append(a)
    ok = set(terminals)
    dq = deque(terminals)
    while dq:
        b = dq.popleft()
        for a in rev[b]:
            if a not in ok:
                ok.add(a); dq.append(a)
    traps = [k for k in graph if k not in ok]
    endings = defaultdict(int)
    for k in terminals:
        endings[(info[k][0], info[k][1])] += 1
    visited_nodes = {(info[k][0], info[k][1]) for k in seen}
    return {"states": len(seen), "capped": capped, "endings": endings, "traps": traps, "info": info,
            "visited": visited_nodes}


def category(sid, nid):
    if nid == "__HOME__":
        return "トップへ戻る"
    if "sprint_nap" in nid:
        return "社泊（仮眠して帰る）"
    if nid in ("wa_end_rest",):
        return "撤収・帰宅"
    if "home_routine_end" in nid or "home_holiday_end" in nid or "home_rest_end" in nid or "home_sick_end" in nid:
        return "家で休む"
    if "leave_end" in nid or "afterstay_end" in nid:
        return "家を出る"
    if any(k in nid for k in ("back_end", "end_focus", "end_mini", "_end_", "meal_end", "car_nap")) or nid.endswith("_end"):
        return "作業に戻る"
    return "その他:" + nid


def run_all(eng, quick=False):
    results = {}
    all_visited = set()
    hours = (0, 3, 8, 10, 13, 15, 17, 19, 21, 23) if quick else range(24)
    for sid in eng.sits:
        for weekend in ((0,) if quick else (0, 1)):
            for prof in (QUICK_PROFILES if quick else PROFILES):
                for hour in hours:
                    r = explore(eng, sid, hour, weekend, prof)
                    results[(sid, weekend, prof, hour)] = r
                    all_visited |= r["visited"]
                    if r["capped"]:
                        eng.issue("WARN", f"状態数が上限 {STATE_CAP} に達した: {sid} {hour}時 {prof}")
                    for t in ([] if r["capped"] else r["traps"][:1]):
                        s2, nid = r["info"][t][0], r["info"][t][1]
                        eng.issue("FAIL", f"出口の無いループ: {s2}/{nid}（{sid}・{hour}時・{'休日' if weekend else '平日'}・{prof}）")
    all_visited |= eng.passed
    for sid, nodes in eng.nodes.items():
        for nid in nodes:
            if not quick and (sid, nid) not in all_visited:
                eng.issue("WARN", f"どの条件でも到達しないノード: {sid}/{nid}")
    return results


# ---------------------------------------------------------------- walkthrough
PERSONAS = [
    ("① 0時・会社・締切超過で泊まりかけ → 提出必須 → スプリント（途中でダラけ2回）→ 送って帰る",
     "work_avoidance", 0, 0, "初回",
     ["会社のデスク", "なんとなく気が進まない", "泊まりで作業中", "明日の朝イチ提出", "PDFで送れる", "OK",
      "4本", "OK", "予定どおり", "NG", "スマホ", "OK", "半分", "今の分で出して帰る", "OK", "今すぐ帰る",
      "OK", "打刻した", "OK"]),
    ("①-b 1時・スプリント中に食後の眠気 → 顔を洗って復帰 → 3本で休憩 → 完走",
     "work_avoidance", 1, 0, "初回",
     ["会社のデスク", "なんとなく気が進まない", "泊まりで作業中", "明日の朝イチ提出", "一番重い1枚", "OK",
      "4本", "NG", "食べたら", "顔を洗って", "OK", "OK", "予定どおり", "OK", "予定どおり", "OK",
      "OK", "予定どおり", "OK", "終わった", "OK", "眠くて"]),
    ("② 23時・会社・ダラダラ社泊（帰るのが面倒）→ 撤収",
     "work_avoidance", 23, 0, "初回",
     ["会社のデスク", "なんとなく", "泊まりで作業中", "面倒なだけ", "OK", "打刻した", "OK"]),
    ("③ 8時・家・出社前・スマホから離れられない",
     "weak_execution", 8, 0, "初回",
     ["家にいる", "出社前", "スマホ・動画", "15分後", "OK"]),
    ("④ 10時・家・社泊明け・仮眠2時間",
     "purpose_loss", 10, 0, "初回",
     ["家にいる", "社泊明け", "仮眠してから", "2時間", "13時に出る", "OK"]),
    ("⑤ 15時・タバコ・戻りたくない → 山積み → 締切が一番近い → 文字入れ工程",
     "avoidance_loop", 15, 0, "初回",
     ["タバコ休憩中", "戻りたくない", "OK", "山積み放置", "締切が一番近い", "文字入れ", "1時間後", "OK"]),
    ("⑥ 22時・家・仕事終わり・どうしても今夜出す",
     "work_avoidance", 22, 0, "初回",
     ["家にいる", "仕事が終わって", "どうしても今夜中", "1時", "OK", "OK", "終わった", "OK", "OK"]),
    ("⑦ 25分集中のあとに再訪（続きから）",
     "weak_execution", 14, 0, "25分集中のあと",
     ["終わった", "誰かが返事", "25分", "OK"]),
    ("⑧ 13時・外・店で止まってる → ご飯 → 時間を決める",
     "purpose_loss", 13, 0, "初回",
     ["外にいる", "店・カフェ", "NG", "20分"]),
    ("⑨ 14時・会社・図面作図 → 納まりが決まらない → 手描き1案 → 25分",
     "drawing", 14, 0, "初回",
     ["会社のデスク", "核心部分", "納まり", "OK", "1時間後", "OK"]),
    ("⑩ 16時・会社・図面作図 → チェックバックが多すぎる → 番号を振る → 25分",
     "drawing", 16, 0, "初回",
     ["会社のデスク", "チェックバック", "多すぎて", "OK", "1時間後", "OK"]),
    ("⑪ 15時・会社・図面作図 → だらだら → 2回続けて進まない → 見せる時刻を伝えて15分 → 区切る",
     "drawing", 15, 0, "初回",
     ["会社のデスク", "だらだら", "逃げてはいない", "NG", "間に合わない", "大事な所だけ", "ぼんやり", "線（", "NG", "もう15分", "線（", "NG",
      "何時に見せる", "OK", "線（", "OK", "ここで区切る"]),
    ("⑫ 14時・会社・図面作図 → だらだら（アプリ作り）→ 1行メモ → 30秒 → 15分 → 25分",
     "drawing", 14, 0, "初回",
     ["会社のデスク", "だらだら", "アプリ作り", "OK", "線を1本", "OK", "線（", "OK", "25分で描く", "1時間後", "OK"]),
    ("⑬ 14時・会社・集中できない → 眠い → 階段8分 → 戻って25分",
     "office_break", 14, 0, "初回",
     ["集中できない", "眠い", "階段", "8分", "続き", "OK", "少し軽く", "OK"]),
    ("⑭ 15時・会社・回避の気分転換 → 外で10分 → 遅れて戻る（スマホ） → 25分",
     "office_break", 15, 0, "初回",
     ["回避の気分転換", "入力", "相手の反応", "それで行く", "建物の外", "10分", "LATE", "スマホ", "OK"]),
    ("⑮ 16時・会社・ストレスの愚痴 → 吐き出す → 歩く → 戻れない → 座る → 25分",
     "office_break", 16, 0, "初回",
     ["ストレスの愚痴", "上司", "入力", "余計に腹", "返信しない", "10分", "続き", "NG", "おさまらない", "OK", "変わらない", "OK"]),
]


def walk(eng, title, sid, hour, weekend, prof, script):
    lines = [f"### {title}", f"- 条件：{eng.sits[sid]['title']}／{hour}時／{'休日' if weekend else '平日'}／{prof}", ""]
    v = eng.init_vars(sid, hour, weekend, PROFILES[prof])
    cur = eng.resolve(sid, eng.sits[sid]["startNodeId"], v, "start")[0]
    chars = {c["id"]: c["name"] for c in eng.data["characters"]}
    i = 0
    for _ in range(80):
        s2, n, v = cur
        if n is None:
            lines.append("- （トップへ戻る）"); break
        t = n.get("type") or "dialogue"
        vs = [x["text"] if isinstance(x, dict) else x for x in (n.get("textVariants") or [])]
        text = n.get("text") or (vs[0] if vs else "")
        who = chars.get(n.get("characterId"), "")
        lines.append(f"- **{who}**（`{n['id']}` {t}）：{interp(v, text)}")
        if t == "ending":
            lines.append(f"  - 🏁 エンディング：{interp(v, n.get('actionTitle'))}（{n.get('timerMinutes')}分タイマー）")
            break
        succ = eng.successors(s2, n, v)
        if t == "dialogue":
            pick = succ[0]
        elif t == "action":
            lines.append(f"  - ⏱ アクション：{interp(v, n.get('actionTitle'))}")
            want = script[i] if i < len(script) else "OK"
            pick = succ[0] if want not in ("NG", "LATE") or len(succ) < 2 else succ[1 if want == "NG" else -1]
            if want in ("OK", "NG", "LATE"):
                i += 1
        else:
            want = script[i] if i < len(script) else ""
            cand = [s for s in succ if want and want in s[0]]
            pick = cand[0] if cand else succ[0]
            if cand:
                i += 1
            lines.append(f"  - 👉 選択：「{pick[0]}」" + ("" if cand else "（台本に該当なし→先頭を選択）"))
        cur = eng.resolve(s2, pick[1], pick[2], n["id"])[0]
    lines.append("")
    return lines


# ---------------------------------------------------------------- main
def main():
    data = json.load(open(DATA, encoding="utf-8"))
    eng = Engine(data)
    COND_VARS.update(collect_cond_vars(data))
    build_live(data)
    COUNTERS.update(collect_counters(data))
    if "--walk" in sys.argv:
        for p in PERSONAS:
            print("\n".join(walk(eng, *p)))
        return 0
    quick = "--quick" in sys.argv
    results = run_all(eng, quick)
    fails = [m for l, m in eng.issues if l == "FAIL"]
    warns = [m for l, m in eng.issues if l == "WARN"]

    if "--report" in sys.argv:
        out = ["# シミュレーション結果（Cognitive recovery）", "",
               "`python3 scripts/simulate_flows.py --report` で自動生成。index.html のエンジンを再現し、",
               f"{len(eng.sits)}シチュエーション × 24時間帯 × 平日/休日 × 訪問パターン{len(PROFILES)}種 の全分岐を総当たりしています。", "",
               f"- FAIL：{len(fails)} 件／WARN：{len(warns)} 件", ""]
        if fails or warns:
            out.append("## 検出事項")
            out += [f"- [FAIL] {m}" for m in fails] + [f"- [WARN] {m}" for m in warns[:80]]
            out.append("")
        out.append("## 時間帯ごとの着地点（平日・初回）")
        out.append("各セルは、その時間に開いたとき到達しうるエンディングの種類数（作業に戻る / 撤収・帰宅 / 社泊仮眠 / 家を出る / 家で休む）。")
        out.append("")
        cats = ["作業に戻る", "撤収・帰宅", "社泊（仮眠して帰る）", "家を出る", "家で休む"]
        for sid, sit in eng.sits.items():
            out.append(f"### {sit['title']}")
            out.append("| 時 | " + " | ".join(cats) + " | 状態数 |")
            out.append("|---|" + "---|" * (len(cats) + 1))
            for h in range(24):
                r = results[(sid, 0, "初回", h)]
                cnt = defaultdict(set)
                for (s2, nid) in r["endings"]:
                    cnt[category(s2, nid)].add(nid)
                out.append(f"| {h} | " + " | ".join(str(len(cnt.get(c, ()))) for c in cats) + f" | {r['states']} |")
            out.append("")
        out.append("## 代表ペルソナの通し再生")
        out.append("")
        for p in PERSONAS:
            out += walk(eng, *p)
        open(REPORT, "w", encoding="utf-8").write("\n".join(out) + "\n")
        print(f"[OK] {os.path.relpath(REPORT, ROOT)} を書き出しました")

    total_states = sum(r["states"] for r in results.values())
    print(f"=== フローシミュレーション: {len(results)} 条件 / 延べ {total_states} 状態 ===")
    for m in fails:
        print("[FAIL]", m)
    for m in warns[:40]:
        print("[WARN]", m)
    if len(warns) > 40:
        print(f"[WARN] ...ほか {len(warns) - 40} 件")
    print(f"=== 結果: FAIL={len(fails)} / WARN={len(warns)} ===")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
