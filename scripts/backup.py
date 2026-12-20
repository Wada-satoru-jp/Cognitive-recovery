#!/usr/bin/env python3
"""
Cognitive recovery バックアップ管理スクリプト。

使い方:
  python3 scripts/backup.py --note "初期構築"
  python3 scripts/backup.py --auto --note "編集前退避"
  python3 scripts/backup.py --list
  python3 scripts/backup.py --restore <バックアップファイル名>
"""

from __future__ import annotations

import argparse
import json
import re
import shutil
import sys
from datetime import datetime
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
DATA_JSON = ROOT_DIR / "data" / "scenario_data.json"
BACKUP_DIR = ROOT_DIR / "バックアップ"
MANUAL_DIR = BACKUP_DIR / "manual"
AUTO_DIR = BACKUP_DIR / "auto"
MAX_AUTO_GENERATIONS = 30


def count_stats(data: dict) -> dict:
    situations = data.get("situations", [])
    nodes = sum(len(s.get("nodes", [])) for s in situations)
    characters = len(data.get("characters", []))
    return {
        "situations": len(situations),
        "nodes": nodes,
        "characters": characters,
    }


def sanitize_note(note: str) -> str:
    cleaned = re.sub(r"[^\w\-\u3040-\u30ff\u4e00-\u9fff]+", "_", note.strip())
    return cleaned.strip("_")[:40] or "snapshot"


def get_latest_backup(directory: Path) -> Path | None:
    files = sorted(directory.glob("scenario_data_*.json"))
    return files[-1] if files else None


def prune_auto_backups() -> None:
    files = sorted(AUTO_DIR.glob("scenario_data_*.json"))
    if len(files) > MAX_AUTO_GENERATIONS:
        for old in files[: len(files) - MAX_AUTO_GENERATIONS]:
            old.unlink(missing_ok=True)


def create_backup(note: str, auto: bool, force: bool) -> int:
    if not DATA_JSON.exists():
        print(f"[FAIL] {DATA_JSON} が見つかりません。")
        return 1

    try:
        current = json.loads(DATA_JSON.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"[FAIL] scenario_data.json が壊れています: {exc}")
        return 1

    target_dir = AUTO_DIR if auto else MANUAL_DIR
    target_dir.mkdir(parents=True, exist_ok=True)

    cur_stats = count_stats(current)
    latest = get_latest_backup(target_dir)
    if latest and not force:
        try:
            prev = json.loads(latest.read_text(encoding="utf-8"))
            prev_stats = count_stats(prev)
            if (
                cur_stats["situations"] < prev_stats["situations"]
                or cur_stats["nodes"] < prev_stats["nodes"]
                or cur_stats["characters"] < prev_stats["characters"]
            ):
                print(
                    f"[STOP] 前回バックアップ({latest.name})より件数が減少しています: "
                    f"prev={prev_stats} -> current={cur_stats}"
                )
                print("       意図した削除であれば --force を付けて再実行してください。")
                return 2
        except Exception:
            pass

    ts = datetime.now().strftime("%Y%m%d_%H%M%S")
    tag = sanitize_note(note)
    out_file = target_dir / f"scenario_data_{ts}_{tag}.json"
    shutil.copy2(DATA_JSON, out_file)

    if auto:
        prune_auto_backups()

    print(f"[OK] バックアップ保存: {out_file.relative_to(ROOT_DIR)} ({cur_stats})")
    return 0


def list_backups() -> int:
    for label, d in [("manual", MANUAL_DIR), ("auto", AUTO_DIR)]:
        print(f"=== {label} ({d.relative_to(ROOT_DIR)}) ===")
        files = sorted(d.glob("scenario_data_*.json"), reverse=True) if d.exists() else []
        if not files:
            print("  (なし)")
            continue
        for f in files:
            try:
                stats = count_stats(json.loads(f.read_text(encoding="utf-8")))
                info = f"situations={stats['situations']}, nodes={stats['nodes']}, chars={stats['characters']}"
            except Exception:
                info = "読込不可"
            print(f"  - {f.name}  [{info}]")
    return 0


def restore_backup(filename: str) -> int:
    candidates = [MANUAL_DIR / filename, AUTO_DIR / filename, Path(filename)]
    src = next((p for p in candidates if p.exists() and p.is_file()), None)
    if not src:
        print(f"[FAIL] 指定のバックアップが見つかりません: {filename}")
        return 1

    try:
        json.loads(src.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"[FAIL] バックアップJSONが壊れています: {exc}")
        return 1

    if DATA_JSON.exists():
        create_backup("before_restore", auto=True, force=True)

    shutil.copy2(src, DATA_JSON)
    print(f"[OK] 復元完了: {src.name} -> data/scenario_data.json")
    print("     続けて `python3 scripts/sync_data.py` を実行して JS を同期してください。")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Cognitive recovery backup utility")
    parser.add_argument("--note", default="snapshot", help="バックアップ用メモ")
    parser.add_argument("--auto", action="store_true", help="バックアップ/auto に保存（30世代ローテーション）")
    parser.add_argument("--force", action="store_true", help="件数減少ガードを無視して保存")
    parser.add_argument("--list", action="store_true", help="バックアップ一覧を表示")
    parser.add_argument("--restore", metavar="FILENAME", help="指定ファイルから scenario_data.json を復元")
    args = parser.parse_args()

    if args.list:
        return list_backups()
    if args.restore:
        return restore_backup(args.restore)
    return create_backup(args.note, args.auto, args.force)


if __name__ == "__main__":
    sys.exit(main())
