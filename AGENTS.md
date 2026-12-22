# AGENTS.md — AIエージェントマニュアル（Cognitive recovery）

このフォルダを編集するすべてのAIエージェント・開発者は、作業開始前に必ず本ファイルを確認してください。

## 1. 作業開始時の必読順
1. `AGENTS.md`（本ファイル：禁止事項・データ同期ルール・完了条件）
2. `開発マニュアル.md`（フォルダ構成・データスキーマ・iPhone/Sitecase前提）
3. `パッチノート.md`（直近の変更履歴と仕様経緯）

## 2. 絶対に守るルール・禁止事項
- **正本は `data/scenario_data.json`、`data/scenario_data.js` は自動生成ミラー**:
  - `data/scenario_data.js` を手編集して終わらせない。必ず `data/scenario_data.json` を編集し、`python3 scripts/sync_data.py` で同期する。
- **オフライン／iPhone（Sitecase）互換を壊さない**:
  - `index.html` に外部CDN（Google Fonts / Tailwind CDN 等）や `fetch('./data/scenario_data.json')` 必須依存を持ち込まない。
  - 素材パスはすべてプロジェクトルートからの相対パス（`素材/...`）を維持する。
- **iPhone専用UIの視認性・操作性を損なわない**:
  - タップ領域は 44px 以上、Safe Area（`env(safe-area-inset-top/bottom)`）と `100dvh` を維持する。
  - トップ画面を開いて1タップで6シチュエーション（仕事回避／目的喪失／回避ループ／遂行意思薄弱／図面作図／10分だけ離席）に入れる導線を維持する。
  - 各シチュエーションの最初は場所確認（`*_loc`：家／デスク／タバコ／外）にする。場所を聞かずに時間帯ルーターへ直行させない（家にいるのに「会社を出ろ」等のズレを防ぐため）。
    - 例外は会社専用の「10分だけ離席」（`office_break`）。最初に3つの質問（集中できない？／回避の気分転換？／ストレスの愚痴？）を出し、「今は会社にいない」から場所確認 `bk_loc` へ逃がす。
  - 撤収ルートばかりに寄せない。手が止まった場面には「作業に戻す」選択肢（`*_task_*` / `*_prob_*` / `*_over_*`）も並べる。
  - 「泊まる」系の選択肢は必ず社泊ゲート（`wa_stay_gate_open`）を通す。泊まりは「今夜出さないとまずい」時だけ、しかも終わらせて帰るスプリントにする。
  - 分岐を足したら `python3 scripts/simulate_flows.py --report` で全時間帯を総当たりし、無限ループ・行き止まりが無いことを確認する。
  - `effects` の値に半角カンマ `,`・セミコロン `;` を入れない（区切り文字として分割されるため）。
  - セリフ・選択肢・ドキュメントに外部AI・相談相手の名前を出さない。話者はレイ／カイト／ミナのみ。
- **タイマーは終わる時刻から残りを計算する**（`index.html` の `runCountdown`）。1秒ずつ引く方式に戻さない（画面を閉じて席を離れると止まってズレるため）。
- **未登録の素材（画像・BGM・音声）があってもエラーにしない**:
  - 立ち絵未登録時はアバター表示、背景未登録時はグラデーション表示、音声/BGM未登録時は無音スキップで正常動作させる。
- **既存シナリオデータの破壊防止**:
  - `data/scenario_data.json` や `index.html` / `studio.html` の大規模改修前には必ず `python3 scripts/backup.py --note "編集前退避"` を実行する。

## 3. JS構文確認の実務ルール
- ローカル環境に `node` が無い場合があるため、HTML内 `<script>` の構文チェックは macOS 標準の JXA（`osascript -l JavaScript`）を使用する（`scripts/verify_app.py` に組み込み済み）。

## 4. 変更後の必須検証（完了条件 / DoD）
編集を終えたら必ず以下を実行し、`FAIL=0` を確認する：

```bash
python3 scripts/sync_data.py
python3 scripts/verify_app.py
```

`[FAIL]` が1つでもある状態で「完了」と報告してはいけない。

### 完了報告に含める固定チェック（3項目）
1. `scripts/verify_app.py` の結果（PASS / WARN / FAIL 件数）
2. `パッチノート.md` の更新（機能追加・修正時）
3. `開発マニュアル.md` / `AGENTS.md` の更新（構成・仕様・新ルール追加時）

## 5. 新しいバグを踏んだときのルール
口頭メモやパッチノート記載だけで終わらせず、**`scripts/verify_app.py` に回帰チェックを1件追加**する。
