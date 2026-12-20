# scripts フォルダ（Cognitive recovery）

開発・保守・AI編集時の品質担保に使うPythonスクリプト群です（Python 3 標準ライブラリのみ使用）。

## スクリプト一覧

### 1. `sync_data.py`（データ同期）
`data/scenario_data.json`（正本）から `data/scenario_data.js`（iPhone / Sitecase / `file://` 読み込み用ミラー）を生成します。

```bash
python3 scripts/sync_data.py          # 同期実行
python3 scripts/sync_data.py --check  # 同期ずれチェックのみ
```

### 2. `backup.py`（バックアップ＆復元）
編集前の退避やスナップショット管理を行います。前回よりシチュエーション数・ノード数・キャラ数が減っている場合は `[STOP]` で停止する安全ガード付きです。

```bash
python3 scripts/backup.py --note "シナリオ追加前"
python3 scripts/backup.py --auto --note "自動退避"
python3 scripts/backup.py --list
python3 scripts/backup.py --restore scenario_data_YYYYMMDD_HHMMSS_note.json
```

### 3. `verify_app.py`（総合検証 / DoD）
フォルダ構成・JSONスキーマ・分岐リンク切れ・JS同期・素材実在・HTML内JS構文を一括検証します。

```bash
python3 scripts/verify_app.py
```

### 4. `simulate_flows.py`（フローシミュレーター）
`index.html` の会話エンジンを Python で再現し、全シチュエーション × 24時間 × 平日/休日 × 訪問パターン（初回・45分以内の再訪・今日3回目・25分集中のあと・家を出ると決めたあと・撤収した翌朝・焦り気味・迷い気味）で全分岐を総当たりします。

```bash
python3 scripts/simulate_flows.py            # 全条件チェック（十数秒）
python3 scripts/simulate_flows.py --quick    # 代表時間帯のみ（verify_app.py から自動実行）
python3 scripts/simulate_flows.py --report   # シミュレーション結果.md を出力（十数秒）
python3 scripts/simulate_flows.py --walk     # 代表ペルソナの通し再生
```

FAIL：存在しない遷移／条件連鎖12ホップ超／行き止まり／空の選択画面／出口の無いループ。WARN：どの条件でも到達しないノード。
