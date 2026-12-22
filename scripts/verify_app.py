#!/usr/bin/env python3
"""
Cognitive recovery 総合検証スクリプト（DoD）。

検証項目:
  1. 必須ファイル・フォルダの存在確認
  2. data/scenario_data.json の構文・スキーマ・分岐リンク整合性
  3. data/scenario_data.js との同期一致
  4. 登録済み素材パス（画像・BGM・音声）の実在チェック
  5. index.html / studio.html 内 <script> のJS構文チェック（macOS JXA）
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
JSON_PATH = ROOT_DIR / "data" / "scenario_data.json"
JS_PATH = ROOT_DIR / "data" / "scenario_data.js"

PASS = 0
WARN = 0
FAIL = 0


def ok(msg: str) -> None:
    global PASS
    PASS += 1
    print(f"[PASS] {msg}")


def warn(msg: str) -> None:
    global WARN
    WARN += 1
    print(f"[WARN] {msg}")


def fail(msg: str) -> None:
    global FAIL
    FAIL += 1
    print(f"[FAIL] {msg}")


def check_structure() -> None:
    required_files = [
        "index.html",
        "studio.html",
        "data/scenario_data.json",
        "data/scenario_data.js",
        "AGENTS.md",
        "開発マニュアル.md",
        "パッチノート.md",
    ]
    required_dirs = [
        "バックアップ/auto",
        "バックアップ/manual",
        "素材/characters",
        "素材/backgrounds",
        "素材/bgm",
        "素材/voice",
        "素材/se",
        "素材/videos",
        "scripts",
    ]
    missing = [p for p in required_files if not (ROOT_DIR / p).is_file()]
    missing_dirs = [p for p in required_dirs if not (ROOT_DIR / p).is_dir()]
    if missing or missing_dirs:
        if missing:
            fail(f"必須ファイル不足: {', '.join(missing)}")
        if missing_dirs:
            fail(f"必須フォルダ不足: {', '.join(missing_dirs)}")
    else:
        ok("必須ファイル・フォルダ構成が揃っています")


def check_data() -> None:
    if not JSON_PATH.exists():
        fail("data/scenario_data.json が存在しません")
        return

    try:
        data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        fail(f"data/scenario_data.json のJSON構文エラー: {exc}")
        return

    ok("data/scenario_data.json は有効なJSONです")

    # JS同期チェック
    sync_res = subprocess.run(
        [sys.executable, str(ROOT_DIR / "scripts" / "sync_data.py"), "--check"],
        capture_output=True,
        text=True,
    )
    if sync_res.returncode == 0:
        ok("data/scenario_data.js は scenario_data.json と完全一致しています")
    else:
        fail("data/scenario_data.js が scenario_data.json と同期されていません（sync_data.py を実行してください）")

    chars = data.get("characters", [])
    char_ids = {c.get("id") for c in chars if c.get("id")}
    if not char_ids:
        fail("characters が空です")
    else:
        ok(f"キャラクター登録数: {len(char_ids)}")

    assets = data.get("assets", {})
    bg_ids = {b.get("id") for b in assets.get("backgrounds", []) if b.get("id")}
    bgm_ids = {b.get("id") for b in assets.get("bgm", []) if b.get("id")}

    # 素材ファイル実在チェック（パスが設定されているもののみ）
    asset_paths: list[tuple[str, str]] = []
    for c in chars:
        if c.get("defaultImage"):
            asset_paths.append((f"character:{c.get('id')}.defaultImage", c["defaultImage"]))
        for exp_k, exp_v in (c.get("expressions") or {}).items():
            if exp_v:
                asset_paths.append((f"character:{c.get('id')}.expressions.{exp_k}", exp_v))
    for b in assets.get("backgrounds", []):
        if b.get("path"):
            asset_paths.append((f"background:{b.get('id')}", b["path"]))
    for m in assets.get("bgm", []):
        if m.get("path"):
            asset_paths.append((f"bgm:{m.get('id')}", m["path"]))

    situations = data.get("situations", [])
    if len(situations) < 1:
        fail("situations が空です")
        return

    # v0.4.2 回帰チェック：同じシチュエーション内のノードID重複（後から足したノードが既存ノードを上書きして到達不能になる）
    dup_ids = []
    for s in situations:
        seen_ids = set()
        for n in s.get("nodes", []):
            nid = n.get("id")
            if nid in seen_ids:
                dup_ids.append(f"{s.get('id')}/{nid}")
            seen_ids.add(nid)
    if dup_ids:
        fail(f"ノードIDの重複: {', '.join(dup_ids[:10])}")
    else:
        ok("ノードIDの重複なし")

    total_nodes = 0
    broken_links = []
    invalid_refs = []
    all_sit_node_ids = {
        s.get("id"): {n.get("id") for n in s.get("nodes", []) if n.get("id")}
        for s in situations
        if s.get("id")
    }

    def target_exists(target: str, local_ids: set[str]) -> bool:
        if not target:
            return False
        if "/" in target:
            tsid, tnid = target.split("/", 1)
            return tsid in all_sit_node_ids and tnid in all_sit_node_ids[tsid]
        return target in local_ids

    for sit in situations:
        sid = sit.get("id", "<no-id>")
        nodes = sit.get("nodes", [])
        node_ids = {n.get("id") for n in nodes if n.get("id")}
        total_nodes += len(nodes)

        if sit.get("startNodeId") not in node_ids:
            broken_links.append(f"{sid}: startNodeId '{sit.get('startNodeId')}' がノード一覧にありません")

        for n in nodes:
            nid = n.get("id", "<no-id>")
            ntype = n.get("type", "dialogue")
            if n.get("characterId") and n["characterId"] not in char_ids:
                invalid_refs.append(f"{sid}/{nid}: 未登録 characterId '{n['characterId']}'")
            if n.get("backgroundId") and n["backgroundId"] not in bg_ids:
                invalid_refs.append(f"{sid}/{nid}: 未登録 backgroundId '{n['backgroundId']}'")
            if n.get("bgmId") and n["bgmId"] not in bgm_ids:
                invalid_refs.append(f"{sid}/{nid}: 未登録 bgmId '{n['bgmId']}'")
            if n.get("voicePath"):
                asset_paths.append((f"voice:{sid}/{nid}", n["voicePath"]))
            if n.get("videoPath"):
                asset_paths.append((f"video:{sid}/{nid}", n["videoPath"]))

            if ntype in ("dialogue", "input"):
                nxt = n.get("nextNodeId", "")
                if nxt and not target_exists(nxt, node_ids):
                    broken_links.append(f"{sid}/{nid}: nextNodeId '{nxt}' が存在しません")
            elif ntype == "choice":
                choices = n.get("choices", [])
                if not choices:
                    broken_links.append(f"{sid}/{nid}: choiceノードですが選択肢が空です")
                for idx, ch in enumerate(choices):
                    cnxt = ch.get("nextNodeId", "")
                    if not target_exists(cnxt, node_ids):
                        broken_links.append(f"{sid}/{nid}: choice[{idx}] nextNodeId '{cnxt}' が存在しません")

            elif ntype == "action":
                for fld in ("successNodeId", "retryNodeId"):
                    anxt = n.get(fld)
                    if anxt and not target_exists(anxt, node_ids):
                        broken_links.append(f"{sid}/{nid}: {fld} '{anxt}' が存在しません")
            elif ntype == "condition":
                for idx, r in enumerate(n.get("rules", [])):
                    rnxt = r.get("nextNodeId")
                    if rnxt and not target_exists(rnxt, node_ids):
                        broken_links.append(f"{sid}/{nid}: rules[{idx}] nextNodeId '{rnxt}' が存在しません")
                fb = n.get("fallbackNodeId")
                if fb and not target_exists(fb, node_ids):
                    broken_links.append(f"{sid}/{nid}: fallbackNodeId '{fb}' が存在しません")
    if broken_links:
        for b in broken_links:
            fail(f"リンク切れ: {b}")
    else:
        ok(f"全 {len(situations)} シチュエーション / {total_nodes} ノードの分岐リンクに不整合なし")

    if invalid_refs:
        for r in invalid_refs:
            fail(f"参照エラー: {r}")
    else:
        ok("キャラクター・背景・BGM のID参照に不整合なし")

    missing_assets = []
    for label, rel_path in asset_paths:
        if rel_path.startswith(("http://", "https://", "data:")):
            continue
        if not (ROOT_DIR / rel_path).exists():
            missing_assets.append(f"{label} -> {rel_path}")
    if missing_assets:
        for m in missing_assets:
            warn(f"素材ファイル未配置: {m}")
    else:
        ok(f"登録済み素材パス検証OK（外部ファイル参照 {len(asset_paths)} 件）")


def check_html_js(filename: str) -> None:
    path = ROOT_DIR / filename
    if not path.exists():
        fail(f"{filename} が存在しません")
        return

    html = path.read_text(encoding="utf-8")
    scripts = re.findall(r"<script(?![^>]*\bsrc=)[^>]*>(.*?)</script>", html, flags=re.DOTALL | re.IGNORECASE)
    if not scripts:
        warn(f"{filename} にインライン <script> が見つかりません")
        return

    # macOS は JXA（osascript）、無ければ node で構文チェック（Linux/CI 用フォールバック）
    if shutil.which("osascript"):
        runner = ["osascript", "-l", "JavaScript", "-e"]
    elif shutil.which("node"):
        runner = ["node"]  # 大きなHTMLは引数長制限に掛かるため標準入力で渡す
    else:
        warn(f"{filename}: osascript / node が無いためJS構文チェックをスキップしました")
        return

    for idx, code in enumerate(scripts):
        checker = f"try {{ new Function({json.dumps(code)}); 'OK'; }} catch (e) {{ 'ERR:' + e.message; }}"
        if runner[0] == "node":
            node_src = f"try {{ new Function({json.dumps(code)}); console.log('OK'); }} catch (e) {{ console.log('ERR:' + e.message); }}"
            res = subprocess.run(runner, input=node_src, capture_output=True, text=True)
        else:
            res = subprocess.run(runner + [checker], capture_output=True, text=True)
        out = (res.stdout or "").strip()
        if res.returncode != 0 or not out.startswith("OK"):
            fail(f"{filename} script[{idx}] 構文エラー: {out or res.stderr.strip()}")
            return

    ok(f"{filename} のJS構文チェック通過（{len(scripts)} ブロック）")


def check_engine_regressions() -> None:
    """v0.4.1 回帰チェック：ノード遷移ごとの時刻追従（泊まりタイマー後の上限時刻判定が開始時刻のまま固定されていた不具合）"""
    src = (ROOT_DIR / "index.html").read_text(encoding="utf-8")
    gi = src.find("function goToNode(")
    head = src[gi:gi + 2500] if gi >= 0 else ""
    ci = head.find('if (ntype === "condition")')
    if "function refreshClockVars" in src and ci > 0 and "refreshClockVars();" in head[:ci]:
        ok("index.html: ノード遷移ごとに時刻変数（hour / lateHour）を更新しています")
    else:
        fail("index.html: goToNode() 内で refreshClockVars() が呼ばれていません（泊まりタイマー後の時刻判定が古いままになります）")


def check_wall_clock_timer() -> None:
    """v0.6.0 回帰チェック：画面を閉じている間もタイマーがずれないよう、終わる時刻から残りを計算しているか"""
    html = (ROOT_DIR / "index.html").read_text(encoding="utf-8")
    if "countdownRemainingSec -= 1" in html or html.count("runCountdown(function") != 2 or "deadline - Date.now()" not in html:
        fail("index.html: タイマーが終わる時刻から計算されていません（画面を閉じるとズレます）")
    else:
        ok("index.html: タイマーは終わる時刻から残りを計算しています")


def check_studio_field_coverage() -> None:
    """v0.4.3 回帰チェック：シナリオのノードで使っている項目が studio.html で編集できるか（未対応項目の取りこぼし防止）"""
    studio = (ROOT_DIR / "studio.html").read_text(encoding="utf-8")
    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    keys: set[str] = set()
    for sit in data.get("situations", []):
        for n in sit.get("nodes", []):
            keys.update(n.keys())
    missing = sorted(k for k in keys if not re.search(r"node\." + re.escape(k) + r"\b", studio))
    if missing:
        fail("studio.html: シナリオで使われているのに編集UIが無いノード項目: " + ", ".join(missing))
    else:
        ok(f"studio.html: シナリオのノード項目 {len(keys)} 種をすべて編集できます")


def check_studio_asset_pick() -> None:
    """v0.4.5 回帰チェック：フォルダ未接続で選んだ素材が保留され、接続・同期時にコピーされるか"""
    studio = (ROOT_DIR / "studio.html").read_text(encoding="utf-8")
    body = lambda name: studio.split(f"async function {name}(", 1)[-1].split("\n      async function ", 1)[0]
    problems = []
    if "pendingAssets.push(item)" not in body("assignAssetFile"):
        problems.append("コピーできなかった素材が保留されていません")
    if "await flushPendingAssets()" not in body("syncToFolder"):
        problems.append("同期時に保留中の素材がコピーされません")
    if "pendingAssets.filter(isPendingInUse)" not in body("registerFolder"):
        problems.append("フォルダ登録時に選択済みの素材パスが消えます")
    if "thumbHtml(val)" not in studio:
        problems.append("表情差分のサムネイルがありません")
    if problems:
        for p in problems:
            fail("studio.html: " + p)
    else:
        ok("studio.html: 未接続で選んだ素材を保留し、接続時にコピーします")


def check_place_consistency() -> None:
    """v0.4.4 回帰チェック：「家にいる」を選んだあと、社泊ゲート・会社の撤収（打刻・セコム）へ進めてしまわないか
    （家で深夜に「出せる分だけ送って寝る」を選ぶと「今日は泊まってでもやる」「打刻した？」が出ていた不具合）"""
    data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    nodes = {n["id"]: n for sit in data.get("situations", []) for n in sit.get("nodes", [])}
    office_only = {"wa_stay_gate_open", "sc_pack_up"}

    def place_of(eff):
        m = re.search(r"place\s*=\s*(\w+)", eff or "")
        return m.group(1) if m else None

    bad = []
    for sit in data.get("situations", []):
        loc = next((n for n in sit.get("nodes", []) if n["id"].endswith("_loc")), None)
        if not loc:
            continue
        for c in loc.get("choices") or []:
            if place_of(c.get("effects")) != "home":
                continue
            seen, stack = set(), [(c.get("nextNodeId"), [loc["id"]])]
            while stack:
                nid, path = stack.pop()
                nid = (nid or "").split("/")[-1]
                if nid in seen or nid not in nodes:
                    continue
                seen.add(nid)
                if nid in office_only:
                    bad.append(" > ".join(path[-4:] + [nid]))
                    continue
                n = nodes[nid]
                nxt = [n.get(k) for k in ("nextNodeId", "successNodeId", "retryNodeId")]
                for ch in n.get("choices") or []:
                    if place_of(ch.get("effects")) not in (None, "home"):
                        continue  # 場所を明示的に変える選択肢（会社に戻る等）は対象外
                    nxt.append(ch.get("nextNodeId"))
                nxt += [r.get("nextNodeId") for r in n.get("rules") or []]
                stack += [(t, path + [nid]) for t in nxt if t]
    if bad:
        for b in bad:
            fail(f"家にいるのに会社向けの分岐へ進めます: {b}")
    else:
        ok("場所の整合：「家にいる」から社泊ゲート・会社の撤収へ進む経路なし")


def check_flow_simulation() -> None:
    """v0.4.1 回帰チェック：フローシミュレーター（代表時間帯）で無限ループ・行き止まり・空の選択画面を検出"""
    if "--skip-sim" in sys.argv:
        warn("フローシミュレーションをスキップしました（--skip-sim）")
        return
    res = subprocess.run([sys.executable, str(ROOT_DIR / "scripts" / "simulate_flows.py"), "--quick"],
                         capture_output=True, text=True)
    lines = [l for l in res.stdout.splitlines() if l.startswith("[FAIL]")]
    if res.returncode == 0:
        summary = next((l for l in res.stdout.splitlines() if l.startswith("=== フロー")), "")
        ok(f"フローシミュレーション（--quick）FAIL=0 {summary.strip('= ')}")
    else:
        for l in lines[:10]:
            fail("シミュレーション: " + l.replace("[FAIL] ", ""))
        if not lines:
            fail("フローシミュレーションが異常終了しました: " + (res.stderr.strip()[-300:] or "原因不明"))


def main() -> int:
    print("=== Cognitive recovery 検証開始 ===")
    check_structure()
    check_data()
    check_html_js("index.html")
    check_html_js("studio.html")
    check_engine_regressions()
    check_wall_clock_timer()
    check_studio_field_coverage()
    check_studio_asset_pick()
    check_place_consistency()
    check_flow_simulation()
    print(f"=== 結果: PASS={PASS} / WARN={WARN} / FAIL={FAIL} ===")
    return 1 if FAIL > 0 else 0


if __name__ == "__main__":
    sys.exit(main())
