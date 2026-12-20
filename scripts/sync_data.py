#!/usr/bin/env python3
"""
data/scenario_data.json (Single Source of Truth) から
data/scenario_data.js (オフライン/file:///Sitecase読み込み用ミラー) を生成・同期する。

使い方:
  python3 scripts/sync_data.py          # JSON -> JS を同期
  python3 scripts/sync_data.py --check  # 同期ずれがないか検証のみ
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT_DIR = Path(__file__).resolve().parent.parent
JSON_PATH = ROOT_DIR / "data" / "scenario_data.json"
JS_PATH = ROOT_DIR / "data" / "scenario_data.js"

JS_HEADER = (
    "// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.\n"
    "// Source of truth: data/scenario_data.json\n"
    "// Sync via: python3 scripts/sync_data.py (or Save in studio.html)\n"
)


def build_js_content(data: dict) -> str:
    serialized = json.dumps(data, ensure_ascii=False, indent=2)
    return f"{JS_HEADER}window.COGNITIVE_RECOVERY_DATA = {serialized};\n"


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync scenario_data.json to scenario_data.js")
    parser.add_argument("--check", action="store_true", help="Only verify whether JS matches JSON")
    args = parser.parse_args()

    if not JSON_PATH.exists():
        print(f"[FAIL] Source JSON not found: {JSON_PATH}")
        return 1

    try:
        data = json.loads(JSON_PATH.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"[FAIL] Invalid JSON in {JSON_PATH}: {exc}")
        return 1

    expected_js = build_js_content(data)

    if args.check:
        if not JS_PATH.exists():
            print(f"[FAIL] Mirror JS not found: {JS_PATH}")
            return 1
        current_js = JS_PATH.read_text(encoding="utf-8")
        if current_js != expected_js:
            print("[FAIL] data/scenario_data.js is out of sync with data/scenario_data.json.")
            print("       Run: python3 scripts/sync_data.py")
            return 1
        print("[PASS] data/scenario_data.js is in sync with data/scenario_data.json.")
        return 0

    JS_PATH.parent.mkdir(parents=True, exist_ok=True)
    JS_PATH.write_text(expected_js, encoding="utf-8")
    situations = len(data.get("situations", []))
    nodes = sum(len(s.get("nodes", [])) for s in data.get("situations", []))
    chars = len(data.get("characters", []))
    print(f"[OK] Synced {JS_PATH.relative_to(ROOT_DIR)} (situations={situations}, nodes={nodes}, characters={chars})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
