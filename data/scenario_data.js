// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.
// Source of truth: data/scenario_data.json
// Sync via: python3 scripts/sync_data.py (or Save in studio.html)
window.COGNITIVE_RECOVERY_DATA = {
  "schemaVersion": "1.0.0",
  "appTitle": "Cognitive recovery",
  "updatedAt": "2026-12-21T06:22:14.659410+00:00",
  "settings": {
    "typewriterSpeedMs": 22,
    "defaultBgmVolume": 0.35,
    "defaultVoiceVolume": 1,
    "autoPlayVoice": true
  },
  "characters": [
    {
      "id": "rei",
      "name": "レイ",
      "role": "冷静なナビゲーター",
      "description": "事実と段取りを落ち着いたタメ口で整理し、最小の次手へ導く。",
      "accentColor": "#5B9BD5",
      "avatarText": "R",
      "defaultImage": "",
      "expressions": {
        "normal": "",
        "serious": "",
        "gentle": ""
      }
    },
    {
      "id": "kaito",
      "name": "カイト",
      "role": "率直な相棒",
      "description": "ごまかしや社泊コースをきつめに止め、現実の行動へ切り替える。",
      "accentColor": "#E07A5F",
      "avatarText": "K",
      "defaultImage": "",
      "expressions": {
        "normal": "",
        "serious": "",
        "gentle": ""
      }
    },
    {
      "id": "mina",
      "name": "ミナ",
      "role": "穏やかな伴走者",
      "description": "完璧主義・疲れ・ストレスに寄り添い、1段階下から支えて一人にしない。",
      "accentColor": "#6BBF9E",
      "avatarText": "M",
      "defaultImage": "",
      "expressions": {
        "normal": "",
        "serious": "",
        "gentle": ""
      }
    }
  ],
  "assets": {
    "backgrounds": [
      {
        "id": "bg_focus_night",
        "name": "静かな夜・集中",
        "path": "",
        "fallbackGradient": "linear-gradient(160deg, #0f172a 0%, #1e293b 55%, #0f172a 100%)"
      },
      {
        "id": "bg_reset_dawn",
        "name": "夜明け・切り替え",
        "path": "",
        "fallbackGradient": "linear-gradient(160deg, #172554 0%, #1e3a5f 50%, #312e81 100%)"
      },
      {
        "id": "bg_calm_forest",
        "name": "落ち着き・呼吸",
        "path": "",
        "fallbackGradient": "linear-gradient(160deg, #062c30 0%, #134e4a 55%, #0f172a 100%)"
      },
      {
        "id": "bg_alert_warm",
        "name": "現実直視・再起動",
        "path": "",
        "fallbackGradient": "linear-gradient(160deg, #2b1810 0%, #431407 55%, #1c1917 100%)"
      }
    ],
    "bgm": [
      {
        "id": "bgm_calm",
        "name": "静かな集中BGM（未登録）",
        "path": ""
      },
      {
        "id": "bgm_reset",
        "name": "切り替えリズムBGM（未登録）",
        "path": ""
      }
    ],
    "voices": []
  },
  "variables": [
    {
      "name": "place",
      "label": "今いる場所（home/desk/smoke/outside）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "homeState",
      "label": "家の状況（before_work/after_stay/after_work/holiday）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "load",
      "label": "仕事の状況（tasks/problems/overdue/near/none）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "promiseTime",
      "label": "提出すると決めた時刻",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "leaveTime",
      "label": "家を出る時刻",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "napLen",
      "label": "仮眠の長さ",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "mealTime",
      "label": "食事の時間",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "placeLabel",
      "label": "今いる場所（表示用）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "loadLabel",
      "label": "仕事の状況（表示用）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "stayMode",
      "label": "泊まりの判定（must/optional/lazy/unknown）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "cutLine",
      "label": "今夜の最低ライン",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "sprintNo",
      "label": "スプリント本数（何本目）",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "sprintsLeft",
      "label": "残りスプリント本数",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "slipCount",
      "label": "スプリント中のダラけ回数",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "warnDone",
      "label": "ダラけ警告済み",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "afterSubmit",
      "label": "送信後の行動（nap=仮眠）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "sessionMin",
      "label": "セッション開始からの経過分",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "weekendNoted",
      "label": "休日出勤の声かけ済み",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "repeatNoted",
      "label": "同日再訪の声かけ済み",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "motivation",
      "label": "やる気（%）",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "meterDone",
      "label": "やる気メーター済み",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "motivationBand",
      "label": "やる気帯",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "stressPct",
      "label": "しんどさ（%）",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "stressDone",
      "label": "しんどさメーター済み",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "drawingPicked",
      "label": "描く図面を1枚に決めた",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "dragLap",
      "label": "だらだら脱出の15分（進んだ本数）",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "dragSlip",
      "label": "だらだら脱出の15分（続けて進まなかった回数）",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "breakMode",
      "label": "離席の入口（focus/avoid/vent）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "breakPlace",
      "label": "離席：行く場所",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "breakDo",
      "label": "離席：やること",
      "type": "text",
      "initialValue": "席を離れて休む"
    },
    {
      "name": "breakRule",
      "label": "離席：約束ごと",
      "type": "text",
      "initialValue": "スマホは時計だけ"
    },
    {
      "name": "breakSec",
      "label": "離席：戻るまでの秒数",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "breakQuestion",
      "label": "離席：持って行く問い",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "avoidThing",
      "label": "避けているもの",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "ventText",
      "label": "吐き出した言葉（保存しない）",
      "type": "text",
      "initialValue": ""
    },
    {
      "name": "stepSet",
      "label": "戻ったあとの一手を決めた",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "extended",
      "label": "離席を3分延長した",
      "type": "number",
      "initialValue": "0"
    },
    {
      "name": "back",
      "label": "離席から戻った",
      "type": "number",
      "initialValue": "0"
    }
  ],
  "situations": [
    {
      "id": "work_avoidance",
      "title": "仕事回避",
      "subtitle": "手が止まった・ごまかし・15時逃避・夜の関所・社泊防止",
      "description": "時間帯の関所（15時・17時・18時・21時・23時）、ごまかしワード、アプリ作り逃避、泊まりかけルート、退社チェックまでを統合したメインシナリオ。",
      "icon": "🧭",
      "accentColor": "#5B9BD5",
      "defaultBgmId": "bgm_calm",
      "startNodeId": "wa_entry",
      "nodes": [
        {
          "id": "wa_start",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "effects": "microStep = 対象ファイルを開く",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "hour >= 23 || hour < 3",
              "nextNodeId": "wa_open_late",
              "label": "23時〜3時 深夜関所 (gate_23)"
            },
            {
              "when": "hour >= 21 && hour < 23",
              "nextNodeId": "wa_route_gate_21",
              "label": "21〜23時 妥協ライン (gate_21)"
            },
            {
              "when": "hour >= 15 && hour < 17",
              "nextNodeId": "wa_route_afternoon",
              "label": "15〜17時 午後の逃避 (afternoon_escape)"
            },
            {
              "when": "hour >= 17 && hour < 18",
              "nextNodeId": "wa_route_before_close",
              "label": "17〜18時 定時前 (before_close)"
            },
            {
              "when": "hour >= 18 && hour < 21",
              "nextNodeId": "wa_route_evening_drift",
              "label": "18〜21時 サボり警戒 (evening_drift)"
            },
            {
              "when": "minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "sc_relapse",
              "label": "45分以内の再訪 (relapse)"
            },
            {
              "when": "todayCount >= 3",
              "nextNodeId": "sc_repeat",
              "label": "今日3回目以上 (repeat)"
            },
            {
              "when": "todayCount == 1 && lastReason != \"\"",
              "nextNodeId": "sc_callback",
              "label": "前回記録コールバック (callback)"
            }
          ],
          "fallbackNodeId": "wa_open_check"
        },
        {
          "id": "sc_relapse",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "relapse",
          "text": "",
          "textVariants": [
            {
              "text": "さっきも来たね。何が引っかかってる？"
            },
            {
              "text": "戻ってきたのは偉い。止まった場所、どこだった？"
            },
            {
              "text": "45分以内にまた来たなら、やり方を変えるタイミングかも。"
            },
            {
              "text": "同じ所で止まるなら、その前の一手が大きすぎるんだと思う。"
            },
            {
              "text": "さっき決めた時刻、まだ生きてる？"
            }
          ],
          "nextNodeId": "wa_meter"
        },
        {
          "id": "sc_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。開くたびに少しは進んでるか？"
            },
            {
              "text": "何回も開くってことは、本気で抜けたいんだろ。なら今だ。"
            },
            {
              "text": "3回超えたら、作業をもっと小さくするしかない。"
            },
            {
              "text": "開くだけで満足してないか？"
            },
            {
              "text": "回数は責めない。でも次の一手は今決めろ。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_open_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "gate_23_kaito",
          "text": "",
          "textVariants": [
            {
              "text": "いま{{hour}}時だぞ。ここから先は「どうしてもやるべきこと」だけの時間だ。"
            },
            {
              "text": "{{hour}}時過ぎた。根性で粘る時間じゃない、判断を間違える時間だぞ。"
            },
            {
              "text": "もう{{hour}}時だ。このままダラダラ居残ると、自動操縦で社泊になるぞ。"
            }
          ],
          "nextNodeId": "sc_gate_23"
        },
        {
          "id": "sc_gate_23",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "gate_23",
          "text": "",
          "textVariants": [
            {
              "text": "もう23時。ここからの1時間は、明日の朝の1時間より重いよ。"
            },
            {
              "text": "今やってること、明日の8時にやったら何分で終わりそう？"
            },
            {
              "text": "一人で決めないで。続けるか帰るか、一緒に決めよう。"
            },
            {
              "text": "頭が回ってない時の判断って、だいたい外れるよね。"
            },
            {
              "text": "帰る準備だけ先にしよう。カバンに物を入れるだけでいいから。"
            },
            {
              "text": "終電、調べた？"
            }
          ],
          "nextNodeId": "wa_gate23_choice"
        },
        {
          "id": "wa_gate23_choice",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "ここからどうするか、一人で決めずに選ぼう。",
          "choices": [
            {
              "label": "会社を出る（撤収の段取りへ）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 深夜撤収"
            },
            {
              "label": "締切を過ぎてる作業がある",
              "nextNodeId": "wa_over_open",
              "effects": "load = overdue"
            },
            {
              "label": "今日は泊まって仕事する",
              "nextNodeId": "wa_stay_gate_open",
              "effects": "reason = 社泊検討"
            },
            {
              "label": "普通じゃない考えが浮かんでる",
              "nextNodeId": "sc_common_open"
            },
            {
              "label": "もういい、わかった",
              "nextNodeId": "wa_no_alone"
            }
          ]
        },
        {
          "id": "wa_route_gate_21",
          "type": "condition",
          "characterId": "kaito",
          "expression": "serious",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "todayCount >= 2 || minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "sc_gate_21_strong",
              "label": "本日2回目以上・45分以内 → strong優先"
            }
          ],
          "fallbackNodeId": "sc_gate_21"
        },
        {
          "id": "sc_gate_21",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "gate_21",
          "text": "",
          "textVariants": [
            {
              "text": "21時だ。ここから先は延長戦って自覚あるか？"
            },
            {
              "text": "今日のゴール、あと一個に絞れ。全部は無理だ。"
            },
            {
              "text": "次は何時まで何をやる？ 時刻だけでいいから決めろ。"
            },
            {
              "text": "22時に一回止まる。そこで続けるか帰るか決める。"
            },
            {
              "text": "今日も帰れない日にするのか？",
              "tag": "strong"
            },
            {
              "text": "疲れてるなら、それでいい。じゃあ撤収の段取りに入るぞ。"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "sc_gate_21_strong",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "gate_21",
          "preferStrong": true,
          "text": "",
          "textVariants": [
            {
              "text": "21時だ。ここから先は延長戦って自覚あるか？"
            },
            {
              "text": "今日のゴール、あと一個に絞れ。全部は無理だ。"
            },
            {
              "text": "次は何時まで何をやる？ 時刻だけでいいから決めろ。"
            },
            {
              "text": "22時に一回止まる。そこで続けるか帰るか決める。"
            },
            {
              "text": "今日も帰れない日にするのか？",
              "tag": "strong"
            },
            {
              "text": "疲れてるなら、それでいい。じゃあ撤収の段取りに入るぞ。"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "wa_route_afternoon",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "hesitationCount >= 2 || tapPace == slow || rushCount >= 2 || todayCount >= 2 || minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "sc_afternoon_escape_strong",
              "label": "迷い・即答・再訪 → 強め"
            }
          ],
          "fallbackNodeId": "sc_afternoon_escape"
        },
        {
          "id": "sc_afternoon_escape",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "afternoon_escape",
          "text": "",
          "textVariants": [
            {
              "text": "15時。今その画面、仕事のやつ？"
            },
            {
              "text": "17時まであと{{hoursTo17}}時間。今逃げた分は、そのまま夜に回るよ。"
            },
            {
              "text": "名前は言わなくていい。逃げてる先のほう、30秒だけ開いて。"
            },
            {
              "text": "スマホ伏せて。話はそれから。"
            },
            {
              "text": "午後、まだ何も進んでないなら、今がギリギリの線だよ。"
            },
            {
              "text": "逃げた時間の分だけ、帰る時間が後ろにずれるよ。",
              "tag": "strong"
            },
            {
              "text": "定時で帰れる日を、自分で潰してるの気づいてる？",
              "tag": "strong"
            },
            {
              "text": "本来、仕事は昼間に終わらせて帰るものだよ。"
            },
            {
              "text": "仕事中に他のことをしない。これ、当たり前のことだから。",
              "tag": "strong"
            },
            {
              "text": "昼に他のことした分が、そのまま夜の残業になってるよ。"
            },
            {
              "text": "就業時間は仕事の時間。アプリ作りも調べ物も、就業時間の外で。"
            }
          ],
          "nextNodeId": "wa_afternoon_check"
        },
        {
          "id": "sc_afternoon_escape_strong",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "afternoon_escape",
          "preferStrong": true,
          "text": "",
          "textVariants": [
            {
              "text": "逃げた時間の分だけ、帰る時間が後ろにずれるよ。",
              "tag": "strong"
            },
            {
              "text": "定時で帰れる日を、自分で潰してるの気づいてる？",
              "tag": "strong"
            },
            {
              "text": "17時まであと{{hoursTo17}}時間。今逃げた分は、そのまま夜に回るよ。"
            },
            {
              "text": "スマホ伏せて。話はそれから。"
            }
          ],
          "nextNodeId": "wa_afternoon_check"
        },
        {
          "id": "wa_afternoon_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "今、何してた？",
          "choices": [
            {
              "label": "アプリ・ツール作りしてた",
              "nextNodeId": "wa_route_side_project",
              "effects": "lastReason = app"
            },
            {
              "label": "ただ手が止まってた",
              "nextNodeId": "wa_micro_action"
            },
            {
              "label": "疲れた・休みたい",
              "nextNodeId": "wa_excuse_rest_rule",
              "effects": "lastReason = tired"
            },
            {
              "label": "言い訳が浮かんでる",
              "nextNodeId": "wa_excuse_choice"
            }
          ]
        },
        {
          "id": "wa_route_before_close",
          "type": "condition",
          "characterId": "kaito",
          "expression": "serious",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "hesitationCount >= 2 || tapPace == slow || rushCount >= 2 || todayCount >= 2 || minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "sc_before_close_strong",
              "label": "迷い・即答・再訪 → 強め"
            }
          ],
          "fallbackNodeId": "sc_before_close"
        },
        {
          "id": "sc_before_close",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "before_close",
          "text": "",
          "textVariants": [
            {
              "text": "17時だ。定時で帰る線、まだ生きてるか？"
            },
            {
              "text": "今止まってる分は、全部夜に回るぞ。"
            },
            {
              "text": "定時までに終わらせる一個を決めろ。今だ。"
            },
            {
              "text": "「夜やればいい」は今日はなしだ。",
              "tag": "strong"
            },
            {
              "text": "18時に一回確認する。そこまで手を止めるな。"
            },
            {
              "text": "昼から何回逃げた？ 数えなくていい。今ので最後にしろ。"
            },
            {
              "text": "この時間に止まった日は、だいたい帰りが遅くなってるよな。"
            },
            {
              "text": "疲れてるのはわかる。だから定時で切るんだ。"
            }
          ],
          "nextNodeId": "wa_before_close_choice"
        },
        {
          "id": "sc_before_close_strong",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "before_close",
          "preferStrong": true,
          "text": "",
          "textVariants": [
            {
              "text": "「夜やればいい」は今日はなしだ。",
              "tag": "strong"
            },
            {
              "text": "今止まってる分は、全部夜に回るぞ。"
            },
            {
              "text": "定時までに終わらせる一個を決めろ。今だ。"
            },
            {
              "text": "18時に一回確認する。そこまで手を止めるな。"
            }
          ],
          "nextNodeId": "wa_before_close_choice"
        },
        {
          "id": "wa_before_close_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "定時までの区切り、どれにする？",
          "choices": [
            {
              "label": "アプリ・ツール作りしてた",
              "nextNodeId": "wa_route_side_project",
              "effects": "lastReason = app"
            },
            {
              "label": "18時まで1本に絞ってやる",
              "nextNodeId": "wa_micro_action",
              "effects": "nextCheckpoint = 18時"
            },
            {
              "label": "30分だけ手を動かして様子を見る",
              "nextNodeId": "wa_micro_action",
              "effects": "nextCheckpoint = 30分後"
            },
            {
              "label": "今日は定時で切る（撤収へ）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 定時撤収"
            }
          ]
        },
        {
          "id": "wa_route_evening_drift",
          "type": "condition",
          "characterId": "kaito",
          "expression": "serious",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "todayCount >= 2 || minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "sc_evening_drift_strong",
              "label": "本日2回目以上・45分以内 → strong優先"
            }
          ],
          "fallbackNodeId": "sc_evening_drift"
        },
        {
          "id": "sc_evening_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "evening_drift",
          "text": "",
          "textVariants": [
            {
              "text": "18時過ぎた。ここで止まったら、今日も22時コースだぞ。"
            },
            {
              "text": "定時はもう過ぎてる。残ってる理由、一個言えるか？"
            },
            {
              "text": "この時間の「すぐやる」、今まで何回聞いたと思う？",
              "tag": "strong"
            },
            {
              "text": "飯食ったならなおさら今だ。座ってると寝るぞ。"
            },
            {
              "text": "21時まであと{{hoursTo21}}時間。今やらないなら帰れ。どっちかだ。"
            },
            {
              "text": "スマホ見てた時間、今日もう何分だ？"
            },
            {
              "text": "アプリいじって居残ってるなら、それは残業じゃない。",
              "tag": "strong"
            },
            {
              "text": "30秒だけ手を動かせ。それ以上は求めない。"
            }
          ],
          "nextNodeId": "wa_meter"
        },
        {
          "id": "sc_evening_drift_strong",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "evening_drift",
          "preferStrong": true,
          "text": "",
          "textVariants": [
            {
              "text": "18時過ぎた。ここで止まったら、今日も22時コースだぞ。"
            },
            {
              "text": "定時はもう過ぎてる。残ってる理由、一個言えるか？"
            },
            {
              "text": "この時間の「すぐやる」、今まで何回聞いたと思う？",
              "tag": "strong"
            },
            {
              "text": "飯食ったならなおさら今だ。座ってると寝るぞ。"
            },
            {
              "text": "21時まであと{{hoursTo21}}時間。今やらないなら帰れ。どっちかだ。"
            },
            {
              "text": "スマホ見てた時間、今日もう何分だ？"
            },
            {
              "text": "アプリいじって居残ってるなら、それは残業じゃない。",
              "tag": "strong"
            },
            {
              "text": "30秒だけ手を動かせ。それ以上は求めない。"
            }
          ],
          "nextNodeId": "wa_meter"
        },
        {
          "id": "sc_callback",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "callback",
          "text": "",
          "textVariants": [
            {
              "text": "前回止まった理由は「{{lastReason}}」だったね。今日も同じ？ やり方ごと変えてみよう。"
            },
            {
              "text": "前回の1手、覚えてる？ まずはそこから小さくいこう。"
            }
          ],
          "nextNodeId": "wa_open_check"
        },
        {
          "id": "wa_open_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "いまどんなタイミング？",
          "choices": [
            {
              "label": "普通に手が止まってる",
              "nextNodeId": "wa_open_random"
            },
            {
              "label": "いま外から戻ってきた",
              "nextNodeId": "sc_back_from_outing"
            },
            {
              "label": "一段落した／タバコ行くところ",
              "nextNodeId": "sc_after_break"
            },
            {
              "label": "普通じゃない考えが浮かんでる",
              "nextNodeId": "sc_common_open",
              "showIf": "hour >= 8 && hour < 12"
            }
          ]
        },
        {
          "id": "wa_open_random",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "random",
          "rules": [
            {
              "weight": 4,
              "nextNodeId": "wa_open_rei",
              "label": "レイ"
            },
            {
              "weight": 3,
              "nextNodeId": "wa_open_mina",
              "label": "ミナ"
            },
            {
              "weight": 3,
              "nextNodeId": "wa_open_kaito",
              "label": "カイト"
            }
          ],
          "fallbackNodeId": "wa_open_rei"
        },
        {
          "id": "wa_open_rei",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "open_rei",
          "text": "",
          "textVariants": [
            {
              "text": "{{timeLabel}}だね。気合いはいらないから、まずは今の引っかかりを一緒に見よう。"
            },
            {
              "text": "手が止まってるね。順番だけ整理すれば動けるから、1分だけ付き合って。"
            },
            {
              "text": "止まったことに気づけただけで上出来だよ。今の重さだけ測ろう。"
            }
          ],
          "nextNodeId": "wa_meter"
        },
        {
          "id": "wa_open_mina",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "open_mina",
          "text": "",
          "textVariants": [
            {
              "text": "お疲れさま。しんどいときは今より一段階下からでいいよ。"
            },
            {
              "text": "止まっちゃったね。責めないから、まず今の重さだけ教えて。"
            },
            {
              "text": "大丈夫、一人で抱えなくていいよ。小さくほぐしていこう。"
            }
          ],
          "nextNodeId": "wa_meter"
        },
        {
          "id": "wa_open_kaito",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "open_kaito",
          "text": "",
          "textVariants": [
            {
              "text": "おい、手が止まってるぞ。考える前にまず今の抵抗感だけ数字で出せ。"
            },
            {
              "text": "やる気待ちしても来ないぞ。今の重さを測って、30秒だけ動かすぞ。"
            },
            {
              "text": "止まったまま時間が溶けるのが一番もったいない。さっさと数字出そう。"
            }
          ],
          "nextNodeId": "wa_meter"
        },
        {
          "id": "wa_meter",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "いまの作業への抵抗感、1〜10でどのくらい？ 感覚でいいよ。",
          "inputMode": "slider",
          "varName": "resistance",
          "inputLabel": "抵抗感 (1:軽い 〜 10:動けない)",
          "minValue": 1,
          "maxValue": 10,
          "defaultValue": "6",
          "confirmLabel": "この重さで進む",
          "nextNodeId": "wa_route_pace"
        },
        {
          "id": "wa_route_pace",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "resistance >= 8",
              "nextNodeId": "wa_diag_heavy",
              "label": "抵抗感8以上 → 重度ルート最優先"
            },
            {
              "when": "meterResponseSec <= 1.5",
              "nextNodeId": "wa_diag_rush",
              "label": "スライダー即答 (<=1.5秒) → 焦り"
            },
            {
              "when": "meterResponseSec >= 8",
              "nextNodeId": "wa_diag_slow",
              "label": "スライダー長考 (>=8秒) → 迷い"
            }
          ],
          "fallbackNodeId": "wa_cause_choice"
        },
        {
          "id": "wa_diag_heavy",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "抵抗感{{resistance}}/10か、かなり重いな。まともにやろうとするな。どっちで行く？",
          "choices": [
            {
              "label": "30秒だけファイルを開く（0→1だけ）",
              "nextNodeId": "wa_micro_action",
              "effects": "reason = 重度ブロック"
            },
            {
              "label": "やることが山積みで重い（1個に絞る）",
              "nextNodeId": "wa_task_open",
              "effects": "load = tasks"
            },
            {
              "label": "今日は会社を出る（撤収へ）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 限界撤収"
            },
            {
              "label": "理由を整理してから決める",
              "nextNodeId": "wa_cause_choice"
            }
          ]
        },
        {
          "id": "wa_diag_rush",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "いま{{meterResponseSec}}秒で即答したね。ちょっと焦ってるかも。一息だけ吐いてから、いま何が起きてるか選んでみて。",
          "nextNodeId": "wa_cause_choice"
        },
        {
          "id": "wa_diag_slow",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "少し迷ったね（{{meterResponseSec}}秒）。頭の中で絡まってるだけだから、一番近いやつを1個だけ選ぼう。",
          "nextNodeId": "wa_cause_choice"
        },
        {
          "id": "wa_cause_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "抵抗感は{{resistance}}/10だね。今いちばん近い本音はどれ？",
          "choices": [
            {
              "label": "やることが山積みで、どれからか分からない",
              "nextNodeId": "wa_task_open",
              "effects": "load = tasks"
            },
            {
              "label": "問題・トラブルが山積みで手が止まってる",
              "nextNodeId": "wa_prob_open",
              "effects": "load = problems"
            },
            {
              "label": "締切を過ぎてるものがあって重い",
              "nextNodeId": "wa_over_open",
              "effects": "load = overdue"
            },
            {
              "label": "言い訳が浮かんでる",
              "nextNodeId": "wa_excuse_choice"
            },
            {
              "label": "普通じゃない考えが浮かんでる",
              "nextNodeId": "sc_common_open",
              "showIf": "hour >= 18 || hour < 12"
            },
            {
              "label": "大丈夫、すぐやる",
              "nextNodeId": "wa_route_excuse_daijoubu",
              "effects": "reason = ごまかし(大丈夫)"
            },
            {
              "label": "あと一個だけ片付けてから",
              "nextNodeId": "sc_excuse_atoikko",
              "effects": "reason = ごまかし(あと一個)"
            },
            {
              "label": "すぐやる",
              "nextNodeId": "sc_excuse_sugu",
              "effects": "reason = ごまかし(すぐやる)"
            },
            {
              "label": "本当にやる",
              "nextNodeId": "sc_excuse_hontou",
              "effects": "reason = ごまかし(本当に)"
            },
            {
              "label": "ちょっとだけ休んでから",
              "nextNodeId": "wa_excuse_rest_rule",
              "effects": "reason = 休憩逃避"
            },
            {
              "label": "アプリ・ツール作りしてた",
              "nextNodeId": "wa_route_side_project",
              "effects": "reason = アプリ作り逃避"
            },
            {
              "label": "完璧にやりたくて止まってる",
              "nextNodeId": "wa_reframe_perfect",
              "effects": "reason = 完璧主義"
            },
            {
              "label": "一段落した／タバコ行く",
              "nextNodeId": "sc_after_break",
              "effects": "reason = 区切りロス"
            },
            {
              "label": "今日は泊まって仕事する",
              "nextNodeId": "wa_stay_gate_open",
              "showIf": "hour >= 21 || hour < 3",
              "effects": "reason = 社泊検討"
            },
            {
              "label": "もういい、わかった",
              "nextNodeId": "wa_no_alone"
            }
          ]
        },
        {
          "id": "wa_route_excuse_daijoubu",
          "type": "condition",
          "characterId": "kaito",
          "expression": "serious",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "hour >= 18 && hour < 21",
              "nextNodeId": "sc_excuse_daijoubu_evening",
              "label": "18〜21時は一段きつく"
            }
          ],
          "fallbackNodeId": "sc_excuse_daijoubu"
        },
        {
          "id": "sc_excuse_daijoubu",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_daijoubu",
          "text": "",
          "textVariants": [
            {
              "text": "「大丈夫」は和田っちの赤信号な。",
              "tag": "strong"
            },
            {
              "text": "大丈夫って言った日、だいたい大丈夫じゃなかったよな。"
            },
            {
              "text": "何が大丈夫なのか、一個だけ言ってみ。"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "sc_excuse_daijoubu_evening",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_daijoubu",
          "preferStrong": true,
          "text": "",
          "textVariants": [
            {
              "text": "「大丈夫」は和田っちの赤信号な。しかも今は一番サボりが出る18〜21時だぞ。",
              "tag": "strong"
            },
            {
              "text": "この時間の「大丈夫、すぐやる」は信用しない。時刻だけ決めろ。"
            },
            {
              "text": "大丈夫って言った日、だいたい大丈夫じゃなかったよな。"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "sc_excuse_atoikko",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_atoikko",
          "text": "",
          "textVariants": [
            {
              "text": "「あと一個」のあとに一個で終わった日、思い出せる？",
              "tag": "strong"
            },
            {
              "text": "その「あと一個」、今日何回目だ？"
            },
            {
              "text": "じゃあその一個、何時に終わる？"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "sc_excuse_sugu",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_sugu",
          "text": "",
          "textVariants": [
            {
              "text": "「すぐ」って何分後だ？"
            },
            {
              "text": "すぐやるなら、今この瞬間でいいよな。"
            },
            {
              "text": "言った時点で始めてれば、もう一行進んでた。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "sc_excuse_hontou",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_hontou",
          "text": "",
          "textVariants": [
            {
              "text": "本当に本当に、が出たらだいたい本当じゃない。",
              "tag": "strong"
            },
            {
              "text": "「本当に」って付けるほど、自分でも疑ってるだろ。"
            },
            {
              "text": "本当なら、30秒タイマーで証明して。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_rest_rule",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_rest_rule",
          "text": "",
          "textVariants": [
            {
              "text": "ちょっと休むなら条件つきだ。横になるのは無し。座ったまま、3分だけ。"
            },
            {
              "text": "横になったらそのまま寝て社泊コースだぞ。座ったまま水を飲んで、30秒だけ戻るぞ。"
            },
            {
              "text": "横になるのは家の風呂のあとだ。今ここで休むなら、座ったまま3分だけな。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、頭の中で何て言ってる？",
          "choices": [
            {
              "label": "あとでやる",
              "nextNodeId": "wa_excuse_later",
              "effects": "lastReason = later"
            },
            {
              "label": "まだ時間ある",
              "nextNodeId": "wa_excuse_time",
              "effects": "lastReason = time"
            },
            {
              "label": "疲れた・集中できない",
              "nextNodeId": "wa_excuse_tired",
              "effects": "lastReason = tired"
            },
            {
              "label": "アプリも仕事の役に立つ",
              "nextNodeId": "wa_excuse_tool",
              "effects": "lastReason = tool"
            },
            {
              "label": "今日はもう無理",
              "nextNodeId": "wa_excuse_giveup",
              "effects": "lastReason = giveup"
            },
            {
              "label": "夜にまとめてやる",
              "nextNodeId": "wa_excuse_night",
              "effects": "lastReason = night"
            },
            {
              "label": "締切は少しくらい遅れてもいい",
              "nextNodeId": "wa_common_deadline",
              "effects": "lastReason = deadline"
            }
          ]
        },
        {
          "id": "wa_excuse_later",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "excuse_later",
          "text": "",
          "textVariants": [
            {
              "text": "あとって何時？言えないなら、それは『やらない』と同じだよ。"
            },
            {
              "text": "あとでやる仕事は、だいたい夜にやってる。"
            },
            {
              "text": "今30秒やるのと、夜に1時間やるの、どっちがいい？"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_time",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "excuse_time",
          "text": "",
          "textVariants": [
            {
              "text": "17時まであと{{hoursTo17}}時間。思ってるより短いよ。"
            },
            {
              "text": "時間があるうちに始めた人だけが、定時で帰れる。"
            },
            {
              "text": "『まだある』って言ってた時間、もう半分過ぎてない？"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_tired",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "excuse_tired",
          "text": "",
          "textVariants": [
            {
              "text": "疲れてるなら、なおさら早く終わらせて帰るんだよ。"
            },
            {
              "text": "集中できないのは、やらない理由じゃなくて、小さくやる理由。"
            },
            {
              "text": "元気になるのを待ってたら、今日は終わらないよ。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_tool",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "excuse_tool",
          "text": "",
          "textVariants": [
            {
              "text": "それ、今日の締切の仕事？違うなら今じゃない。"
            },
            {
              "text": "道具を磨く時間で、図面が1枚進むよ。",
              "tag": "strong"
            },
            {
              "text": "仕事のためのアプリで仕事が遅れたら、本末転倒でしょ。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_giveup",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "excuse_giveup",
          "text": "",
          "textVariants": [
            {
              "text": "全部は無理でも、30秒はできる。"
            },
            {
              "text": "無理かどうかは、始めてから決めて。",
              "tag": "strong"
            },
            {
              "text": "今日もそうやって、明日に回すの？"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_excuse_night",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "excuse_night",
          "text": "",
          "textVariants": [
            {
              "text": "仕事は会社の時間で終わらせるもの。夜は家に帰る時間だよ。",
              "tag": "strong"
            },
            {
              "text": "夜にまとめてやって、終わった日あった？"
            },
            {
              "text": "夜の自分に押しつけない。今の自分でやろう。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "sc_common_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_open",
          "text": "",
          "textVariants": [
            {
              "text": "普通の会社員は、定時で帰って、家で寝て、明日また来る。それだけ。"
            },
            {
              "text": "仕事は会社の時間で終わらせるもの。夜と週末は自分の時間。"
            },
            {
              "text": "寝ないで働くのは頑張りじゃない。次の日を前借りしてるだけ。",
              "tag": "strong"
            },
            {
              "text": "家に帰らないのは、普通じゃないよ。仕事が終わったら家に帰る。それが当たり前。",
              "tag": "strong"
            },
            {
              "text": "家は寝る場所、会社は働く場所。逆になってない？"
            },
            {
              "text": "何日家に帰ってないか、数えられる？"
            },
            {
              "text": "本来、仕事は昼間に終わらせて帰るものだよ。"
            },
            {
              "text": "仕事中に他のことをしない。これ、当たり前のことだから。",
              "tag": "strong"
            },
            {
              "text": "昼に他のことした分が、そのまま夜の残業になってるよ。"
            },
            {
              "text": "就業時間は仕事の時間。アプリ作りも調べ物も、就業時間の外で。"
            }
          ],
          "nextNodeId": "wa_common_choice"
        },
        {
          "id": "wa_common_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "今の考え、普通の会社員もやるか？",
          "choices": [
            {
              "label": "会社に泊まってやる",
              "nextNodeId": "wa_excuse_stay",
              "effects": "lastReason = stay"
            },
            {
              "label": "朝までやる・徹夜すればなんとかなる",
              "nextNodeId": "wa_excuse_allnight",
              "effects": "lastReason = allnight"
            },
            {
              "label": "終電で帰ればいい",
              "nextNodeId": "wa_common_lasttrain",
              "effects": "lastReason = lasttrain"
            },
            {
              "label": "土日にやればいい",
              "nextNodeId": "wa_common_weekend",
              "effects": "lastReason = weekend"
            },
            {
              "label": "車で寝ればいい",
              "nextNodeId": "wa_common_carsleep",
              "effects": "lastReason = carsleep"
            },
            {
              "label": "締切は少しくらい遅れてもいい",
              "nextNodeId": "wa_common_deadline",
              "effects": "lastReason = deadline"
            },
            {
              "label": "ごまかした・隠れて別のことしてた",
              "nextNodeId": "wa_common_lie",
              "effects": "lastReason = lie"
            },
            {
              "label": "仕事中に別のことしてた",
              "nextNodeId": "wa_common_offtask",
              "effects": "lastReason = offtask"
            },
            {
              "label": "朝いったん帰って昼に戻る",
              "nextNodeId": "wa_common_morningreturn",
              "showIf": "hour >= 8 && hour < 12",
              "effects": "lastReason = morningreturn"
            }
          ]
        },
        {
          "id": "wa_excuse_stay",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_stay",
          "text": "",
          "textVariants": [
            {
              "text": "泊まる前提で動いたら、終わる時間なんて決まらないよ。"
            },
            {
              "text": "泊まって片付く量なら、今日の残り時間で区切れる。区切って帰ろう。"
            },
            {
              "text": "会社は寝る場所じゃない。帰って寝て、明日の朝やるほうが早い。",
              "tag": "strong"
            },
            {
              "text": "泊まった次の日、まともに動けた？",
              "tag": "strong"
            },
            {
              "text": "今日やる分だけ決めて、それが終わったら帰る。それ以上はやらない。"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_excuse_allnight",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "excuse_allnight",
          "text": "",
          "textVariants": [
            {
              "text": "徹夜でなんとかなった日、あった？次の日が丸ごと潰れてるだけだよ。",
              "tag": "strong"
            },
            {
              "text": "朝までやるって決めた瞬間に、手が遅くなるの知ってるでしょ。"
            },
            {
              "text": "なんとかするのは徹夜じゃなくて、明日の朝の2時間。"
            },
            {
              "text": "徹夜は計画じゃない。計画が無いのを先送りしてるだけ。",
              "tag": "strong"
            },
            {
              "text": "今日やる分を一個決めて、それで帰る。残りは明日の朝。"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_common_lasttrain",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_lasttrain",
          "text": "",
          "textVariants": [
            {
              "text": "終電は帰る時間じゃなくて、最後の逃げ道だよ。"
            },
            {
              "text": "定時で帰る人が普通。終電は普通じゃない。",
              "tag": "strong"
            },
            {
              "text": "終電で帰った次の日、何時に起きられた？"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_common_weekend",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "土日は休む日。仕事の予備日じゃない。"
            },
            {
              "text": "平日に終わらない量を土日に回したら、来週も同じことになる。",
              "tag": "strong"
            },
            {
              "text": "休みの日に休めないのは、平日の段取りの問題だよ。"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_common_carsleep",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_carsleep",
          "text": "",
          "textVariants": [
            {
              "text": "車泊は常識じゃないよ。家があるなら家で寝る。",
              "tag": "strong"
            },
            {
              "text": "車で寝て疲れが取れた日、あった？"
            },
            {
              "text": "帰れるのに帰らないのは、仕事じゃなくてただの延長だよ。"
            },
            {
              "text": "布団で寝る。これ、一番大事なことだから。"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_common_deadline",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_deadline",
          "text": "",
          "textVariants": [
            {
              "text": "締切守らないのも常識外れだよ。帰らないのと同じくらい。",
              "tag": "strong"
            },
            {
              "text": "遅れるって連絡、もう入れた？入れてないなら、今やるしかない。"
            },
            {
              "text": "締切を守る人に仕事は回ってくる。守らない人には文句が回ってくる。"
            },
            {
              "text": "定時で帰るのと締切を守るの、両方できて普通だよ。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_common_lie",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_lie",
          "text": "",
          "textVariants": [
            {
              "text": "AIに嘘ついても、仕事は1ミリも進まないよ。",
              "tag": "strong"
            },
            {
              "text": "ごまかした分だけ、助けられなくなるのは自分だよ。"
            },
            {
              "text": "本当のこと言って。怒らないから。…たぶん。"
            },
            {
              "text": "会社にいるのに家にいるって言うの、もうやめよう。"
            },
            {
              "text": "隠れてこそこそやって、結局何が進んだ？",
              "tag": "strong"
            },
            {
              "text": "人に見せられない時間の使い方は、だいたい仕事じゃない。"
            },
            {
              "text": "こそこそやるくらいなら、堂々と仕事しよう。そのほうが早く帰れる。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_common_offtask",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_offtask",
          "text": "",
          "textVariants": [
            {
              "text": "本来、仕事は昼間に終わらせて帰るものだよ。"
            },
            {
              "text": "仕事中に他のことをしない。これ、当たり前のことだから。",
              "tag": "strong"
            },
            {
              "text": "昼に他のことした分が、そのまま夜の残業になってるよ。"
            },
            {
              "text": "就業時間は仕事の時間。アプリ作りも調べ物も、就業時間の外で。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_common_morningreturn",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "common_morningreturn",
          "text": "",
          "textVariants": [
            {
              "text": "朝に帰って昼に来るのは、出勤じゃなくて昼夜逆転だよ。",
              "tag": "strong"
            },
            {
              "text": "朝まで残る前提をやめれば、朝に帰る必要もなくなる。"
            },
            {
              "text": "普通は夜に帰って、朝に来る。順番、逆になってない？"
            },
            {
              "text": "朝8時に『今から帰る』って、それ始業時間だよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_route_side_project",
          "type": "condition",
          "characterId": "kaito",
          "expression": "serious",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "isWeekend == 1",
              "nextNodeId": "sc_side_project_weekend",
              "label": "週末 → 責めない"
            },
            {
              "when": "isWeekend == 0 && hour >= 9 && hour < 18",
              "nextNodeId": "sc_side_project_weekday",
              "label": "平日9〜17時 → strong優先"
            }
          ],
          "fallbackNodeId": "sc_side_project"
        },
        {
          "id": "sc_side_project_weekday",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "side_project",
          "preferStrong": true,
          "text": "",
          "textVariants": [
            {
              "text": "引き戻しアプリをいじって仕事から逃げてたら、本末転倒だろ。",
              "tag": "strong"
            },
            {
              "text": "アプリ作りは楽しい。で、今それ、誰が待ってる仕事だ？"
            },
            {
              "text": "ツールを磨くのは週末。平日の昼は図面だ。"
            },
            {
              "text": "楽しいほうに流れてるときは、だいたい本業がしんどいときな。"
            },
            {
              "text": "そのアプリ、今日の締切に一個でも関係あるか？"
            },
            {
              "text": "仕事以外のタブを閉じろ。アプリの続きは帰ってからだ。"
            },
            {
              "text": "「仕事の効率化のため」って言い訳、今日何回目だ？"
            },
            {
              "text": "1時間アプリをいじったら、1時間帰りが遅くなるだけだぞ。"
            },
            {
              "text": "作りたい気持ちはメモに一行だけ残せ。それで今は閉じろ。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "sc_side_project",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "side_project",
          "text": "",
          "textVariants": [
            {
              "text": "アプリ作りは楽しい。で、今それ、誰が待ってる仕事だ？"
            },
            {
              "text": "引き戻しアプリをいじって仕事から逃げてたら、本末転倒だろ。",
              "tag": "strong"
            },
            {
              "text": "ツールを磨くのは週末。今は今日の仕事を片付けて帰る時間だ。"
            },
            {
              "text": "楽しいほうに流れてるときは、だいたい本業がしんどいときな。"
            },
            {
              "text": "そのアプリ、今日の締切に一個でも関係あるか？"
            },
            {
              "text": "仕事以外のタブを閉じろ。アプリの続きは帰ってからだ。"
            },
            {
              "text": "「仕事の効率化のため」って言い訳、今日何回目だ？"
            },
            {
              "text": "1時間アプリをいじったら、1時間帰りが遅くなるだけだぞ。"
            },
            {
              "text": "作りたい気持ちはメモに一行だけ残せ。それで今は閉じろ。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "sc_side_project_weekend",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "side_project_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "週末なら好きなだけどうぞ。ただ、寝る時間だけは先に決めといて。"
            },
            {
              "text": "楽しいのはいいこと。月曜の朝に響かない時間で切ろうね。"
            }
          ],
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "sc_after_break",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "after_break",
          "text": "",
          "textVariants": [
            {
              "text": "区切りついたね。次は何時まで、何をする？"
            },
            {
              "text": "時計見て。ここでぼーっとすると30分は消える。"
            },
            {
              "text": "タバコ行くなら、戻って最初にやること一個だけ決めてから。吸いながら次を決めるのは無しね。"
            },
            {
              "text": "一段落のあとが一番崩れやすいの、もう知ってるでしょ。"
            },
            {
              "text": "休憩は何分にする？ 決めないと終わらないよ。"
            },
            {
              "text": "いい流れ。このまま次の一個まで行こう。"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "sc_back_from_outing",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "back_from_outing",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。座ったら、まず画面に作業を出そう。"
            },
            {
              "text": "外に出てた分、何時まで延ばすか先に決めよう。"
            },
            {
              "text": "戻ってすぐスマホは無しね。"
            },
            {
              "text": "出る前に何やってたか覚えてる？ そこから再開。"
            },
            {
              "text": "頭がちょっとリセットされた今が、一番入りやすいよ。"
            }
          ],
          "nextNodeId": "wa_checkpoint_time"
        },
        {
          "id": "wa_checkpoint_time",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "次は何時までの区切りにする？ 作業名は書かなくていいから、時刻だけ決めよう。",
          "choices": [
            {
              "label": "時刻を打ち込む",
              "nextNodeId": "wa_checkpoint_time_type"
            },
            {
              "label": "30分後まで",
              "nextNodeId": "wa_micro_action",
              "effects": "nextCheckpoint = 30分後"
            },
            {
              "label": "1時間後まで",
              "nextNodeId": "wa_micro_action",
              "effects": "nextCheckpoint = 1時間後"
            },
            {
              "label": "22時まで",
              "nextNodeId": "wa_micro_action",
              "showIf": "hour < 22",
              "effects": "nextCheckpoint = 22時"
            },
            {
              "label": "今日は会社を出る（撤収）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 区切り撤収"
            },
            {
              "label": "今日は泊まって仕事する",
              "nextNodeId": "wa_stay_gate_open",
              "showIf": "hour >= 21 || hour < 3",
              "effects": "reason = 社泊検討"
            },
            {
              "label": "普通じゃない考えが浮かんでる",
              "nextNodeId": "sc_common_open",
              "showIf": "hour >= 18 || hour < 4"
            }
          ]
        },
        {
          "id": "wa_reframe_perfect",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "effects": "microStep = 30点の雑な下書きを1行書く",
          "text": "最初から綺麗に仕上げようとすると止まっちゃうよね。今は1段階下げて、30点の雑な1行だけ作ってみよう。",
          "nextNodeId": "wa_micro_action"
        },
        {
          "id": "wa_no_alone",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "一人にならないで。「もういい」って閉じたあとが一番判断を間違えやすいの、知ってるよね。今からまずどっちにする？",
          "choices": [
            {
              "label": "30秒だけ最小の1手を触る",
              "nextNodeId": "wa_micro_action"
            },
            {
              "label": "やることを1個に絞って戻る",
              "nextNodeId": "wa_task_pick"
            },
            {
              "label": "今日は会社を出る（撤収へ）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 撤収選択"
            }
          ]
        },
        {
          "id": "wa_micro_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "30秒だけ実験しよう。やることは『{{microStep}}』だけ。できなくても責めないから、まず押してみろ。",
          "actionTitle": "30秒だけ実行: {{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "sc_praise",
          "retryNodeId": "wa_after_action_ng"
        },
        {
          "id": "sc_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "praise",
          "text": "",
          "textVariants": [
            {
              "text": "出れるじゃん。"
            },
            {
              "text": "ほら、0→1は越えた。"
            },
            {
              "text": "30秒でも動いたなら、今日はゼロじゃない。"
            },
            {
              "text": "今の感じ、覚えといて。次も使えるから。"
            },
            {
              "text": "よし、動いた。次の区切りまでこのまま行こう。"
            }
          ],
          "nextNodeId": "wa_end_focus"
        },
        {
          "id": "wa_after_action_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "止まっちゃったね。大丈夫、1段階だけハードルを下げよう。どっちがいい？",
          "choices": [
            {
              "label": "10秒だけ画面を開いて眺める",
              "nextNodeId": "wa_end_mini"
            },
            {
              "label": "やる1個を選び直す",
              "nextNodeId": "wa_task_pick"
            },
            {
              "label": "今日は会社を出る（撤収へ）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 限界撤収"
            },
            {
              "label": "もういい、わかった",
              "nextNodeId": "wa_no_alone"
            }
          ]
        },
        {
          "id": "wa_stay_over_entry",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "stay_over_pattern",
          "text": "",
          "textVariants": [
            {
              "text": "泊まるのはいい。でも泊まった夜に和田っちがやるミス、言うね。翌朝に予約を忘れてたこと、あったよな？"
            },
            {
              "text": "泊まるのはいい。でも泊まった夜に和田っちがやるミス、言うね。10時に出るつもりが13時になってたパターンな。"
            },
            {
              "text": "泊まるのはいい。でも泊まった夜に和田っちがやるミス、言うね。ご飯で眠くなって、ゲームしてまた寝落ちする流れだぞ。"
            }
          ],
          "nextNodeId": "sc_stay_over"
        },
        {
          "id": "sc_stay_over",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "stay_over",
          "text": "",
          "textVariants": [
            {
              "text": "一人で決めないで。手紙、先に聞いてみよう。"
            },
            {
              "text": "泊まるって決める前に、残ってる作業を書き出してみよう。"
            },
            {
              "text": "その作業、締切はいつで、誰が待ってるの？"
            },
            {
              "text": "泊まって終わる量なら、明日の朝早く来ても終わるんじゃない？"
            },
            {
              "text": "泊まるなら何時に寝るかまで決めよう。決めないなら帰ろう。"
            },
            {
              "text": "「もういい」って閉じたあとが一番危ないの、知ってるよね。",
              "tag": "strong"
            },
            {
              "text": "一人にならないで。じゃあ今から、まず何する？"
            }
          ],
          "nextNodeId": "wa_stay_letter"
        },
        {
          "id": "wa_stay_letter",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "手紙『判断を間違えるとき』——過去の和田っちからのメッセージだよ。「大丈夫と思っていることが、大丈夫じゃない」。読んだうえでどうする？",
          "choices": [
            {
              "label": "やっぱり会社を出る（撤収する）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 手紙で撤収"
            },
            {
              "label": "それでも続ける（レイと6項目を確認）",
              "nextNodeId": "wa_stay_step1"
            },
            {
              "label": "もういい、わかった",
              "nextNodeId": "wa_no_alone"
            }
          ]
        },
        {
          "id": "wa_stay_step1",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "了解。続けるなら6つだけ順番に確認しよう。まず①『今の段階』はどれ？",
          "choices": [
            {
              "label": "まだ手をつけていない（0%）",
              "nextNodeId": "wa_stay_step2"
            },
            {
              "label": "途中まで進んでいる",
              "nextNodeId": "wa_stay_step2"
            },
            {
              "label": "仕上げ・確認の段階",
              "nextNodeId": "wa_stay_step2"
            }
          ]
        },
        {
          "id": "wa_stay_step2",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "②『残り作業』はどのくらいの量？",
          "choices": [
            {
              "label": "30分〜1時間で終わる",
              "nextNodeId": "wa_stay_step3"
            },
            {
              "label": "2〜3時間はかかる",
              "nextNodeId": "wa_stay_step3"
            },
            {
              "label": "正直まだ読めない（なら撤収もアリ）",
              "nextNodeId": "wa_stay_step3"
            }
          ]
        },
        {
          "id": "wa_stay_step3",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "③『締切と渡す相手』は？ 明日の朝イチで誰かが待ってる？",
          "choices": [
            {
              "label": "明日の朝イチで渡す相手がいる",
              "nextNodeId": "wa_stay_step4"
            },
            {
              "label": "明日のお昼以降で間に合う",
              "nextNodeId": "wa_stay_step4"
            },
            {
              "label": "実は自分の気持ちの締切だけ",
              "nextNodeId": "sc_pack_up"
            }
          ]
        },
        {
          "id": "wa_stay_step4",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "④『今夜の到達点』を決めよう。全部じゃなく、どこまでできたら終わり？",
          "choices": [
            {
              "label": "骨組み・下書きが形になるところまで",
              "nextNodeId": "wa_stay_step5"
            },
            {
              "label": "送れる状態にして送信予約まで",
              "nextNodeId": "wa_stay_step5"
            },
            {
              "label": "キリのいい1ブロックだけ",
              "nextNodeId": "wa_stay_step5"
            }
          ]
        },
        {
          "id": "wa_stay_step5",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "⑤『確認時刻（延長するか帰るか決める時刻）』はいつにする？",
          "choices": [
            {
              "label": "30分後に一度止まって確認",
              "nextNodeId": "wa_stay_step6",
              "effects": "checkpointSec = 1800, checkpointUntil = 0, nextCheckpoint = 30分後"
            },
            {
              "label": "1時間後に一度止まって確認",
              "nextNodeId": "wa_stay_step6",
              "effects": "checkpointSec = 3600, checkpointUntil = 0, nextCheckpoint = 1時間後"
            },
            {
              "label": "24時に一度止まって確認",
              "nextNodeId": "wa_stay_step6",
              "effects": "checkpointUntil = 24, checkpointSec = 0, nextCheckpoint = 24時"
            }
          ]
        },
        {
          "id": "wa_stay_step6",
          "type": "choice",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "⑥『上限時刻（これを超えたら強制終了）』を決めよう。3時は最終ラインだよ。",
          "choices": [
            {
              "label": "24時を上限にする",
              "nextNodeId": "wa_stay_timer_route",
              "effects": "limitHour = 24"
            },
            {
              "label": "1時を上限にする",
              "nextNodeId": "wa_stay_timer_route",
              "effects": "limitHour = 25"
            },
            {
              "label": "3時（最終ライン）を上限にする",
              "nextNodeId": "wa_stay_timer_route",
              "effects": "limitHour = 27"
            },
            {
              "label": "やっぱり今ここで撤収する",
              "nextNodeId": "sc_pack_up"
            }
          ]
        },
        {
          "id": "wa_stay_timer_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "checkpointUntil == 24",
              "nextNodeId": "wa_stay_timer_24",
              "label": "24時までのタイマー"
            }
          ],
          "fallbackNodeId": "wa_stay_timer_sec"
        },
        {
          "id": "wa_stay_timer_sec",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "決めたね。確認時刻（{{nextCheckpoint}}）までタイマーを回して、鳴ったら必ず一度止まろう。",
          "actionTitle": "確認時刻まで集中（{{nextCheckpoint}}）",
          "timerSeconds": 1800,
          "timerSecondsVar": "checkpointSec",
          "successLabel": "✓ 区切りまで終わった",
          "retryLabel": "時間が来た・限界",
          "successNodeId": "wa_stay_limit_check",
          "retryNodeId": "wa_stay_limit_check"
        },
        {
          "id": "wa_stay_timer_24",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "決めたね。24時までのタイマーを回して、鳴ったら必ず一度止まろう。",
          "actionTitle": "24時の確認時刻まで集中",
          "timerSeconds": 1800,
          "timerUntilHour": 24,
          "successLabel": "✓ 区切りまで終わった",
          "retryLabel": "24時になった・限界",
          "successNodeId": "wa_stay_limit_check",
          "retryNodeId": "wa_stay_limit_check"
        },
        {
          "id": "wa_stay_limit_check",
          "type": "condition",
          "characterId": "rei",
          "expression": "serious",
          "conditionMode": "rules",
          "rules": [
            {
              "when": "lateHour >= limitHour",
              "nextNodeId": "sc_pack_up",
              "label": "上限時刻に到達 → 強制撤収"
            }
          ],
          "fallbackNodeId": "wa_stay_extend_choice"
        },
        {
          "id": "wa_stay_extend_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "確認時刻だよ。まだ上限時刻前だけど、どうする？",
          "choices": [
            {
              "label": "もう1区切りだけ続ける",
              "nextNodeId": "wa_stay_step5"
            },
            {
              "label": "ここで撤収する",
              "nextNodeId": "sc_pack_up"
            }
          ]
        },
        {
          "id": "sc_pack_up",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "pack_up",
          "text": "",
          "textVariants": [
            {
              "text": "撤収は休むことじゃない。会社を出ることだ。"
            },
            {
              "text": "横になるのは家の風呂のあと。今じゃない。"
            },
            {
              "text": "メモ一行残せ。明日の自分への引き継ぎだ。"
            },
            {
              "text": "打刻した？"
            },
            {
              "text": "電気、エアコン、窓、セコム、カード、鍵。順番に行くぞ。"
            },
            {
              "text": "帰ったら帰宅記録、米、充電、風呂。座る前にな。"
            }
          ],
          "nextNodeId": "wa_pack_memo"
        },
        {
          "id": "wa_pack_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "ステップ1：明日の最初の1手だけ、メモに1行残そう。書き終わったら次へ。",
          "actionTitle": "明日の最初の1手を1行メモ（最大3分）",
          "timerSeconds": 180,
          "successLabel": "✓ メモ書いた → 打刻確認へ",
          "retryLabel": "メモなしで打刻確認へ",
          "successNodeId": "wa_pack_clock",
          "retryNodeId": "wa_pack_clock"
        },
        {
          "id": "wa_pack_clock",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "ステップ2：打刻した？",
          "choices": [
            {
              "label": "✓ 打刻した",
              "nextNodeId": "wa_pack_check6"
            },
            {
              "label": "まだ → 今すぐ打刻する",
              "nextNodeId": "wa_pack_check6"
            }
          ]
        },
        {
          "id": "wa_pack_check6",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "ステップ3：会社を出る6項目、1つずつ指差しで確認するぞ。\n① 電気　② エアコン　③ 窓　④ セコムチェック　⑤ セコムカード　⑥ キーロック",
          "actionTitle": "退社6項目：電気・エアコン・窓・セコム確認・カード・鍵",
          "timerSeconds": 60,
          "successLabel": "✓ 6項目ぜんぶOK → 会社を出る",
          "retryLabel": "もう一度確認する",
          "successNodeId": "wa_end_rest",
          "retryNodeId": "wa_pack_check6"
        },
        {
          "id": "wa_end_focus",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、5分だけそのまま走ってみよう。5分経ったら区切りをつけて、次の時刻を決めればOKだよ。",
          "actionTitle": "5分だけ続ける（終わったら次の時刻を決める）",
          "timerMinutes": 5,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "wa_end_mini",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "1分だけ画面を眺めるだけでも十分だよ。無理そうならそのまま会社を出るルートに切り替えようね。",
          "actionTitle": "1分だけ画面を開く（無理なら撤収）",
          "timerMinutes": 1,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "wa_end_rest",
          "type": "ending",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "よし、会社を出ろ！ 帰ったら順番に：\n① 帰宅記録・施錠 → ② 米 → ③ Apple Watch と iPhone 充電 → ④ 風呂。\n家でも横になるのは風呂のあとだぞ。",
          "actionTitle": "撤収完了：帰宅記録・施錠 → 米 → 充電 → 風呂",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "wa_loc",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず、今どこにいる？ 場所によって話が変わるから。",
          "choices": [
            {
              "label": "家にいる",
              "nextNodeId": "wa_home_when",
              "effects": "place = home, placeLabel = 家"
            },
            {
              "label": "会社のデスク",
              "nextNodeId": "wa_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "タバコ休憩中",
              "nextNodeId": "wa_smoke_open",
              "effects": "place = smoke, placeLabel = 喫煙所"
            },
            {
              "label": "外にいる（現場・移動・店・車）",
              "nextNodeId": "wa_out_where",
              "effects": "place = outside, placeLabel = 外"
            }
          ]
        },
        {
          "id": "wa_home_when",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "家なんだね。今はどのタイミング？",
          "choices": [
            {
              "label": "出社前（これから会社に行く）",
              "nextNodeId": "wa_home_before_route",
              "effects": "homeState = before_work",
              "showIf": "hour >= 4 && hour < 16"
            },
            {
              "label": "社泊明けで帰ってきた",
              "nextNodeId": "wa_home_afterstay_route",
              "effects": "homeState = after_stay",
              "showIf": "hour >= 5 && hour < 18"
            },
            {
              "label": "仕事が終わって帰ってきた",
              "nextNodeId": "wa_home_afterwork_route",
              "effects": "homeState = after_work",
              "showIf": "hour >= 15 || hour < 5"
            },
            {
              "label": "休みの日",
              "nextNodeId": "wa_home_holiday",
              "effects": "homeState = holiday"
            }
          ]
        },
        {
          "id": "wa_home_before_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "出社前：時間帯判定",
          "rules": [
            {
              "when": "hour >= 11",
              "nextNodeId": "wa_home_before_late"
            }
          ],
          "fallbackNodeId": "wa_home_before"
        },
        {
          "id": "wa_home_before",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before",
          "text": "",
          "textVariants": [
            {
              "text": "家を出るまでが一番重い。出ちゃえば、あとは体が会社に向かってくれるよ。"
            },
            {
              "text": "考えるのは電車の中でいい。今は着替えるだけ。"
            },
            {
              "text": "今{{hour}}時{{minute}}分。何時に家を出るか、先に決めよう。"
            },
            {
              "text": "布団とスマホの近くにいる間は、出発はどんどん遅れていくよ。"
            },
            {
              "text": "{{timeLabel}}の家は、出るのが一番重い場所。だから順番だけ決めよう。"
            }
          ],
          "nextNodeId": "wa_home_before_why"
        },
        {
          "id": "wa_home_before_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_before_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。ここで出るか出ないかで、今日一日が決まるぞ。",
              "tag": "strong"
            },
            {
              "text": "遅れて行くのは気まずい。でも行かないと、明日はもっと重くなる。今出ろ。"
            },
            {
              "text": "昼までに着けば、午後はまるごと使える。まだ取り返せる時間だ。"
            }
          ],
          "nextNodeId": "wa_home_before_why"
        },
        {
          "id": "wa_home_before_why",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "出られない理由、いちばん近いのはどれ？",
          "choices": [
            {
              "label": "体が重い・眠い",
              "nextNodeId": "wa_home_before_body",
              "effects": "reason = 出社前_眠気"
            },
            {
              "label": "仕事のことを考えると気が重い",
              "nextNodeId": "wa_home_before_heavy",
              "effects": "reason = 出社前_気が重い"
            },
            {
              "label": "スマホ・動画・ゲームから離れられない",
              "nextNodeId": "wa_home_before_phone",
              "effects": "reason = 出社前_スマホ"
            },
            {
              "label": "準備がまだ（着替え・風呂・ご飯）",
              "nextNodeId": "wa_home_before_prep",
              "effects": "reason = 出社前_準備"
            },
            {
              "label": "本当に体調が悪い",
              "nextNodeId": "wa_home_sick"
            }
          ]
        },
        {
          "id": "wa_home_before_body",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_body",
          "text": "",
          "textVariants": [
            {
              "text": "眠いのは会社に着いても同じ。だったら、着いてから眠いほうがいいよ。"
            },
            {
              "text": "顔を洗って、水を一杯。それだけで体は起きる側に傾くよ。"
            },
            {
              "text": "まず何か口に入れよう。空っぽのままだと頭が動かないから。"
            }
          ],
          "nextNodeId": "wa_home_leave_time"
        },
        {
          "id": "wa_home_before_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "重いのは会社じゃなくて、残ってる仕事のほうだよね。それは着いてから一個ずつ見よう。"
            },
            {
              "text": "全部を家で考えなくていい。会社でやるのは、最初の一個だけ。"
            },
            {
              "text": "家で決めようとすると、いつまでも出られない。行ってから決めよう。"
            }
          ],
          "nextNodeId": "wa_home_leave_time"
        },
        {
          "id": "wa_home_before_phone",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_phone",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器から抜いて、カバンに入れろ。見るのは電車の中だ。"
            },
            {
              "text": "画面を伏せろ。続きは今日の夜だ。"
            },
            {
              "text": "その動画、会社に着いてからでも見られる。…見ないけどな。"
            }
          ],
          "nextNodeId": "wa_home_leave_time"
        },
        {
          "id": "wa_home_before_prep",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_prep",
          "text": "",
          "textVariants": [
            {
              "text": "完璧に準備しなくていい。着替えて、カバン持って、出る。それだけ。"
            },
            {
              "text": "ご飯は途中で買えばいい。家で座ると出られなくなるよ。"
            },
            {
              "text": "シャワーは5分。湯船は夜にしよう。"
            }
          ],
          "nextNodeId": "wa_home_leave_time"
        },
        {
          "id": "wa_home_sick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "本当に体調が悪いなら、休むのも仕事のうち。ただ、黙って休むのは無しね。どうする？",
          "choices": [
            {
              "label": "会社に連絡して休む",
              "nextNodeId": "wa_home_sick_end",
              "effects": "reason = 体調不良"
            },
            {
              "label": "少し休んで、午後から行く",
              "nextNodeId": "wa_home_sick_pm",
              "effects": "reason = 午後出社"
            },
            {
              "label": "やっぱり行ける",
              "nextNodeId": "wa_home_leave_time"
            }
          ]
        },
        {
          "id": "wa_home_sick_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "連絡だけ先に入れよう。『体調不良のため本日お休みします』、一行でいいよ。送ったら、横になって大丈夫。",
          "actionTitle": "会社に休みの連絡を入れる → 休む",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "wa_home_sick_pm",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出るか、今決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "12:00,13:00,14:00,+1時間",
          "nextNodeId": "wa_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "wa_home_leave_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "何時に家を出る？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+15分,+30分,+1時間",
          "nextNodeId": "wa_home_leave_action",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "wa_home_leave_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず1分。『着替える』か『カバンを玄関に置く』、どっちか一個だけやれ。",
          "actionTitle": "1分だけ：着替える／カバンを玄関に置く",
          "timerSeconds": 60,
          "successLabel": "✓ できた",
          "retryLabel": "まだ動けない",
          "successNodeId": "wa_home_leave_end",
          "retryNodeId": "wa_home_leave_ng"
        },
        {
          "id": "wa_home_leave_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "動けなかったね。もっと小さくしよう。どれならできそう？",
          "choices": [
            {
              "label": "立って洗面所まで行くだけ",
              "nextNodeId": "wa_home_leave_tiny"
            },
            {
              "label": "やっぱり今日は休む（連絡する）",
              "nextNodeId": "wa_home_sick_end",
              "effects": "reason = 体調不良"
            }
          ]
        },
        {
          "id": "wa_home_leave_tiny",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "それだけで大丈夫。30秒で洗面所まで。顔に水をかけたら戻ってきて。",
          "actionTitle": "30秒：立って洗面所で顔を洗う",
          "timerSeconds": 30,
          "successLabel": "✓ 洗った",
          "retryLabel": "まだ無理",
          "successNodeId": "wa_home_leave_action",
          "retryNodeId": "wa_home_leave_ng"
        },
        {
          "id": "wa_home_leave_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、{{leaveTime}}に家を出よう。会社に着いたら、最初の一個はそこで決めればいい。今は玄関まで。",
          "actionTitle": "{{leaveTime}}に家を出る（着いたら最初の1個）",
          "timerMinutes": 15,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "wa_home_afterstay_route",
          "type": "condition",
          "characterId": "mina",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "社泊明け：時間帯判定",
          "rules": [
            {
              "when": "hour >= 13",
              "nextNodeId": "wa_home_afterstay_late"
            }
          ],
          "fallbackNodeId": "wa_home_afterstay"
        },
        {
          "id": "wa_home_afterstay",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterstay",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。泊まったことを責める時間じゃないよ。大事なのは、ここから今日を崩さないこと。"
            },
            {
              "text": "泊まった翌日は、戻りが昼過ぎになって一日が崩れやすい。今それを止めよう。"
            },
            {
              "text": "まず風呂。横になるのはそのあと。順番だけ守ろう。"
            },
            {
              "text": "疲れてるのは当たり前。だからこそ、寝る時間と戻る時間を先に決めよう。"
            }
          ],
          "nextNodeId": "wa_home_afterstay_choice"
        },
        {
          "id": "wa_home_afterstay_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。泊まった翌日の「ちょっと休憩」が、また夕方まで伸びてるぞ。",
              "tag": "strong"
            },
            {
              "text": "昼過ぎまで家にいると、今日も仕事が夜に回る。いつもと同じ流れだ。"
            },
            {
              "text": "今から戻れば、まだ夕方までは使える。ここが分かれ道だ。"
            }
          ],
          "nextNodeId": "wa_home_afterstay_choice"
        },
        {
          "id": "wa_home_afterstay_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "仮眠してから会社に戻る",
              "nextNodeId": "wa_home_nap_len",
              "effects": "reason = 社泊明け仮眠",
              "showIf": "hour < 15"
            },
            {
              "label": "風呂に入って、そのまま会社に戻る",
              "nextNodeId": "wa_home_return_time",
              "effects": "reason = 社泊明け即戻り"
            },
            {
              "label": "今日は家で休む（半休・休み）",
              "nextNodeId": "wa_home_rest_day",
              "effects": "reason = 社泊明け休み"
            },
            {
              "label": "ダラダラしてて決められない",
              "nextNodeId": "wa_home_afterstay_drift"
            }
          ]
        },
        {
          "id": "wa_home_nap_len",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "仮眠は上限を決めてからね。何時間にする？",
          "choices": [
            {
              "label": "1時間",
              "nextNodeId": "wa_home_return_time",
              "effects": "napLen = 1時間"
            },
            {
              "label": "2時間",
              "nextNodeId": "wa_home_return_time",
              "effects": "napLen = 2時間"
            },
            {
              "label": "3時間（これが上限）",
              "nextNodeId": "wa_home_return_time",
              "effects": "napLen = 3時間"
            }
          ]
        },
        {
          "id": "wa_home_return_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出て、会社に戻る？",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+30分,11:00,12:00,13:00,14:00,15:00,16:00",
          "nextNodeId": "wa_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "wa_home_alarm",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "アラームを2回かけろ。{{leaveTime}}の30分前と、{{leaveTime}}ちょうど。かけたら風呂だ。",
          "actionTitle": "アラームを2回セット → 風呂",
          "timerSeconds": 60,
          "successLabel": "✓ かけた",
          "retryLabel": "まだかけてない",
          "successNodeId": "wa_home_afterstay_end",
          "retryNodeId": "wa_home_afterstay_drift"
        },
        {
          "id": "wa_home_afterstay_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{leaveTime}}に家を出る。会社に着いたら、まず最初の一個だけ決めよう。泊まった翌日を、ちゃんと立て直せてるよ。",
          "actionTitle": "風呂 → {{leaveTime}}に家を出る",
          "timerMinutes": 20,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "wa_home_rest_day",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "休むなら、ちゃんと休もう。会社には休むって伝えてある？",
          "choices": [
            {
              "label": "もう伝えてある",
              "nextNodeId": "wa_home_rest_end"
            },
            {
              "label": "まだ伝えてない",
              "nextNodeId": "wa_home_rest_contact"
            }
          ]
        },
        {
          "id": "wa_home_rest_contact",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "『昨日遅くまで作業したため、本日は休み（午後休）をいただきます』。一行でいいから送ろう。",
          "actionTitle": "2分：会社に休みの連絡を送る",
          "timerSeconds": 120,
          "successLabel": "✓ 送った",
          "retryLabel": "やっぱり会社に行く",
          "successNodeId": "wa_home_rest_end",
          "retryNodeId": "wa_home_return_time"
        },
        {
          "id": "wa_home_rest_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は休みの日。仕事のファイルは開かないでね。風呂、ご飯、それから寝よう。明日の最初の一個だけメモしておくと安心だよ。",
          "actionTitle": "風呂 → ご飯 → 早めに寝る（明日の1個だけメモ）",
          "timerMinutes": 10,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "wa_home_afterstay_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_drift",
          "text": "",
          "textVariants": [
            {
              "text": "決めないまま横になったら、起きたら夕方だ。知ってるだろ。",
              "tag": "strong"
            },
            {
              "text": "ダラダラするなら、せめて時刻だけ決めろ。戻るか休むか、それだけだ。"
            },
            {
              "text": "スマホを置いて、時刻を一個決めろ。それで今日は崩れない。"
            }
          ],
          "nextNodeId": "wa_home_return_time"
        },
        {
          "id": "wa_home_afterwork_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "帰宅後：時間帯判定",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "wa_home_night_late"
            }
          ],
          "fallbackNodeId": "wa_home_afterwork"
        },
        {
          "id": "wa_home_afterwork",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterwork",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。ちゃんと家に帰ってこれたね。それだけで今日は合格だよ。"
            },
            {
              "text": "帰ってきたなら、今日の仕事はもう閉店。ここからは家の時間。"
            },
            {
              "text": "家は休む場所。ここで仕事の続きを始めたら、会社に泊まるのと変わらないよ。"
            },
            {
              "text": "{{hour}}時に家にいる。それで今日は十分だよ。"
            }
          ],
          "nextNodeId": "wa_home_stress"
        },
        {
          "id": "wa_home_night_late",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_night_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だね。今からやることは、寝ることだけだよ。"
            },
            {
              "text": "この時間に考えることは、全部明日の朝のほうがうまくいくよ。"
            },
            {
              "text": "帰ってこれてえらい。あとは寝るだけ。"
            }
          ],
          "nextNodeId": "wa_home_afterwork_choice"
        },
        {
          "id": "wa_home_afterwork_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家で今、何してる？",
          "choices": [
            {
              "label": "仕事の続きをやろうとしてる",
              "nextNodeId": "wa_home_work_trap",
              "effects": "reason = 家で仕事"
            },
            {
              "label": "スマホ・動画・アプリでダラダラしてる",
              "nextNodeId": "wa_home_drift",
              "effects": "reason = 家でダラダラ"
            },
            {
              "label": "締切を過ぎてる仕事が気になって落ち着かない",
              "nextNodeId": "wa_home_overdue",
              "effects": "reason = 家で締切不安"
            },
            {
              "label": "どうしても今夜中に出さないといけない",
              "nextNodeId": "wa_home_must_open",
              "effects": "reason = 家で提出必須, load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "明日のことが不安で眠れない",
              "nextNodeId": "wa_home_anxious",
              "effects": "reason = 家で不安"
            },
            {
              "label": "帰ってきてそのまま座り込んでる",
              "nextNodeId": "wa_home_routine",
              "effects": "reason = 帰宅後停止"
            }
          ]
        },
        {
          "id": "wa_home_work_trap",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_work_trap",
          "text": "",
          "textVariants": [
            {
              "text": "家で仕事を始めたら、終わる時間がなくなる。会社に泊まるのと同じだぞ。",
              "tag": "strong"
            },
            {
              "text": "続きは明日の朝イチ。今やるのは、何から始めるかのメモ1行だけだ。"
            },
            {
              "text": "家でやって終わった日、あったか？ ダラダラ伸びて寝落ちしただけだろ。"
            }
          ],
          "nextNodeId": "wa_home_memo"
        },
        {
          "id": "wa_home_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_drift",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器へ。どうせ充電は必要だろ。"
            },
            {
              "text": "動画は「風呂のあと15分」って決めろ。先に風呂だ。"
            },
            {
              "text": "座ったままスマホを見ると、気づいたら2時間だ。先に風呂。"
            }
          ],
          "nextNodeId": "wa_home_routine"
        },
        {
          "id": "wa_home_overdue",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_overdue",
          "text": "",
          "textVariants": [
            {
              "text": "締切が気になるのは、ちゃんと気にしてる証拠。でも家でやっても進まないよ。"
            },
            {
              "text": "今できるのは、明日の何時に何を出すか決めることだけ。それで今夜は閉じよう。"
            },
            {
              "text": "夜に焦って開くと、そのまま朝になる。決めるのは時刻だけにしよう。"
            }
          ],
          "nextNodeId": "wa_home_overdue_choice"
        },
        {
          "id": "wa_home_overdue_choice",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日、何時までに出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "wa_home_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "wa_home_anxious",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_anxious",
          "text": "",
          "textVariants": [
            {
              "text": "不安は、紙に出すと半分になるよ。頭の中に置いたまま寝ないでね。"
            },
            {
              "text": "明日の最初の一個だけ決まれば、あとは明日の自分が動けるよ。"
            },
            {
              "text": "夜の不安は、実際より大きく見えるもの。朝になったら同じ量でも軽く見えるよ。"
            }
          ],
          "nextNodeId": "wa_home_memo"
        },
        {
          "id": "wa_home_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日の最初の1手だけ、メモに1行書こう。書いたら今日の仕事はおしまい。",
          "actionTitle": "2分：明日の最初の1手を1行メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "wa_home_routine",
          "retryNodeId": "wa_home_routine"
        },
        {
          "id": "wa_home_routine",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_routine",
          "text": "",
          "textVariants": [
            {
              "text": "帰ったら順番だ。帰宅記録、米、充電、風呂。座る前にな。"
            },
            {
              "text": "横になるのは風呂のあとだ。今じゃない。"
            },
            {
              "text": "まず米。それから風呂。考えるのはそのあとでいい。"
            }
          ],
          "nextNodeId": "wa_home_routine_end"
        },
        {
          "id": "wa_home_routine_end",
          "type": "ending",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "順番にいくぞ：① 帰宅記録・施錠 → ② 米 → ③ Apple Watch と iPhone 充電 → ④ 風呂。横になるのは風呂のあとだ。",
          "actionTitle": "帰宅ルーティン：記録 → 米 → 充電 → 風呂",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "wa_home_holiday",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_holiday",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日だね。今日は休むのが仕事の日だよ。"
            },
            {
              "text": "休みの日に仕事が浮かぶなら、メモに逃がして閉じよう。"
            },
            {
              "text": "休みをちゃんと休めたら、次の平日が軽くなるよ。"
            }
          ],
          "nextNodeId": "wa_home_holiday_choice"
        },
        {
          "id": "wa_home_holiday_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうなってる？",
          "choices": [
            {
              "label": "仕事が気になって休めない",
              "nextNodeId": "wa_home_holiday_memo",
              "effects": "reason = 休日に仕事が気になる"
            },
            {
              "label": "締切を過ぎてて、今日やるしかない",
              "nextNodeId": "wa_home_must_open",
              "effects": "reason = 休日に締切超過; load = overdue"
            },
            {
              "label": "ダラダラしてる・アプリをいじってる",
              "nextNodeId": "wa_home_holiday_bed",
              "effects": "reason = 休日ダラダラ"
            }
          ]
        },
        {
          "id": "wa_home_holiday_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "気になってることを全部メモに書き出そう。2分だけ。書いたら平日の自分に任せる。",
          "actionTitle": "2分：気になってることを全部メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "wa_home_holiday_bed",
          "retryNodeId": "wa_home_holiday_bed"
        },
        {
          "id": "wa_home_holiday_bed",
          "type": "input",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は何時に閉じて寝る？ 先に決めとこう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "23:00,0:00,1:00",
          "nextNodeId": "wa_home_holiday_end",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "wa_home_holiday_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}になったら閉じて寝よう。それまでは好きに過ごしていいよ。",
          "actionTitle": "{{nextCheckpoint}}まで休む（時間になったら閉じる）",
          "timerMinutes": 5,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "wa_desk_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_open",
          "text": "",
          "textVariants": [
            {
              "text": "席にはいるんだね。座れてるなら、あとは中身の問題だよ。"
            },
            {
              "text": "デスクで気が進まないのは普通。まず、仕事が今どうなってるか見よう。"
            },
            {
              "text": "画面の前にいるなら半分は来てる。何が重いのか、一緒に見よう。"
            },
            {
              "text": "{{timeLabel}}のデスクだね。{{hour}}時{{minute}}分、ここから立て直そう。"
            },
            {
              "text": "席に戻ってこられた時点で、半分は勝ってるよ。"
            }
          ],
          "nextNodeId": "wa_desk_mood"
        },
        {
          "id": "wa_smoke_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_open",
          "text": "",
          "textVariants": [
            {
              "text": "タバコ休憩か。休憩は流れを切る。戻りが長くなるのは知ってるよな。"
            },
            {
              "text": "吸ってる間に、戻って最初にやる一個を決めとけ。"
            },
            {
              "text": "何本目だ？ 1本で戻れ。"
            },
            {
              "text": "作業終わりの一服が、一番崩れやすい節目だぞ。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時{{minute}}分の一服か。吸い終わったら、そのまま席だぞ。"
            }
          ],
          "nextNodeId": "wa_smoke_choice"
        },
        {
          "id": "wa_smoke_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "今、どんな感じだ？",
          "choices": [
            {
              "label": "もうすぐ吸い終わる。戻るつもり",
              "nextNodeId": "wa_smoke_back",
              "effects": "reason = タバコ後"
            },
            {
              "label": "気が乗らなくて戻りたくない",
              "nextNodeId": "wa_smoke_heavy",
              "effects": "reason = タバコ逃避"
            },
            {
              "label": "2本目にいこうとしてる",
              "nextNodeId": "wa_smoke_second",
              "effects": "reason = タバコ2本目"
            },
            {
              "label": "もう10分以上ここにいる",
              "nextNodeId": "wa_smoke_long",
              "effects": "reason = タバコ長居"
            }
          ]
        },
        {
          "id": "wa_smoke_back",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "smoke_back",
          "text": "",
          "textVariants": [
            {
              "text": "いいね。火を消したら、どこにも寄らずに席まで。"
            },
            {
              "text": "戻ったらスマホは伏せて、画面に作業を出そう。"
            },
            {
              "text": "戻る前に、最初の一個だけ頭の中で決めとこう。"
            }
          ],
          "nextNodeId": "wa_smoke_walk"
        },
        {
          "id": "wa_smoke_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "戻りたくないのは、席に重い仕事が待ってるからだよね。何が重いのか、戻りながら決めよう。"
            },
            {
              "text": "気が乗るのを待ってたら、もう一本吸うことになるよ。気が乗らないまま戻っていい。"
            },
            {
              "text": "座ってしまえば半分は終わってる。中身は座ってから考えよう。"
            }
          ],
          "nextNodeId": "wa_smoke_walk"
        },
        {
          "id": "wa_smoke_second",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_second",
          "text": "",
          "textVariants": [
            {
              "text": "2本目は休憩じゃない、逃げだ。",
              "tag": "strong"
            },
            {
              "text": "1本で戻れ。2本目は次の区切りまで取っとけ。"
            },
            {
              "text": "2本目を吸っても、席の仕事は1ミリも減らないぞ。"
            }
          ],
          "nextNodeId": "wa_smoke_walk"
        },
        {
          "id": "wa_smoke_long",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_long",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時{{minute}}分だ。休憩は終わってる。"
            },
            {
              "text": "長居すると、戻ったあとも頭が戻らない。今切れ。"
            },
            {
              "text": "ここにいる時間が長いほど、席に戻るのが重くなるぞ。"
            }
          ],
          "nextNodeId": "wa_smoke_walk"
        },
        {
          "id": "wa_smoke_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "火を消して、そのまま席まで歩け。座ったらファイルを1個開く。そこまでで1分だ。",
          "actionTitle": "1分：火を消す → 席に戻る → ファイルを開く",
          "timerSeconds": 60,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "wa_mood_gate",
          "retryNodeId": "wa_smoke_ng"
        },
        {
          "id": "wa_smoke_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "戻れないね。じゃあもう少し小さくしよう。",
          "choices": [
            {
              "label": "自販機で水を買ってから戻る",
              "nextNodeId": "wa_smoke_water"
            },
            {
              "label": "とりあえず席に座るだけならできる",
              "nextNodeId": "wa_mood_gate"
            },
            {
              "label": "頭が回らない、今日はもう限界",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = タバコ後限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "wa_smoke_water",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "水を一本買って、飲みながら席まで歩こう。3分あれば十分だよ。",
          "actionTitle": "3分：水を買う → 席に戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ無理",
          "successNodeId": "wa_mood_gate",
          "retryNodeId": "wa_smoke_ng"
        },
        {
          "id": "wa_out_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "外のどこにいる？",
          "choices": [
            {
              "label": "現場・打ち合わせの帰り",
              "nextNodeId": "wa_out_site",
              "effects": "reason = 現場帰り"
            },
            {
              "label": "移動中（電車・歩き）",
              "nextNodeId": "wa_out_move",
              "effects": "reason = 移動中"
            },
            {
              "label": "店・カフェ・コンビニで止まってる",
              "nextNodeId": "wa_out_shop",
              "effects": "reason = 店で停止"
            },
            {
              "label": "車の中で止まってる",
              "nextNodeId": "wa_out_car",
              "effects": "reason = 車で停止"
            }
          ]
        },
        {
          "id": "wa_out_site",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_site",
          "text": "",
          "textVariants": [
            {
              "text": "現場帰りは崩れやすい節目だ。「ちょっとコーヒー」が1時間コースになるぞ。"
            },
            {
              "text": "外から戻ったら、まず目標を決めろ。座るのはそのあとだ。"
            },
            {
              "text": "現場で見てきたことは、忘れる前にメモ1行。それが戻って最初の一手だ。"
            }
          ],
          "nextNodeId": "wa_out_site_choice"
        },
        {
          "id": "wa_out_site_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "会社に戻って作業する",
              "nextNodeId": "wa_out_return_action",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "現場で問題が出た・宿題をもらった",
              "nextNodeId": "wa_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "直帰する",
              "nextNodeId": "wa_out_direct",
              "effects": "reason = 直帰",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "寄り道したい（コーヒー・ご飯）",
              "nextNodeId": "wa_out_shop"
            }
          ]
        },
        {
          "id": "wa_out_direct",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "out_direct",
          "text": "",
          "textVariants": [
            {
              "text": "直帰でいい。その代わり、現場のメモと明日の最初の一手だけ、今残しておこう。"
            },
            {
              "text": "直帰した日は、家で仕事を開かない。そこまでがセットだよ。"
            }
          ],
          "nextNodeId": "wa_out_direct_memo"
        },
        {
          "id": "wa_out_direct_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "現場で見たことと、明日の最初の1手。1行ずつでいいよ。",
          "actionTitle": "2分：現場メモと明日の1手を1行ずつ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま帰る）",
          "successNodeId": "wa_home_routine",
          "retryNodeId": "wa_home_routine"
        },
        {
          "id": "wa_out_move",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_move",
          "text": "",
          "textVariants": [
            {
              "text": "移動中は、着いて最初にやる一個を決める時間にしよう。"
            },
            {
              "text": "スマホを見るなら、今日のやることだけ見よう。"
            },
            {
              "text": "着いたら、座る前にファイルを開く。それだけ決めとこう。"
            }
          ],
          "nextNodeId": "wa_mood_gate"
        },
        {
          "id": "wa_out_shop",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_shop",
          "text": "",
          "textVariants": [
            {
              "text": "買ったら出ろ。座ったら1時間コースだ。"
            },
            {
              "text": "買うのは缶コーヒー1本。それで切り上げる。"
            },
            {
              "text": "中途半端に食べると眠くなるぞ。ちゃんと食べるなら時間を決めろ。"
            }
          ],
          "nextNodeId": "wa_out_shop_action"
        },
        {
          "id": "wa_out_shop_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "1分で会計して、店を出ろ。",
          "actionTitle": "1分：会計して店を出る",
          "timerSeconds": 60,
          "successLabel": "✓ 店を出た",
          "retryLabel": "ご飯をちゃんと食べる（時間を決める）",
          "successNodeId": "wa_out_return_action",
          "retryNodeId": "wa_out_meal"
        },
        {
          "id": "wa_out_meal",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "食べるならちゃんと食べよう。何分にする？",
          "choices": [
            {
              "label": "20分で食べて戻る",
              "nextNodeId": "wa_out_meal_end",
              "effects": "mealTime = 20分"
            },
            {
              "label": "30分で食べて戻る",
              "nextNodeId": "wa_out_meal_end",
              "effects": "mealTime = 30分"
            }
          ]
        },
        {
          "id": "wa_out_meal_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{mealTime}}で食べて、そのまま戻ろう。食べたあと座り込むと眠くなるから、食べ終わったらすぐ立ってね。",
          "actionTitle": "{{mealTime}}で食べる → すぐ立って戻る",
          "timerMinutes": 20,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "wa_out_car",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_car",
          "text": "",
          "textVariants": [
            {
              "text": "車は寝る場所でも休む場所でもない。移動する道具だ。",
              "tag": "strong"
            },
            {
              "text": "車の中でスマホを見てると、気づいたら暗くなってるぞ。"
            },
            {
              "text": "エンジンをかけるか、降りるか。どっちかを今やれ。"
            }
          ],
          "nextNodeId": "wa_out_car_choice"
        },
        {
          "id": "wa_out_car_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "どうする？",
          "choices": [
            {
              "label": "会社に戻る",
              "nextNodeId": "wa_out_return_action"
            },
            {
              "label": "家に帰る",
              "nextNodeId": "wa_out_direct",
              "effects": "reason = 車から帰宅",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "眠くて運転が不安",
              "nextNodeId": "wa_out_car_nap"
            }
          ]
        },
        {
          "id": "wa_out_car_nap",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "眠いまま運転はしないで。アラームを15分後にかけて、目を閉じよう。起きたら水を飲んで、そのまま出発ね。",
          "actionTitle": "15分だけ仮眠 → 水 → 出発",
          "timerMinutes": 15
        },
        {
          "id": "wa_out_return_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "戻るぞ。着いたら座る前にファイルを開く。まずは歩き出す（エンジンをかける）だけだ。",
          "actionTitle": "1分：歩き出す／エンジンをかける",
          "timerSeconds": 60,
          "successLabel": "✓ 動き出した",
          "retryLabel": "まだ動けない",
          "successNodeId": "wa_mood_gate",
          "retryNodeId": "wa_mood_gate"
        },
        {
          "id": "wa_load_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "仕事、今どんな状況？ いちばん近いのを選んで。",
          "choices": [
            {
              "label": "かなり山積み放置状態。優先順位喪失",
              "nextNodeId": "wa_task_open",
              "effects": "load = tasks, loadLabel = 山積み放置・優先順位喪失"
            },
            {
              "label": "問題・トラブルが山積みで手が止まってる",
              "nextNodeId": "wa_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "締切を過ぎてるものがある",
              "nextNodeId": "wa_over_open",
              "effects": "load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "締切が近いのに「まだいける」と思ってる",
              "nextNodeId": "wa_near_open",
              "effects": "load = near, loadLabel = 締切が近い"
            },
            {
              "label": "泊まりで作業中・泊まりそう",
              "nextNodeId": "wa_stay_gate_open",
              "effects": "load = stay, loadLabel = 泊まりそう",
              "showIf": "hour >= 21 || hour < 6"
            },
            {
              "label": "詰まってはない。ただ気が乗らない",
              "nextNodeId": "wa_start",
              "effects": "load = none, loadLabel = なんとなく気が乗らない"
            }
          ]
        },
        {
          "id": "wa_task_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_open",
          "text": "",
          "textVariants": [
            {
              "text": "山積みなのはわかった。でも片付くのは、いつも1個ずつだ。"
            },
            {
              "text": "全部見てるから動けないんだ。見るのは1個だけでいい。"
            },
            {
              "text": "山が高いほど、早く1個目に手をつけたほうが勝つ。"
            },
            {
              "text": "山積みの日に限って、関係ないことをしたくなる。知ってるよな。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時で山積みか。今から全部は無理だ。だから1個だけやる。"
            },
            {
              "text": "山を眺めてる時間が一番山を高くする。1個選べ。"
            },
            "優先順位が飛んでるなら、基準を一個だけ決めて選べばいい。全部の順番はいらない。"
          ],
          "nextNodeId": "wa_task_route"
        },
        {
          "id": "wa_task_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "山積み：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "wa_task_night"
            }
          ],
          "fallbackNodeId": "wa_task_pick"
        },
        {
          "id": "wa_task_night",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_night",
          "text": "",
          "textVariants": [
            {
              "text": "この時間に山を崩しきるのは無理だ。今夜やるのは1個だけ。あとは明日の朝に回す。"
            },
            {
              "text": "山積みの夜ほど泊まりたくなる。でも泊まっても山は減らないぞ。"
            }
          ],
          "nextNodeId": "wa_task_pick"
        },
        {
          "id": "wa_task_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "山の中から1個だけ選ぶなら、どれ？",
          "choices": [
            {
              "label": "締切が一番近いもの",
              "nextNodeId": "wa_task_stage",
              "effects": "microStep = 締切が一番近いファイルを開く"
            },
            {
              "label": "誰かが返事を待ってるもの",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = 待たれてる件のメールかファイルを開く"
            },
            {
              "label": "5分で終わる小さいもの（返信・確認）",
              "nextNodeId": "wa_task_quick",
              "effects": "microStep = 5分で終わる1件を片付ける"
            },
            {
              "label": "選べない・全部気になる",
              "nextNodeId": "wa_task_list"
            }
          ]
        },
        {
          "id": "wa_task_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "頭の中にあるのを全部、紙かメモに書き出そう。2分だけ。順番はあとで決めるから、とにかく出す。",
          "actionTitle": "2分：やることを全部書き出す",
          "timerSeconds": 120,
          "successLabel": "✓ 書き出した",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "wa_task_pick2",
          "retryNodeId": "wa_task_pick2"
        },
        {
          "id": "wa_task_pick2",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "書き出したね。その中で、締切が一番近いのに印をつけて。それが今の1個だよ。",
          "choices": [
            {
              "label": "印をつけた",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = 印をつけた1個のファイルを開く"
            },
            {
              "label": "締切がどれも分からない",
              "nextNodeId": "wa_task_unknown",
              "effects": "microStep = 一番大きい案件の締切を確認する"
            }
          ]
        },
        {
          "id": "wa_task_unknown",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "task_unknown",
          "text": "",
          "textVariants": [
            {
              "text": "締切が分からないのが一番危ない。まず一番大きい案件の締切を確認しよう。"
            },
            {
              "text": "締切が分からないまま進めると、全部が「まだいける」に見えちゃうよ。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_task_quick",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_quick",
          "text": "",
          "textVariants": [
            {
              "text": "小さいのから片付けるのはアリだ。ただし1件だけな。2件目に行ったら逃げだぞ。"
            },
            {
              "text": "5分で終わるやつで勢いをつけろ。終わったらすぐ重いのに行く。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_prob_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_open",
          "text": "",
          "textVariants": [
            {
              "text": "問題が山積みだと、全部いっぺんに見ちゃって固まるよね。見るのは目の前の1個だけ。"
            },
            {
              "text": "問題は、手をつけた順にしか減らない。考えてる間は1個も減らないよ。"
            },
            {
              "text": "全部を解決しなくていい。今日は目の前の1個を前に進めるだけ。"
            },
            {
              "text": "とにかく目の前。遠くの問題は、今は見ない。",
              "tag": "strong"
            },
            {
              "text": "{{timeLabel}}に問題だらけだと、頭が全部持っていかれるよね。目の前の1個だけ拾おう。"
            }
          ],
          "nextNodeId": "wa_prob_pick"
        },
        {
          "id": "wa_prob_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "いちばん目の前にある問題はどれ？",
          "choices": [
            {
              "label": "誰かに返事・確認を待たれてる",
              "nextNodeId": "wa_prob_reply",
              "effects": "microStep = 確認して何時までに返すか一報を送る"
            },
            {
              "label": "ミス・手戻りが見つかった",
              "nextNodeId": "wa_prob_mistake",
              "effects": "microStep = ミス箇所に印をつけて直す範囲を1行で書く"
            },
            {
              "label": "上司・相手と揉めてて頭から離れない",
              "nextNodeId": "wa_prob_conflict",
              "effects": "microStep = 言いたいことをメモに1行書いて閉じる"
            },
            {
              "label": "相手の返事待ちで進められない",
              "nextNodeId": "wa_prob_waiting",
              "effects": "microStep = 返事待ちの間にできる別の1個を開く"
            },
            {
              "label": "何が問題なのか整理できてない",
              "nextNodeId": "wa_prob_list"
            }
          ]
        },
        {
          "id": "wa_prob_reply",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_reply",
          "text": "",
          "textVariants": [
            {
              "text": "返事は完璧じゃなくていい。まず『受け取りました、何時までに返します』だけ送ろう。"
            },
            {
              "text": "待たせてる時間が長いほど、返しにくくなる。一報だけでも先に。"
            },
            {
              "text": "中身はあとでいい。相手が知りたいのは、いつ返ってくるかだよ。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_prob_mistake",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_mistake",
          "text": "",
          "textVariants": [
            {
              "text": "ミスは見つかった時点で半分直ってる。隠すと倍になるぞ。"
            },
            {
              "text": "直す範囲を先に決めろ。全部やり直す必要はない。"
            },
            {
              "text": "落ち込むのはあとでいい。今は印をつけるだけだ。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_prob_conflict",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_conflict",
          "text": "",
          "textVariants": [
            {
              "text": "揉めてることが頭から離れないの、しんどいよね。言いたいことはメモに1行書いて、いったん閉じよう。"
            },
            {
              "text": "前にもあったよね、メモに1行書いて作業に戻ったら落ち着いたこと。今回もそれでいこう。"
            },
            {
              "text": "相手の言い分を今ここで整理しなくていいよ。手を動かしてるうちに、頭も落ち着くから。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_prob_waiting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_waiting",
          "text": "",
          "textVariants": [
            {
              "text": "待ってる間に止まるのが一番もったいない。返事が来たらすぐ動けるように、別の1個を進めよう。"
            },
            {
              "text": "催促が必要なら、一行で送っておこう。それで手は空くよ。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_prob_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "問題を全部、1行ずつ書き出そう。2分だけ。書いたら、今日中に動かさないとまずいもの1個に印をつけて。",
          "actionTitle": "2分：問題を全部書き出す → 1個に印",
          "timerSeconds": 120,
          "successLabel": "✓ 印をつけた",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "wa_prob_pick",
          "retryNodeId": "wa_prob_pick"
        },
        {
          "id": "wa_over_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_open",
          "text": "",
          "textVariants": [
            {
              "text": "締切はもう過ぎてる。今は遅れを嘆く時間じゃない。「いつ出すか」を決める時間だ。"
            },
            {
              "text": "過ぎた締切は戻らない。でも、ここからの遅れは止められる。"
            },
            {
              "text": "遅れてるときほど、関係ないことをしたくなる。今はそれ一本だ。",
              "tag": "strong"
            },
            {
              "text": "「まだ大丈夫」は締切前の言葉だ。もう過ぎてるぞ。"
            },
            {
              "text": "{{timeLabel}}の時点で締切超過か。なら今日の残り時間は、全部それに使う。"
            },
            {
              "text": "遅れてる仕事があるのに、別のことをしてる余裕はないぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "wa_over_contact"
        },
        {
          "id": "wa_over_contact",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "遅れてること、相手に伝えてる？",
          "choices": [
            {
              "label": "伝えてない",
              "nextNodeId": "wa_over_tell",
              "effects": "reason = 締切超過_未連絡"
            },
            {
              "label": "催促が来てる",
              "nextNodeId": "wa_over_tell",
              "effects": "reason = 締切超過_催促あり"
            },
            {
              "label": "伝えてあって、新しい期限がある",
              "nextNodeId": "wa_over_keep",
              "effects": "reason = 締切超過_再期限"
            }
          ]
        },
        {
          "id": "wa_over_tell",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_tell",
          "text": "",
          "textVariants": [
            {
              "text": "まず一報だ。言い訳はいらない。何時に出すかだけ言え。"
            },
            {
              "text": "黙ってる時間が一番信用をなくす。遅れてるなら、今すぐ伝えろ。"
            },
            {
              "text": "謝るのは一行でいい。大事なのは、次に出す時刻だ。"
            }
          ],
          "nextNodeId": "wa_over_promise"
        },
        {
          "id": "wa_over_promise",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "何時に出すって伝える？ 守れる時刻にしよう。",
          "choices": [
            {
              "label": "今日の◯時（時刻を打ち込む）",
              "nextNodeId": "wa_over_promise_today",
              "showIf": "hour >= 5 && hour < 21"
            },
            {
              "label": "明日の◯時（時刻を打ち込む）",
              "nextNodeId": "wa_over_promise_tmr"
            },
            {
              "label": "明日の朝10時",
              "nextNodeId": "wa_over_send",
              "effects": "promiseTime = 明日の10時"
            },
            {
              "label": "明日中",
              "nextNodeId": "wa_over_send",
              "effects": "promiseTime = 明日中"
            }
          ]
        },
        {
          "id": "wa_over_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "『遅れて申し訳ありません。{{promiseTime}}までにお送りします』。この一行だけ送ろう。",
          "actionTitle": "3分：遅延の一報を送る（{{promiseTime}}まで）",
          "timerSeconds": 180,
          "successLabel": "✓ 送った",
          "retryLabel": "送るのが怖い",
          "successNodeId": "wa_over_stage",
          "retryNodeId": "wa_over_scared"
        },
        {
          "id": "wa_over_scared",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "送るの、怖いよね。でも送らないままのほうが、ずっと重くなっていくよ。下書きだけ作って、送るのは5分後でもいい。どうする？",
          "choices": [
            {
              "label": "やっぱり送る",
              "nextNodeId": "wa_over_send"
            },
            {
              "label": "先に上司に相談する",
              "nextNodeId": "wa_over_boss"
            },
            {
              "label": "送らずに、まず作業を進める",
              "nextNodeId": "wa_over_stage"
            }
          ]
        },
        {
          "id": "wa_over_boss",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "上司に一言だけ。『◯◯が遅れています。出せる時刻と業務量の調整を相談させてください』。お願いじゃなくて、調整の相談でいいんだよ。",
          "actionTitle": "3分：上司に調整の相談を送る",
          "timerSeconds": 180,
          "successLabel": "✓ 送った・話した",
          "retryLabel": "あとで（先に作業）",
          "successNodeId": "wa_over_stage",
          "retryNodeId": "wa_over_stage"
        },
        {
          "id": "wa_over_keep",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "その新しい期限、本当に守れる？ 感覚じゃなくて、残りの作業で考えよう。",
          "choices": [
            {
              "label": "守れる",
              "nextNodeId": "wa_over_stage"
            },
            {
              "label": "正直あやしい",
              "nextNodeId": "wa_over_risky"
            },
            {
              "label": "期限がいつだったか曖昧",
              "nextNodeId": "wa_over_check",
              "effects": "microStep = メールを開いて新しい期限を確認する"
            }
          ]
        },
        {
          "id": "wa_over_risky",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_risky",
          "text": "",
          "textVariants": [
            {
              "text": "あやしいなら、分かった今のうちに言え。当日に言うのが一番まずい。"
            },
            {
              "text": "削れる範囲を決めて、上司に調整を相談だ。一人で抱えるな。"
            }
          ],
          "nextNodeId": "wa_over_boss"
        },
        {
          "id": "wa_over_check",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_check",
          "text": "",
          "textVariants": [
            {
              "text": "まず期限を確認しよう。メールを1通見るだけでいいよ。"
            },
            {
              "text": "期限が曖昧なままだと、また「まだいける」になっちゃう。今確かめよう。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_over_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "wa_over_route",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "ベース・形はできてる",
              "nextNodeId": "wa_over_route",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "wa_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            },
            {
              "label": "ほぼ完成、出すだけ",
              "nextNodeId": "wa_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            }
          ]
        },
        {
          "id": "wa_over_finish",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_finish",
          "text": "",
          "textVariants": [
            {
              "text": "仕上げは軽く見ないで。文字入れと印刷だけで4時間以上かかったこと、あったよね。"
            },
            {
              "text": "仕上げまで来てるなら、出せる形まであと少し。でも時間は多めに見ておこう。"
            }
          ],
          "nextNodeId": "wa_over_route"
        },
        {
          "id": "wa_over_submit",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_submit",
          "text": "",
          "textVariants": [
            {
              "text": "出すだけなら今出せ。完璧にしてから、は無しだ。",
              "tag": "strong"
            },
            {
              "text": "直したい所はあとで差し替えればいい。まず出す。"
            },
            {
              "text": "出せる状態のものを抱えてるのが一番もったいないぞ。"
            }
          ],
          "nextNodeId": "wa_over_route"
        },
        {
          "id": "wa_over_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "締切：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "wa_over_night"
            }
          ],
          "fallbackNodeId": "wa_back_time"
        },
        {
          "id": "wa_over_night",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "{{hour}}時だ。締切を過ぎてても、ダラダラ居残って片付けるのは無しだ。どうする？",
          "choices": [
            {
              "label": "あと1時間だけやって、出せる所まで出す",
              "nextNodeId": "wa_back_action",
              "effects": "nextCheckpoint = 1時間後",
              "showIf": "hour >= 21 && hour < 23"
            },
            {
              "label": "明日の朝何時に出すか決めて、今日は出る",
              "nextNodeId": "wa_over_morning"
            },
            {
              "label": "今日は泊まってでもやる",
              "nextNodeId": "wa_stay_gate_open",
              "effects": "reason = 締切超過で社泊検討"
            }
          ]
        },
        {
          "id": "wa_over_morning",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日、何時に出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00",
          "nextNodeId": "wa_over_morning_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "wa_over_morning_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日の最初の1手と『{{promiseTime}}に出す』を、メモに1行。相手にも同じ時刻を伝えておこう。",
          "actionTitle": "2分：明日の1手と提出時刻をメモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた → 撤収へ",
          "retryLabel": "書けない（撤収へ）",
          "successNodeId": "sc_pack_up",
          "retryNodeId": "sc_pack_up"
        },
        {
          "id": "wa_near_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_open",
          "text": "",
          "textVariants": [
            {
              "text": "「まだいける」は判断じゃなくて、止まる合図だよ。"
            },
            {
              "text": "締切まで1〜2日あると感じた瞬間に止まる。夏休みの宿題と同じパターンだね。"
            },
            {
              "text": "間に合うかどうかは、感覚じゃなくて時間を足して決めよう。"
            },
            {
              "text": "「明日やれば間に合う」って、前にも言ってなかった？",
              "tag": "strong"
            },
            {
              "text": "「まだいける」と思った日の夜に、毎回慌ててない？ 今日のうちに一歩でも。"
            }
          ],
          "nextNodeId": "wa_near_stage"
        },
        {
          "id": "wa_near_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "wa_near_zero",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "形はできてる",
              "nextNodeId": "wa_near_mid",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "wa_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            }
          ]
        },
        {
          "id": "wa_near_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_zero",
          "text": "",
          "textVariants": [
            {
              "text": "手つかずなら、もう余裕はない。図面1枚、資料整理から印刷まで8時間はかかるぞ。"
            },
            {
              "text": "「2、3時間で終わる」は、終わらない合図だ。今日始めろ。",
              "tag": "strong"
            },
            {
              "text": "余裕があると思った日から止まってるんだ。今日の1手目を今やれ。"
            }
          ],
          "nextNodeId": "wa_over_route"
        },
        {
          "id": "wa_near_mid",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "near_mid",
          "text": "",
          "textVariants": [
            {
              "text": "形ができてるなら、今日は文字入れに入るところまで進めよう。そこまで行けば、明日崩れても立て直せるよ。"
            },
            {
              "text": "一番重い工程はまだ先だよ。今日のうちに一歩でも近づこう。"
            }
          ],
          "nextNodeId": "wa_over_route"
        },
        {
          "id": "wa_back_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "+25分,+1時間,17:00,19:00,21:00,23:00",
          "nextNodeId": "wa_back_pace",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "wa_back_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで。まず30秒、『{{microStep}}』だけやれ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "wa_back_praise",
          "retryNodeId": "wa_back_ng"
        },
        {
          "id": "wa_back_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "back_praise",
          "text": "",
          "textVariants": [
            {
              "text": "戻れたね。山はこうやって1個ずつ低くなるよ。"
            },
            {
              "text": "ほら、手が動いた。そのまま{{nextCheckpoint}}まで行こう。"
            },
            {
              "text": "1個目に触れたなら、もう止まってないよ。"
            },
            {
              "text": "いいね。この1個が終わったら、次の1個を選べばいい。"
            },
            {
              "text": "{{loadLabel}}でも、1個目は動いた。それが全部だよ。"
            },
            {
              "text": "{{placeLabel}}から戻ってこれたね。そのまま{{nextCheckpoint}}まで。"
            }
          ],
          "nextNodeId": "wa_back_end"
        },
        {
          "id": "wa_back_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで、この1個だけ。25分走ったら一回顔を上げて、終わってたら次の1個、終わってなければそのまま続けよう。",
          "actionTitle": "25分集中：{{microStep}}（{{nextCheckpoint}}まで）",
          "timerMinutes": 25,
          "closingText": "{{nextCheckpoint}}に一回顔を上げよう。それまではこの1個だけ見てればいい。"
        },
        {
          "id": "wa_back_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "止まっちゃったね。もう1段だけ小さくしよう。",
          "choices": [
            {
              "label": "ファイルを開いて眺めるだけ",
              "nextNodeId": "wa_back_mini"
            },
            {
              "label": "3分だけ席を立って戻る",
              "nextNodeId": "wa_back_walk"
            },
            {
              "label": "やっぱり別の1個にする",
              "nextNodeId": "wa_task_pick"
            },
            {
              "label": "今日はもう限界",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = 作業復帰で限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "wa_back_mini",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "それだけで大丈夫。10秒だけ、ファイルを開いて眺めよう。",
          "actionTitle": "10秒だけ：ファイルを開いて眺める",
          "timerSeconds": 10,
          "successLabel": "✓ 開いた",
          "retryLabel": "まだ無理",
          "successNodeId": "wa_back_praise",
          "retryNodeId": "wa_back_walk"
        },
        {
          "id": "wa_back_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "3分だけ席を立て。一周して、水を一口、座ったらファイルを開く。",
          "actionTitle": "3分：一周 → 水 → 座ってファイルを開く",
          "timerSeconds": 180,
          "successLabel": "✓ 戻って開いた",
          "retryLabel": "まだ動けない",
          "successNodeId": "wa_back_praise",
          "retryNodeId": "wa_back_route"
        },
        {
          "id": "wa_back_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰未達：時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "sc_pack_up"
            }
          ],
          "fallbackNodeId": "wa_back_mini"
        },
        {
          "id": "wa_stay_gate_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "stay_gate_open",
          "text": "",
          "textVariants": [
            {
              "text": "泊まりかけてるな。決める前に一個だけ確認だ。"
            },
            {
              "text": "{{hour}}時に会社にいる。それ自体はもう仕方ない。問題はここからだ。"
            },
            {
              "text": "ダラダラ残って、気づいたら泊まってた。それが一番まずいパターンだぞ。",
              "tag": "strong"
            },
            {
              "text": "泊まるなら目的がいる。目的がないなら帰る。それだけだ。"
            }
          ],
          "nextNodeId": "wa_stay_gate"
        },
        {
          "id": "wa_stay_gate",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "それ、今夜中に出さないと本当にまずいやつか？",
          "choices": [
            {
              "label": "明日の朝イチ提出・相手が待ってる",
              "nextNodeId": "wa_sprint_entry",
              "effects": "stayMode = must, reason = 社泊_提出必須"
            },
            {
              "label": "明日の昼以降でも間に合う",
              "nextNodeId": "wa_stay_not_needed",
              "effects": "stayMode = optional, reason = 社泊_不要"
            },
            {
              "label": "正直、帰るのが面倒なだけ",
              "nextNodeId": "wa_stay_lazy",
              "effects": "stayMode = lazy, reason = 社泊_面倒"
            },
            {
              "label": "分からない・決められない",
              "nextNodeId": "wa_stay_over_entry",
              "effects": "stayMode = unknown, reason = 社泊検討"
            }
          ]
        },
        {
          "id": "wa_stay_not_needed",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "stay_not_needed",
          "text": "",
          "textVariants": [
            {
              "text": "昼で間に合うなら、今夜は帰って、明日の朝やるほうが早いよ。"
            },
            {
              "text": "急がなくていいものを夜にやると、だいたい伸びて朝になるよ。"
            },
            {
              "text": "明日の朝イチに回そう。最初の1手だけメモして帰ろう。"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_stay_lazy",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "stay_lazy",
          "text": "",
          "textVariants": [
            {
              "text": "帰るのが面倒で泊まるのが、一番もったいない泊まり方だ。",
              "tag": "strong"
            },
            {
              "text": "面倒なのは最初の5分だけだ。カバンを持って立て。"
            },
            {
              "text": "帰るのが面倒な日ほど、帰ったほうが明日が楽になる。"
            },
            {
              "text": "泊まった翌日、まともに動けたか？ 帰るぞ。"
            }
          ],
          "nextNodeId": "sc_pack_up"
        },
        {
          "id": "wa_sprint_entry",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "sprint_entry",
          "text": "",
          "textVariants": [
            {
              "text": "わかった。なら綺麗事は無しだ。さっさと終わらせて帰る。泊まるのはゴールじゃない。"
            },
            {
              "text": "出さなきゃいけないなら、出す。ただし最短でな。終わったら帰るぞ。"
            },
            {
              "text": "ここから先は根性じゃなくて段取りだ。区切って、詰めて、終わらせる。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "wa_sprint_cut",
          "effects": "sprintNo = 0, slipCount = 0, warnDone = 0"
        },
        {
          "id": "wa_sprint_cut",
          "type": "choice",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "今夜の「出せる最低ライン」はどこ？ 完璧じゃなくて、相手に渡せる線で決めよう。",
          "choices": [
            {
              "label": "形になって、PDFで送れるところまで",
              "nextNodeId": "wa_sprint_rules",
              "effects": "cutLine = PDFで送れる形"
            },
            {
              "label": "指摘された所だけ直して送る",
              "nextNodeId": "wa_sprint_rules",
              "effects": "cutLine = 指摘箇所の修正"
            },
            {
              "label": "一番重い1枚だけ仕上げる（残りは朝）",
              "nextNodeId": "wa_sprint_rules",
              "effects": "cutLine = 一番重い1枚"
            },
            {
              "label": "途中経過を送って、続きは明日にする",
              "nextNodeId": "wa_sprint_rules",
              "effects": "cutLine = 途中経過の送付"
            }
          ]
        },
        {
          "id": "wa_sprint_rules",
          "type": "action",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "スプリントのルールだ。① スマホは伏せて手の届かない所へ ② 横にならない ③ 食べるなら軽く ④ アプリ・Notion・AIは閉じる。全部やったら押せ。",
          "actionTitle": "1分：スマホを離す・関係ないタブを閉じる",
          "timerSeconds": 60,
          "successLabel": "✓ 全部やった",
          "retryLabel": "まだ（もう一度）",
          "successNodeId": "wa_sprint_est",
          "retryNodeId": "wa_sprint_rules"
        },
        {
          "id": "wa_sprint_est",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "『{{cutLine}}』まで、25分の区切りであと何本？ 甘く見ないでね。",
          "choices": [
            {
              "label": "2本（50分）",
              "nextNodeId": "wa_sprint_go",
              "effects": "sprintsLeft = 2"
            },
            {
              "label": "4本（1時間40分）",
              "nextNodeId": "wa_sprint_go",
              "effects": "sprintsLeft = 4"
            },
            {
              "label": "6本（2時間30分）",
              "nextNodeId": "wa_sprint_go",
              "effects": "sprintsLeft = 6"
            },
            {
              "label": "8本以上",
              "nextNodeId": "wa_sprint_toomuch",
              "effects": "sprintsLeft = 8"
            }
          ]
        },
        {
          "id": "wa_sprint_toomuch",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "8本以上なら3時間20分以上だ。今から始めたら{{hour}}時＋3時間で朝が見える。どうする？",
          "choices": [
            {
              "label": "ラインを削る",
              "nextNodeId": "wa_sprint_cut"
            },
            {
              "label": "それでもやる（3時で強制終了）",
              "nextNodeId": "wa_sprint_go"
            },
            {
              "label": "先に相手か上司に一報を入れる",
              "nextNodeId": "wa_sprint_notice"
            }
          ]
        },
        {
          "id": "wa_sprint_notice",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "一行でいい。『明朝◯時に途中までお送りし、残りは本日中に仕上げます』。先に伝えておけば、今夜の線を下げられるよ。",
          "actionTitle": "3分：相手か上司に一報（下書きでもOK）",
          "timerSeconds": 180,
          "successLabel": "✓ 送った・下書きした",
          "retryLabel": "あとで（先に作業）",
          "successNodeId": "wa_sprint_cut",
          "retryNodeId": "wa_sprint_go"
        },
        {
          "id": "wa_sprint_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "スプリント{{sprintNo}}本目。残り{{sprintsLeft}}本。『{{cutLine}}』だけ見ろ。25分、手を止めるな。",
          "actionTitle": "25分スプリント（{{sprintNo}}本目／残り{{sprintsLeft}}本）",
          "timerSeconds": 1500,
          "successLabel": "✓ 25分やり切った",
          "retryLabel": "止まった・ダラけた",
          "successNodeId": "wa_sprint_check",
          "retryNodeId": "wa_sprint_slip",
          "effects": "sprintNo += 1"
        },
        {
          "id": "wa_sprint_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{sprintNo}}本目おつかれ。進んだ？",
          "choices": [
            {
              "label": "予定どおり進んだ",
              "nextNodeId": "wa_sprint_route",
              "effects": "sprintsLeft -= 1"
            },
            {
              "label": "半分くらい",
              "nextNodeId": "wa_sprint_route",
              "effects": "slipCount += 1"
            },
            {
              "label": "終わった！ 出せる",
              "nextNodeId": "wa_sprint_done"
            }
          ]
        },
        {
          "id": "wa_sprint_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "スプリント判定（残り本数・3時上限・ダラけ回数・休憩）",
          "rules": [
            {
              "when": "sprintsLeft <= 0",
              "nextNodeId": "wa_sprint_done"
            },
            {
              "when": "lateHour >= 27",
              "nextNodeId": "wa_sprint_hardstop"
            },
            {
              "when": "slipCount >= 2 && warnDone != 1",
              "nextNodeId": "wa_sprint_warn"
            },
            {
              "when": "sprintNo == 3 || sprintNo == 6 || sprintNo == 9",
              "nextNodeId": "wa_sprint_break"
            }
          ],
          "fallbackNodeId": "wa_sprint_next"
        },
        {
          "id": "wa_sprint_next",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "sprint_next",
          "text": "",
          "textVariants": [
            {
              "text": "残り{{sprintsLeft}}本。次いくぞ。"
            },
            {
              "text": "いいペースだ。座ったまま次に入れ。"
            },
            {
              "text": "立ち上がるな。そのまま{{sprintNo}}本目の続きだ。"
            },
            {
              "text": "{{hour}}時{{minute}}分。残り{{sprintsLeft}}本なら、まだ帰れる時間に終わる。"
            }
          ],
          "nextNodeId": "wa_sprint_go"
        },
        {
          "id": "wa_sprint_break",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "3本おつかれさま。5分だけ休憩ね。立つ、水を飲む、トイレ。座ったまま目を閉じるのと、横になるのは無しだよ。",
          "actionTitle": "5分休憩：立つ・水・トイレ（横にならない）",
          "timerSeconds": 300,
          "successLabel": "✓ 戻った",
          "retryLabel": "眠くて戻れない",
          "successNodeId": "wa_sprint_go",
          "retryNodeId": "wa_sprint_sleepy"
        },
        {
          "id": "wa_sprint_slip",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "何に持ってかれた？ 正直に言え。",
          "choices": [
            {
              "label": "スマホ・動画",
              "nextNodeId": "wa_sprint_slip_phone",
              "effects": "slipCount += 1"
            },
            {
              "label": "眠い",
              "nextNodeId": "wa_sprint_sleepy",
              "effects": "slipCount += 1"
            },
            {
              "label": "食べたら眠くなった",
              "nextNodeId": "wa_sprint_slip_food",
              "effects": "slipCount += 1"
            },
            {
              "label": "アプリ・AI・整理に逃げた",
              "nextNodeId": "wa_sprint_slip_app",
              "effects": "slipCount += 1"
            },
            {
              "label": "難しくて手が止まった",
              "nextNodeId": "wa_sprint_stuck",
              "effects": "slipCount += 1"
            }
          ]
        },
        {
          "id": "wa_sprint_slip_phone",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "sprint_slip_phone",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは机の外だ。カバンの奥にしまえ。"
            },
            {
              "text": "今夜スマホを見た分だけ、帰る時間が遅れるぞ。",
              "tag": "strong"
            },
            {
              "text": "通知を切れ。見るのは送ったあとだ。"
            }
          ],
          "nextNodeId": "wa_sprint_route"
        },
        {
          "id": "wa_sprint_slip_food",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "sprint_slip_food",
          "text": "",
          "textVariants": [
            {
              "text": "食べて眠くなって、ゲームして寝落ち。いつもの流れの入口だぞ。"
            },
            {
              "text": "食後は一番落ちる。顔を洗って、立ったまま3分作業しろ。"
            },
            {
              "text": "次に食べるのは送ったあとだ。"
            }
          ],
          "nextNodeId": "wa_sprint_sleepy"
        },
        {
          "id": "wa_sprint_slip_app",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "sprint_slip_app",
          "text": "",
          "textVariants": [
            {
              "text": "今夜それをやってる場合か？ 泊まってまで逃げてたら本末転倒だ。",
              "tag": "strong"
            },
            {
              "text": "アイデアはメモ1行。タブは閉じろ。今夜は『{{cutLine}}』だけだ。"
            },
            {
              "text": "整理は朝でいい。今は描け。"
            }
          ],
          "nextNodeId": "wa_sprint_route"
        },
        {
          "id": "wa_sprint_stuck",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "sprint_stuck",
          "text": "",
          "textVariants": [
            {
              "text": "難しい所は飛ばそう。仮の線や「要確認」で埋めて、先に進む。最後に戻ればいいよ。"
            },
            {
              "text": "止まった所に印をつけて、次の簡単な所へ。全体が進むと、止まってた所も見えてくるよ。"
            },
            {
              "text": "完璧に描こうとしてない？ 今夜は『{{cutLine}}』が線だよ。"
            }
          ],
          "nextNodeId": "wa_sprint_route"
        },
        {
          "id": "wa_sprint_sleepy",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "眠いね。どっちで立て直す？",
          "choices": [
            {
              "label": "顔を洗って外の空気を3分",
              "nextNodeId": "wa_sprint_wake"
            },
            {
              "label": "15分だけ椅子で目を閉じる（アラーム）",
              "nextNodeId": "wa_sprint_doze"
            },
            {
              "label": "もう限界。出せる分を出して終わる",
              "nextNodeId": "wa_sprint_submit"
            }
          ]
        },
        {
          "id": "wa_sprint_wake",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "顔を洗って、外の空気を吸って、戻ってきて。3分だけ。",
          "actionTitle": "3分：顔を洗う → 外の空気 → 戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ眠い",
          "successNodeId": "wa_sprint_go",
          "retryNodeId": "wa_sprint_doze"
        },
        {
          "id": "wa_sprint_doze",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "椅子のまま15分。アラームを先にかけてね。横にはならないこと。起きたらすぐ水を飲もう。",
          "actionTitle": "15分：椅子で目を閉じる（アラーム必須）",
          "timerSeconds": 900,
          "successLabel": "✓ 起きた",
          "retryLabel": "起きられない・限界",
          "successNodeId": "wa_sprint_go",
          "retryNodeId": "wa_sprint_submit"
        },
        {
          "id": "wa_sprint_warn",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "sprint_warn",
          "text": "",
          "textVariants": [
            {
              "text": "ダラけが{{slipCount}}回目だ。このペースだと朝になる。",
              "tag": "strong"
            },
            {
              "text": "このまま粘っても、泊まって終わらないパターンだ。線を下げるか、今ある分で出すか決めろ。"
            }
          ],
          "nextNodeId": "wa_sprint_warn_choice",
          "effects": "warnDone = 1"
        },
        {
          "id": "wa_sprint_warn_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "どうする？",
          "choices": [
            {
              "label": "最低ラインを下げる",
              "nextNodeId": "wa_sprint_cut",
              "effects": "slipCount = 0"
            },
            {
              "label": "今の分で出して帰る",
              "nextNodeId": "wa_sprint_submit"
            },
            {
              "label": "もう1本だけ本気で集中する",
              "nextNodeId": "wa_sprint_go"
            }
          ]
        },
        {
          "id": "wa_sprint_hardstop",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "3時だ。ここが最終ラインだ。これ以上は判断を間違える。今ある分で出すぞ。",
          "choices": [
            {
              "label": "今ある分を送って帰る",
              "nextNodeId": "wa_sprint_submit"
            },
            {
              "label": "送って、始発まで椅子で仮眠",
              "nextNodeId": "wa_sprint_submit",
              "effects": "afterSubmit = nap"
            }
          ]
        },
        {
          "id": "wa_sprint_done",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "sprint_done",
          "text": "",
          "textVariants": [
            {
              "text": "終わったね。ちゃんと最短で走り切れたよ。"
            },
            {
              "text": "出せる形になった。あとは送って帰るだけ。"
            },
            {
              "text": "{{sprintNo}}本で終わったね。見積もりより早いか遅いか、明日メモしておこう。"
            }
          ],
          "nextNodeId": "wa_sprint_submit"
        },
        {
          "id": "wa_sprint_submit",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "送ろう。PDFにして、メールに添付して、送信済みに入ったか確認。そこまでで10分。",
          "actionTitle": "10分：PDF → 送信 → 送信済みを確認",
          "timerSeconds": 600,
          "successLabel": "✓ 送った",
          "retryLabel": "まだ直したい",
          "successNodeId": "wa_sprint_home_route",
          "retryNodeId": "wa_sprint_polish"
        },
        {
          "id": "wa_sprint_polish",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "sprint_polish",
          "text": "",
          "textVariants": [
            {
              "text": "「まだ直したい」は今夜は無しだ。出せるなら出せ。",
              "tag": "strong"
            },
            {
              "text": "直したい所は明日差し替えればいい。まず届けろ。"
            },
            {
              "text": "ここで粘ると、さっきまでの段取りが全部ムダになるぞ。"
            }
          ],
          "nextNodeId": "wa_sprint_submit"
        },
        {
          "id": "wa_sprint_home_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "送信後：仮眠指定の確認",
          "rules": [
            {
              "when": "afterSubmit == nap",
              "nextNodeId": "wa_sprint_nap_end"
            }
          ],
          "fallbackNodeId": "wa_sprint_home"
        },
        {
          "id": "wa_sprint_home",
          "type": "choice",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "送ったね。おつかれさま。帰ろう。",
          "choices": [
            {
              "label": "今すぐ帰る（撤収の段取りへ）",
              "nextNodeId": "sc_pack_up",
              "effects": "reason = スプリント完走で撤収"
            },
            {
              "label": "眠くて移動・運転が危ない",
              "nextNodeId": "wa_sprint_nap_end",
              "showIf": "lateHour >= 25"
            }
          ]
        },
        {
          "id": "wa_sprint_nap_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "仮眠するなら椅子で、アラームは始発か90分後に。起きたら横にならずにそのまま帰って、家で風呂と睡眠ね。出社は午後でいいから、朝のうちに上司へ一言だけ連絡しよう。",
          "actionTitle": "椅子で仮眠（アラーム）→ 帰宅 → 風呂 → 睡眠",
          "timerMinutes": 90,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "wa_entry",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "入口：前回のエンディング記憶チェック",
          "rules": [
            {
              "when": "lastEnding ~= 25分集中 && minsSinceLastRun >= 0 && minsSinceLastRun <= 90",
              "nextNodeId": "wa_cont_focus"
            },
            {
              "when": "lastEnding ~= 家を出る && minsSinceLastRun >= 0 && minsSinceLastRun <= 180 && hour >= 5 && hour < 15",
              "nextNodeId": "wa_cont_leave"
            },
            {
              "when": "lastEnding ~= 撤収完了 && hour >= 6 && hour < 12 && minsSinceLastRun >= 300",
              "nextNodeId": "wa_cont_after_packup"
            }
          ],
          "fallbackNodeId": "wa_loc"
        },
        {
          "id": "wa_cont_focus",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "おかえり。さっきの25分（{{lastEnding}}）、どうだった？",
          "choices": [
            {
              "label": "終わった。次の1個に行く",
              "nextNodeId": "wa_task_pick",
              "effects": "place = desk, placeLabel = 会社のデスク, load = tasks, loadLabel = やることが山積み"
            },
            {
              "label": "途中。もう1区切り続ける",
              "nextNodeId": "wa_back_time",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "止まってた",
              "nextNodeId": "wa_back_ng",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "場所が変わった（タバコ・外・家）",
              "nextNodeId": "wa_loc"
            }
          ]
        },
        {
          "id": "wa_cont_leave",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "さっき『{{lastEnding}}』って決めたよね。家、出られた？",
          "choices": [
            {
              "label": "会社に着いた",
              "nextNodeId": "wa_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "移動中",
              "nextNodeId": "wa_out_move",
              "effects": "place = outside, placeLabel = 外"
            },
            {
              "label": "まだ家にいる",
              "nextNodeId": "wa_home_before_late",
              "effects": "place = home, placeLabel = 家, homeState = before_work"
            }
          ]
        },
        {
          "id": "wa_cont_after_packup",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "cont_after_packup",
          "text": "",
          "textVariants": [
            {
              "text": "前回はちゃんと撤収して帰れたね。その流れ、今日も続けよう。"
            },
            {
              "text": "昨日は帰れた。今日も定時の線を先に引いておこう。"
            },
            {
              "text": "帰れた次の日は、朝の頭がよく動くよ。今のうちに重いのを1個。"
            }
          ],
          "nextNodeId": "wa_loc"
        },
        {
          "id": "wa_load_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "仕事状況の前：同日の再訪チェック",
          "rules": [
            {
              "when": "isWeekend == 1 && place == desk && weekendNoted != 1",
              "nextNodeId": "wa_load_weekend"
            },
            {
              "when": "todayCount >= 3 && repeatNoted != 1",
              "nextNodeId": "wa_load_repeat"
            }
          ],
          "fallbackNodeId": "wa_load_check"
        },
        {
          "id": "wa_load_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "load_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。毎回同じ所で止まってるなら、やる1個が大きすぎる。"
            },
            {
              "text": "開くたびに場所が変わってないか？ {{placeLabel}}にいる理由、言えるか？",
              "tag": "strong"
            },
            {
              "text": "回数は責めない。でも今回は、選んだら必ず30秒動かせ。"
            }
          ],
          "nextNodeId": "wa_load_check",
          "effects": "repeatNoted = 1"
        },
        {
          "id": "wa_back_pace",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰：タップのテンポ判定",
          "rules": [
            {
              "when": "rushCount >= 3",
              "nextNodeId": "wa_back_rush"
            },
            {
              "when": "hesitationCount >= 3",
              "nextNodeId": "wa_back_slow"
            }
          ],
          "fallbackNodeId": "wa_back_action"
        },
        {
          "id": "wa_back_rush",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_rush",
          "text": "",
          "textVariants": [
            {
              "text": "選ぶのがすごく速いね。読まずに押してない？ 一回だけ深呼吸してから始めよう。"
            },
            {
              "text": "焦ってるときほど、最初の30秒はゆっくりでいいよ。"
            }
          ],
          "nextNodeId": "wa_back_action"
        },
        {
          "id": "wa_back_slow",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_slow",
          "text": "",
          "textVariants": [
            {
              "text": "ここまで何回か迷ったね。迷うのは、やる1個がまだ大きいから。もっと小さく始めよう。"
            },
            {
              "text": "迷った分は取り返せる。今から30秒だけ、考えずに手を動かそう。"
            }
          ],
          "nextNodeId": "wa_back_action",
          "effects": "microStep = 画面を開いて最初の1か所だけ触る"
        },
        {
          "id": "wa_desk_mood",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "席で今、どんな感じ？",
          "choices": [
            {
              "label": "なんとなく気が進まない",
              "nextNodeId": "wa_mood_gate"
            },
            {
              "label": "眠くてぼーっとする",
              "nextNodeId": "wa_desk_food",
              "effects": "fatigue += 3"
            },
            {
              "label": "疲れが蓄積して集中できない",
              "nextNodeId": "wa_desk_tired",
              "effects": "fatigue += 3"
            },
            {
              "label": "電話・打ち合わせが終わったところ",
              "nextNodeId": "wa_desk_after_meeting"
            },
            {
              "label": "外部ストレスがメンタルを支配している",
              "nextNodeId": "wa_desk_stress",
              "effects": "load = problems, loadLabel = 外部ストレス, stress += 3"
            }
          ]
        },
        {
          "id": "wa_desk_food",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_food",
          "text": "",
          "textVariants": [
            {
              "text": "眠いまま座って粘ると、そのまま寝るぞ。一回立て。"
            },
            {
              "text": "立って3分作業しろ。立ったままでも画面は見られる。"
            },
            {
              "text": "ぼーっとしたまま、気づいたら夜になってる。その入口に立ってるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "wa_desk_food_act"
        },
        {
          "id": "wa_desk_food_act",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "顔を洗って、水を一杯。戻ったら立ったまま1分だけ画面を見ろ。",
          "actionTitle": "3分：顔を洗う → 水 → 立ったまま画面",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ眠い",
          "successNodeId": "wa_mood_gate",
          "retryNodeId": "wa_desk_food_nap"
        },
        {
          "id": "wa_desk_food_nap",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "眠気が強いね。昼間なら、短い仮眠のほうが早く戻れることもあるよ。",
          "choices": [
            {
              "label": "10分だけ座って目を閉じる（アラーム）",
              "nextNodeId": "wa_desk_food_nap_act",
              "showIf": "hour >= 11 && hour < 17"
            },
            {
              "label": "外の空気を吸って3分歩く",
              "nextNodeId": "wa_desk_walk"
            }
          ]
        },
        {
          "id": "wa_desk_food_nap_act",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "座ったまま10分。アラームを先にかけてね。起きたらすぐ水を飲んで、画面を開こう。",
          "actionTitle": "10分：座って目を閉じる（アラーム必須）",
          "timerSeconds": 600,
          "successLabel": "✓ 起きた",
          "retryLabel": "起きたけどまだぼーっとする",
          "successNodeId": "wa_mood_gate",
          "retryNodeId": "wa_desk_walk"
        },
        {
          "id": "wa_desk_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "外の空気を吸って、3分歩いて戻れ。スマホは置いていけ。",
          "actionTitle": "3分：外の空気 → 歩いて戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "wa_mood_gate",
          "retryNodeId": "wa_mood_gate"
        },
        {
          "id": "wa_desk_tired",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_tired",
          "text": "",
          "textVariants": [
            {
              "text": "集中できないのは、だらけてるからじゃないよ。疲れがたまってるんだね。"
            },
            {
              "text": "ためこんだ疲れは、気合いでは消えないよ。今日は使う力を減らして進もう。"
            },
            {
              "text": "ここまで休まず来たんだね。いつもの半分の力で進めるやり方にしよう。"
            }
          ],
          "nextNodeId": "wa_desk_tired_pick"
        },
        {
          "id": "wa_desk_tired_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今の体力だと、どれならできそう？",
          "choices": [
            {
              "label": "10分だけ席を離れて休む",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = focus, loadLabel = 疲れの蓄積"
            },
            {
              "label": "頭を使わない軽い作業だけやる",
              "nextNodeId": "wa_back_time",
              "effects": "loadLabel = 疲れの蓄積, microStep = 頭を使わない作業を1つだけ片付ける"
            },
            {
              "label": "今日は早めに切り上げて帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 疲れの蓄積",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "何日も疲れが抜けない",
              "nextNodeId": "office_break/bk_v_long",
              "effects": "loadLabel = 疲れの蓄積"
            }
          ]
        },
        {
          "id": "wa_desk_stress",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_stress",
          "text": "",
          "textVariants": [
            {
              "text": "外から来たストレスに、頭の中を占領されてるんだね。集中できなくて当たり前だよ。"
            },
            {
              "text": "それはあなたの中から出たものじゃないよ。外から来たものは、いったん外に置こう。"
            },
            {
              "text": "消そうとしなくていいよ。仕事をする間だけ、少し横にどいてもらおう。"
            }
          ],
          "nextNodeId": "wa_desk_stress_pick"
        },
        {
          "id": "wa_desk_stress_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうするのがいちばん楽になりそう？",
          "choices": [
            {
              "label": "まず吐き出したい",
              "nextNodeId": "office_break/bk_vent_write",
              "effects": "breakMode = vent"
            },
            {
              "label": "1行メモに書いて閉じて、作業に戻る",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = 気になることをメモに1行書いて閉じる"
            },
            {
              "label": "10分だけ席を離れたい",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = vent"
            },
            {
              "label": "もう限界に近い",
              "nextNodeId": "office_break/bk_v_limit"
            }
          ]
        },
        {
          "id": "wa_desk_after_meeting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_after_meeting",
          "text": "",
          "textVariants": [
            {
              "text": "打ち合わせのあとは、決まったことを忘れる前にメモ1行。それが最初の一手だよ。"
            },
            {
              "text": "電話で決まったことを、図面かメモに反映しよう。熱いうちに。"
            },
            {
              "text": "話したあとは頭が散らばってる。決まったこと1個だけ書き出そう。"
            }
          ],
          "nextNodeId": "wa_mood_gate",
          "effects": "microStep = 打ち合わせで決まったことをメモに1行"
        },
        {
          "id": "wa_task_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "その1個、今どの工程？ 工程で最初の一手が変わるよ。",
          "choices": [
            {
              "label": "資料整理・図枠の準備",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = 資料を開いて今日使う図面を1枚だけ選ぶ"
            },
            {
              "label": "ベース部分の作図",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = ベースの線を1本だけ引く"
            },
            {
              "label": "核心部分の作図",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・凡例",
              "nextNodeId": "wa_task_stage_text",
              "effects": "microStep = 文字を1か所だけ入れる"
            },
            {
              "label": "PDF・印刷・送付",
              "nextNodeId": "wa_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            },
            {
              "label": "図面じゃない（書類・メール・見積）",
              "nextNodeId": "wa_back_time",
              "effects": "microStep = そのファイルを開いて1行だけ書く"
            }
          ]
        },
        {
          "id": "wa_task_stage_text",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_stage_text",
          "text": "",
          "textVariants": [
            {
              "text": "文字入れは軽く見ないで。ここで時間が溶けやすいよ。区切りを短めにしよう。"
            },
            {
              "text": "文字入れは単純作業だから、逆に気が散りやすい。25分ずつ区切ろう。"
            }
          ],
          "nextNodeId": "wa_back_time"
        },
        {
          "id": "wa_home_must_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_must_open",
          "text": "",
          "textVariants": [
            {
              "text": "わかった。なら綺麗事は無しだ。寝る時刻を締切にして、それまでに終わらせる。"
            },
            {
              "text": "家でやるなら、机でやれ。ソファと布団は無しだ。"
            },
            {
              "text": "家で「ちょっとだけ」は朝までコースだ。終わる線と寝る時刻を先に決めろ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "wa_home_must_bed"
        },
        {
          "id": "wa_home_must_bed",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に閉じて寝る？ それが今夜の締切だよ。",
          "choices": [
            {
              "label": "寝る時刻を打ち込む",
              "nextNodeId": "wa_home_must_bed_type"
            },
            {
              "label": "寝る時刻はもう過ぎてる。出せる分だけ送って寝る",
              "nextNodeId": "wa_home_must_send",
              "effects": "nextCheckpoint = 今すぐ",
              "showIf": "hour >= 1 && hour < 5"
            }
          ]
        },
        {
          "id": "wa_home_must_rules",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家のスプリントのルールだ。机に座る、スマホは別の部屋、テレビと動画は消す、風呂は送ったあと。全部やったら押せ。",
          "actionTitle": "1分：机に座る・スマホを別の部屋へ",
          "timerSeconds": 60,
          "successLabel": "✓ 全部やった",
          "retryLabel": "まだ（もう一度）",
          "successNodeId": "wa_home_must_go",
          "retryNodeId": "wa_home_must_rules"
        },
        {
          "id": "wa_home_must_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}まで。25分ずつだ。まず最初の25分、出す分のファイルだけ見ろ。",
          "actionTitle": "25分スプリント（{{nextCheckpoint}}に閉じる）",
          "timerSeconds": 1500,
          "successLabel": "✓ 25分やった",
          "retryLabel": "止まった",
          "successNodeId": "wa_home_must_check",
          "retryNodeId": "wa_home_must_slip"
        },
        {
          "id": "wa_home_must_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "25分おつかれ。どう？",
          "choices": [
            {
              "label": "もう1本いく",
              "nextNodeId": "wa_home_must_go"
            },
            {
              "label": "終わった。送る",
              "nextNodeId": "wa_home_must_send"
            },
            {
              "label": "{{nextCheckpoint}}になった（時間切れ）",
              "nextNodeId": "wa_home_must_send"
            }
          ]
        },
        {
          "id": "wa_home_must_slip",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "text": "何に持ってかれた？",
          "choices": [
            {
              "label": "スマホ・動画",
              "nextNodeId": "wa_home_must_go",
              "effects": "slipCount += 1"
            },
            {
              "label": "眠い",
              "nextNodeId": "wa_home_must_send",
              "effects": "slipCount += 1"
            },
            {
              "label": "横になりたい",
              "nextNodeId": "wa_home_must_go",
              "effects": "slipCount += 1"
            }
          ]
        },
        {
          "id": "wa_home_must_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "出せる分を送ろう。足りない所は『残りは明日◯時に』と一行添えればいい。送ったら閉じて、風呂と睡眠ね。",
          "actionTitle": "10分：出せる分を送る → 閉じる",
          "timerSeconds": 600,
          "successLabel": "✓ 送った",
          "retryLabel": "送れない（明日朝に回す）",
          "successNodeId": "wa_home_routine",
          "retryNodeId": "wa_home_overdue_choice"
        },
        {
          "id": "wa_load_weekend",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "load_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日に会社に来たんだね。来たなら、やる分を決めて明るいうちに帰ろう。"
            },
            {
              "text": "休日出勤は、ダラダラすると一日が丸ごと消えるよ。終わる時刻を先に決めよう。"
            },
            {
              "text": "休みの日に来て夜までいるのは、平日の延長戦だよ。今日は短期決戦。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "wa_load_check",
          "effects": "weekendNoted = 1"
        },
        {
          "id": "wa_checkpoint_time_type",
          "type": "input",
          "characterId": "rei",
          "text": "何時までにする？",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "+30分,+1時間,22:00",
          "nextNodeId": "wa_micro_action",
          "confirmLabel": "この時刻まで",
          "inputLabel": "区切りの時刻"
        },
        {
          "id": "wa_over_promise_today",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "今日の",
          "presets": "+2時間,17:00,19:00,21:00",
          "nextNodeId": "wa_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "今日のの時刻"
        },
        {
          "id": "wa_over_promise_tmr",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "明日の",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "wa_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "明日のの時刻"
        },
        {
          "id": "wa_home_must_bed_type",
          "type": "input",
          "characterId": "rei",
          "text": "何時に閉じる？ 2時より後はナシね。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "0:00,1:00,2:00,+2時間",
          "nextNodeId": "wa_home_must_rules",
          "confirmLabel": "この時刻を締切にする",
          "inputLabel": "閉じて寝る時刻"
        },
        {
          "id": "wa_mood_gate",
          "type": "condition",
          "rules": [
            {
              "when": "meterDone == 1",
              "nextNodeId": "wa_load_route"
            }
          ],
          "fallbackNodeId": "wa_mood"
        },
        {
          "id": "wa_mood",
          "type": "input",
          "characterId": "mina",
          "text": "今のやる気、ざっくり何%？ 正直でいいよ。",
          "textVariants": [
            "今のやる気、ざっくり何%？ 正直でいいよ。",
            "{{placeLabel}}にいる今、やる気は何%くらい？ 盛らなくていいからね。"
          ],
          "sceneId": "meter_motivation",
          "inputMode": "slider",
          "varName": "motivation",
          "minValue": 0,
          "maxValue": 100,
          "step": 5,
          "unit": "%",
          "defaultValue": 30,
          "inputLabel": "やる気（0%＝ゼロ 〜 100%＝絶好調）",
          "confirmLabel": "これで進む",
          "nextNodeId": "wa_mood_route",
          "effects": "meterDone = 1"
        },
        {
          "id": "wa_mood_route",
          "type": "condition",
          "rules": [
            {
              "when": "motivation <= 10",
              "nextNodeId": "wa_mood_zero"
            },
            {
              "when": "motivation <= 35",
              "nextNodeId": "wa_mood_low"
            },
            {
              "when": "motivation >= 70",
              "nextNodeId": "wa_mood_high"
            }
          ],
          "fallbackNodeId": "wa_mood_mid"
        },
        {
          "id": "wa_mood_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
          "textVariants": [
            "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
            "{{motivation}}%でいい。やる気は後からついてくるもんだ。先に状況だ。"
          ],
          "sceneId": "meter_zero",
          "nextNodeId": "wa_load_route",
          "effects": "motivationBand = zero"
        },
        {
          "id": "wa_mood_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
          "textVariants": [
            "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
            "{{motivation}}%なら上出来。低いときは、やることを小さくすればいいだけだよ。"
          ],
          "sceneId": "meter_low",
          "nextNodeId": "wa_load_route",
          "effects": "motivationBand = low"
        },
        {
          "id": "wa_mood_mid",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
          "textVariants": [
            "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
            "{{motivation}}%。走り出せる数字だよ。止まってる理由だけ片付けよう。"
          ],
          "sceneId": "meter_mid",
          "nextNodeId": "wa_load_route",
          "effects": "motivationBand = mid"
        },
        {
          "id": "wa_mood_high",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
          "textVariants": [
            "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
            "{{motivation}}%あるのに止まってるなら、原因は気分じゃなくて段取りだね。見てみよう。"
          ],
          "sceneId": "meter_high",
          "nextNodeId": "wa_load_route",
          "effects": "motivationBand = high"
        },
        {
          "id": "wa_home_stress",
          "type": "input",
          "characterId": "mina",
          "text": "今日のしんどさ、何%くらい？",
          "textVariants": [
            "今日のしんどさ、何%くらい？",
            "帰ってきた今、しんどさは何%？ 数字にすると見えやすいよ。"
          ],
          "sceneId": "meter_stress",
          "inputMode": "slider",
          "varName": "stressPct",
          "minValue": 0,
          "maxValue": 100,
          "step": 10,
          "unit": "%",
          "defaultValue": 50,
          "inputLabel": "しんどさ（0%＝平気 〜 100%＝限界）",
          "confirmLabel": "これで進む",
          "nextNodeId": "wa_home_stress_route",
          "effects": "stressDone = 1"
        },
        {
          "id": "wa_home_stress_route",
          "type": "condition",
          "rules": [
            {
              "when": "stressPct >= 80",
              "nextNodeId": "wa_home_stress_high"
            },
            {
              "when": "stressPct <= 30",
              "nextNodeId": "wa_home_stress_low"
            }
          ],
          "fallbackNodeId": "wa_home_stress_mid"
        },
        {
          "id": "wa_home_stress_high",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
          "textVariants": [
            "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
            "{{stressPct}}%なら、今夜の仕事は『明日の自分に渡す』だけでいい。"
          ],
          "sceneId": "stress_high",
          "nextNodeId": "wa_home_afterwork_choice"
        },
        {
          "id": "wa_home_stress_mid",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
          "textVariants": [
            "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
            "{{stressPct}}%か。家にいる間は、減らす方向で過ごそう。"
          ],
          "sceneId": "stress_mid",
          "nextNodeId": "wa_home_afterwork_choice"
        },
        {
          "id": "wa_home_stress_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
          "textVariants": [
            "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
            "{{stressPct}}%。いい日だったんだね。このまま崩さずに寝よう。"
          ],
          "sceneId": "stress_low",
          "nextNodeId": "wa_home_afterwork_choice"
        }
      ]
    },
    {
      "id": "purpose_loss",
      "title": "目的喪失",
      "subtitle": "現場帰りの寄り道・帰社後にぼーっと止まるとき",
      "description": "時間帯・再訪・止まり方別に言葉と区切り時刻を決め、30秒アクションまたは夜の撤収（sc_pack_up）へつなぐシナリオ。",
      "icon": "🚶",
      "accentColor": "#537A67",
      "defaultBgmId": "bgm_calm",
      "startNodeId": "pl_entry",
      "nodes": [
        {
          "id": "pl_start",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "時間帯ルーター（目的喪失）",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "pl_open_late",
              "label": "深夜 23〜5時"
            },
            {
              "when": "hour >= 21",
              "nextNodeId": "pl_open_21",
              "label": "21〜23時"
            },
            {
              "when": "hour >= 18",
              "nextNodeId": "pl_open_evening",
              "label": "18〜21時"
            },
            {
              "when": "hour >= 17",
              "nextNodeId": "pl_open_before_close",
              "label": "定時前 17〜18時"
            },
            {
              "when": "hour >= 15",
              "nextNodeId": "pl_open_afternoon",
              "label": "15〜17時"
            },
            {
              "when": "hour >= 12",
              "nextNodeId": "pl_open_noon",
              "label": "昼明け 12〜15時"
            }
          ],
          "fallbackNodeId": "pl_open_morning"
        },
        {
          "id": "pl_open_morning",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_open_morning",
          "text": "",
          "textVariants": [
            {
              "text": "朝のぼーっとは、そのまま昼まで続くよ。"
            },
            {
              "text": "今日、何時までに何を終わらせる日だっけ？"
            },
            {
              "text": "目的がないまま始めた朝は、だいたい昼まで流される。",
              "tag": "strong"
            },
            {
              "text": "まず今日の1個目だけ決めよう。全部じゃなくていい。"
            }
          ],
          "nextNodeId": "pl_route_visit"
        },
        {
          "id": "pl_open_noon",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_open_noon",
          "text": "",
          "textVariants": [
            {
              "text": "昼明けは、13時前に午後の「何時までに何」を決める時間だよ。"
            },
            {
              "text": "お昼のあとのぼんやりは普通。でも、それを午後中続けない。"
            },
            {
              "text": "時間あるようでないよ。17時まであと{{hoursTo17}}時間。"
            },
            {
              "text": "午後の最初の1個、何にする？"
            }
          ],
          "nextNodeId": "pl_route_visit"
        },
        {
          "id": "pl_open_afternoon",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "pl_open_afternoon",
          "text": "",
          "textVariants": [
            {
              "text": "15時でやることが決まってないなら、今日はそこで止まるぞ。",
              "tag": "strong"
            },
            {
              "text": "次やること、決めてるよな？ 決めてないなら今決めろ。"
            },
            {
              "text": "ぼーっとしてる間に、17時は近づいてくる。"
            },
            {
              "text": "一番だれる時間だ。だから先に「次の1個」を決めておく。"
            }
          ],
          "nextNodeId": "pl_route_visit"
        },
        {
          "id": "pl_open_before_close",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "pl_open_before_close",
          "text": "",
          "textVariants": [
            {
              "text": "定時まであと少し。今日の締めの1個、何にする？"
            },
            {
              "text": "帰る前にやる1個を決めて、それで今日は閉じよう。"
            },
            {
              "text": "目的がない17時台は、ずるずる残業の入口だよ。"
            }
          ],
          "nextNodeId": "pl_route_visit"
        },
        {
          "id": "pl_open_evening",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "pl_open_evening",
          "text": "",
          "textVariants": [
            {
              "text": "残る理由を1個言えるか？ 言えないなら撤収だ。",
              "tag": "strong"
            },
            {
              "text": "18時過ぎて何するか決まってないなら、今日の仕事はもう終わってる。"
            },
            {
              "text": "やる分を1個決めて、それが終わったら帰る。"
            },
            {
              "text": "ダラダラしない。時計を見ろ。次の区切りは19時だ。"
            }
          ],
          "nextNodeId": "pl_route_visit"
        },
        {
          "id": "pl_open_21",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "pl_open_21",
          "text": "",
          "textVariants": [
            {
              "text": "ぼーっとしてる21時は、そのまま23時になるぞ。",
              "tag": "strong"
            },
            {
              "text": "21時は妥協の時間。やる分を削って、それだけやれ。"
            },
            {
              "text": "決まってないなら、もう帰る時間だ。"
            }
          ],
          "nextNodeId": "pl_route_visit"
        },
        {
          "id": "pl_open_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "pl_open_late",
          "text": "",
          "textVariants": [
            {
              "text": "この時間に目的がないなら、会社にいる理由もない。"
            },
            {
              "text": "23時過ぎだ。やるのは「どうしてもやる分」だけ。それがないなら出ろ。"
            },
            {
              "text": "何となく残ってる夜が、一番体力を削る。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_late_choice"
        },
        {
          "id": "pl_late_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "今からやる分、ある？",
          "choices": [
            {
              "label": "ある。1個だけやって出る",
              "nextNodeId": "pl_action",
              "effects": "reason = 深夜1個; nextCheckpoint = 今夜やる1個"
            },
            {
              "label": "ない。今日は出る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 深夜撤収"
            }
          ]
        },
        {
          "id": "pl_route_visit",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "再訪チェック（目的喪失）",
          "rules": [
            {
              "when": "minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "pl_relapse",
              "label": "45分以内に再起動"
            },
            {
              "when": "todayCount >= 3",
              "nextNodeId": "pl_repeat",
              "label": "今日3回目以上"
            },
            {
              "when": "todayCount == 1 && lastReason != ''",
              "nextNodeId": "pl_callback",
              "label": "前回の理由あり"
            }
          ],
          "fallbackNodeId": "pl_where"
        },
        {
          "id": "pl_relapse",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "pl_relapse",
          "text": "",
          "textVariants": [
            {
              "text": "さっき戻ったばかりだろ。またぼーっとしてるのか。",
              "tag": "strong"
            },
            {
              "text": "決めた1個、もう終わったか？ 終わってないならそれに戻れ。"
            },
            {
              "text": "戻ったのに目的がまた抜けてるなら、紙に書いて目の前に置け。"
            }
          ],
          "nextNodeId": "pl_where",
          "preferStrong": true
        },
        {
          "id": "pl_repeat",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "pl_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だよ。目的が何度も抜けるのは、今日の段取りが大きすぎるのかも。"
            },
            {
              "text": "何回も来てるね。次は1個じゃなくて、半分の大きさにしよう。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_where",
          "preferStrong": true
        },
        {
          "id": "pl_callback",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_callback",
          "text": "",
          "textVariants": [
            {
              "text": "前は「{{lastReason}}」で止まってたね。今日はそこから先に決めておこう。"
            }
          ],
          "nextNodeId": "pl_where"
        },
        {
          "id": "pl_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "…何してる？ 今、どの状態？",
          "choices": [
            {
              "label": "やることが多すぎて見失った",
              "nextNodeId": "pl_task_open",
              "effects": "load = tasks"
            },
            {
              "label": "締切を過ぎてるのがあって、考えたくない",
              "nextNodeId": "pl_over_open",
              "effects": "load = overdue"
            },
            {
              "label": "問題が山積みで、何から手をつけるか分からない",
              "nextNodeId": "pl_prob_open",
              "effects": "load = problems"
            },
            {
              "label": "寄り道して戻ってきたところ",
              "nextNodeId": "pl_can_coffee",
              "effects": "reason = 寄り道"
            },
            {
              "label": "戻ったけどぼーっとしてる",
              "nextNodeId": "pl_back_office",
              "effects": "reason = ぼーっと; fatigue += 3; nextCheckpoint = 30分後"
            },
            {
              "label": "一段落して、次が決まってない",
              "nextNodeId": "pl_after_done",
              "effects": "reason = 次未定"
            },
            {
              "label": "何からやるか分からない",
              "nextNodeId": "pl_no_order",
              "effects": "reason = 順番不明; ambiguity += 3"
            },
            {
              "label": "何のためにやってるか分からない",
              "nextNodeId": "pl_why",
              "effects": "reason = 目的不明; stress += 3"
            },
            {
              "label": "打ち合わせ・電話のあと",
              "nextNodeId": "pl_after_meeting",
              "effects": "reason = 会議後"
            }
          ]
        },
        {
          "id": "pl_can_coffee",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "pl_can_coffee",
          "text": "",
          "textVariants": [
            {
              "text": "現場帰りの「ちょっとだけコーヒー／ご飯」は1時間コースだぞ。買うなら缶コーヒーだけにしてそのまま戻れ。"
            },
            {
              "text": "座って休んだら終わりだ。缶コーヒー1本だけ買って、そのまま事務所まで歩け。"
            },
            {
              "text": "中途半端に食べて帰ると寝落ちコースだぞ。今は缶コーヒーだけで切る。"
            },
            {
              "text": "外から戻ったら、まず目標を決めろ。座るのはそのあとだ。"
            },
            {
              "text": "コーヒーは飲みながらでいい。手はファイルを開け。"
            }
          ],
          "nextNodeId": "pl_route_state"
        },
        {
          "id": "pl_back_office",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_back_office",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。目標を決めないまま座ると、そのまま数時間ぼーっと溶けるよ。"
            },
            {
              "text": "戻ってすぐスマホは無しね。まず「何時までやるか」だけ決めよう。"
            },
            {
              "text": "頭がちょっとリセットされた今が一番入りやすいよ。画面に作業を出そう。"
            },
            {
              "text": "戻ってきた最初の1分で決めないと、そのまま30分流れるよ。"
            },
            {
              "text": "座っただけで仕事した気にならない。"
            }
          ],
          "nextNodeId": "pl_route_state"
        },
        {
          "id": "pl_after_done",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_after_done",
          "text": "",
          "textVariants": [
            {
              "text": "一段落したのはいいこと。でも次を決めないと、そこで止まるよ。"
            },
            {
              "text": "あれー？ 次やること、決めてるよね？"
            },
            {
              "text": "終わった勢いのまま、次の1個のファイルだけ開いとこう。"
            },
            {
              "text": "一段落のあとが一番ダラダラしやすいんだよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_route_state"
        },
        {
          "id": "pl_no_order",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_no_order",
          "text": "",
          "textVariants": [
            {
              "text": "全部見えてると、どれから手をつけるか迷うよね。"
            },
            {
              "text": "順番は「締切が近い順」。迷ったらそれだけで決めていい。"
            },
            {
              "text": "やること多いなら、まず紙に書き出して。頭の中だけで並べない。"
            }
          ],
          "nextNodeId": "pl_route_state"
        },
        {
          "id": "pl_why",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "pl_why",
          "text": "",
          "textVariants": [
            {
              "text": "分からなくなってもいいよ。今日の目的は「定時に帰ること」にしよう。"
            },
            {
              "text": "大きな意味は、今は考えなくていい。目の前の1個が終わったら、それで十分。"
            },
            {
              "text": "何のためか分からない日は、手を動かすと少しずつ戻ってくるよ。"
            }
          ],
          "nextNodeId": "pl_route_state"
        },
        {
          "id": "pl_after_meeting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_after_meeting",
          "text": "",
          "textVariants": [
            {
              "text": "打ち合わせで決まったこと、忘れないうちに1行メモしよう。"
            },
            {
              "text": "電話のあとは「何をいつまでに」を書いてから次に行く。"
            },
            {
              "text": "話が終わった直後が、一番やることがはっきりしてる時だよ。"
            },
            {
              "text": "書かないで席に戻ると、10分後には半分忘れてる。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_route_state"
        },
        {
          "id": "pl_route_state",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "状態変数振り分け（目的喪失）",
          "rules": [
            {
              "when": "fatigue >= 3",
              "nextNodeId": "pl_retry",
              "label": "疲労 → 10秒寄り切り替え"
            },
            {
              "when": "ambiguity >= 3",
              "nextNodeId": "pl_decide_first",
              "label": "曖昧 → 先に決める"
            },
            {
              "when": "stress >= 3",
              "nextNodeId": "pl_pick_time",
              "label": "ストレス → 区切り時刻へ"
            }
          ],
          "fallbackNodeId": "pl_pick_time"
        },
        {
          "id": "pl_decide_first",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "先に、何を決める？",
          "choices": [
            {
              "label": "締切が一番近いもの",
              "nextNodeId": "pl_pick_time",
              "effects": "microStep = 締切が一番近いファイルを開く"
            },
            {
              "label": "すぐ終わるもの",
              "nextNodeId": "pl_pick_time",
              "effects": "microStep = 5分で終わる作業のファイルを開く"
            },
            {
              "label": "紙に書き出す",
              "nextNodeId": "pl_pick_time",
              "effects": "microStep = 紙にやることを書き出す"
            }
          ]
        },
        {
          "id": "pl_pick_time",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？ 作業名は入れなくていいから、時刻だけ決めよう。",
          "choices": [
            {
              "label": "30分後まで",
              "nextNodeId": "pl_action",
              "effects": "nextCheckpoint = 30分後"
            },
            {
              "label": "1時間後まで",
              "nextNodeId": "pl_action",
              "effects": "nextCheckpoint = 1時間後"
            },
            {
              "label": "17時まで",
              "nextNodeId": "pl_action",
              "showIf": "hour < 17",
              "effects": "nextCheckpoint = 17時"
            },
            {
              "label": "19時まで",
              "nextNodeId": "pl_action",
              "showIf": "hour >= 17 && hour < 19",
              "effects": "nextCheckpoint = 19時"
            },
            {
              "label": "21時まで",
              "nextNodeId": "pl_action",
              "showIf": "hour >= 19 && hour < 21",
              "effects": "nextCheckpoint = 21時"
            },
            {
              "label": "もう会社を出る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "pl_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで、まず30秒。『{{microStep}}』",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ 開いた",
          "retryLabel": "まだぼーっとしてる",
          "successNodeId": "pl_praise",
          "retryNodeId": "pl_route_retry"
        },
        {
          "id": "pl_route_retry",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "30秒未達後の時間帯判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "pl_night_exit",
              "label": "21時以降・深夜 → 撤収判断"
            }
          ],
          "fallbackNodeId": "pl_retry"
        },
        {
          "id": "pl_night_exit",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "この時間に動けないなら、今日はもう出よう。",
          "choices": [
            {
              "label": "もう1回だけやる",
              "nextNodeId": "pl_action"
            },
            {
              "label": "出る",
              "nextNodeId": "work_avoidance/sc_pack_up"
            }
          ]
        },
        {
          "id": "pl_retry",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "pl_retry",
          "text": "",
          "textVariants": [
            {
              "text": "一回目を閉じて、10秒だけ深呼吸。それからマウスに手を置こう。"
            },
            {
              "text": "立って、窓の外を見て、戻ったらすぐファイルを開こう。"
            },
            {
              "text": "水をひと口飲んで、もう一回だけ。"
            }
          ],
          "nextNodeId": "pl_action"
        },
        {
          "id": "pl_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "pl_praise",
          "text": "",
          "textVariants": [
            {
              "text": "出れるじゃん。そのまま{{nextCheckpoint}}まで行こう。"
            },
            {
              "text": "ほら、0→1は越えた。いい切り替えだよ。"
            },
            {
              "text": "30秒でも動いたなら、今日はゼロじゃない。"
            },
            {
              "text": "決めて動けたなら、今日はもう流されてないよ。"
            },
            {
              "text": "次の区切りまで、そのまま行こう。"
            }
          ],
          "nextNodeId": "pl_end"
        },
        {
          "id": "pl_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、5分だけこのまま進めよう。終わったらまた区切ればいいよ。",
          "actionTitle": "5分だけ本業を進める（区切り：{{nextCheckpoint}}）",
          "timerMinutes": 5
        },
        {
          "id": "pl_loc",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず、今どこにいる？ 場所によって話が変わるから。",
          "choices": [
            {
              "label": "家にいる",
              "nextNodeId": "pl_home_when",
              "effects": "place = home, placeLabel = 家"
            },
            {
              "label": "会社のデスク",
              "nextNodeId": "pl_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "タバコ休憩中",
              "nextNodeId": "pl_smoke_open",
              "effects": "place = smoke, placeLabel = 喫煙所"
            },
            {
              "label": "外にいる（現場・移動・店・車）",
              "nextNodeId": "pl_out_where",
              "effects": "place = outside, placeLabel = 外"
            }
          ]
        },
        {
          "id": "pl_home_when",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "家なんだね。今はどのタイミング？",
          "choices": [
            {
              "label": "出社前（これから会社に行く）",
              "nextNodeId": "pl_home_before_route",
              "effects": "homeState = before_work",
              "showIf": "hour >= 4 && hour < 16"
            },
            {
              "label": "社泊明けで帰ってきた",
              "nextNodeId": "pl_home_afterstay_route",
              "effects": "homeState = after_stay",
              "showIf": "hour >= 5 && hour < 18"
            },
            {
              "label": "仕事が終わって帰ってきた",
              "nextNodeId": "pl_home_afterwork_route",
              "effects": "homeState = after_work",
              "showIf": "hour >= 15 || hour < 5"
            },
            {
              "label": "休みの日",
              "nextNodeId": "pl_home_holiday",
              "effects": "homeState = holiday"
            }
          ]
        },
        {
          "id": "pl_home_before_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "出社前：時間帯判定",
          "rules": [
            {
              "when": "hour >= 11",
              "nextNodeId": "pl_home_before_late"
            }
          ],
          "fallbackNodeId": "pl_home_before"
        },
        {
          "id": "pl_home_before",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before",
          "text": "",
          "textVariants": [
            {
              "text": "家を出るまでが一番重い。出ちゃえば、あとは体が会社に向かってくれるよ。"
            },
            {
              "text": "考えるのは電車の中でいい。今は着替えるだけ。"
            },
            {
              "text": "今{{hour}}時{{minute}}分。何時に家を出るか、先に決めよう。"
            },
            {
              "text": "布団とスマホの近くにいる間は、出発はどんどん遅れていくよ。"
            },
            {
              "text": "{{timeLabel}}の家は、出るのが一番重い場所。だから順番だけ決めよう。"
            }
          ],
          "nextNodeId": "pl_home_before_why"
        },
        {
          "id": "pl_home_before_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_before_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。ここで出るか出ないかで、今日一日が決まるぞ。",
              "tag": "strong"
            },
            {
              "text": "遅れて行くのは気まずい。でも行かないと、明日はもっと重くなる。今出ろ。"
            },
            {
              "text": "昼までに着けば、午後はまるごと使える。まだ取り返せる時間だ。"
            }
          ],
          "nextNodeId": "pl_home_before_why"
        },
        {
          "id": "pl_home_before_why",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "出られない理由、いちばん近いのはどれ？",
          "choices": [
            {
              "label": "体が重い・眠い",
              "nextNodeId": "pl_home_before_body",
              "effects": "reason = 出社前_眠気"
            },
            {
              "label": "仕事のことを考えると気が重い",
              "nextNodeId": "pl_home_before_heavy",
              "effects": "reason = 出社前_気が重い"
            },
            {
              "label": "スマホ・動画・ゲームから離れられない",
              "nextNodeId": "pl_home_before_phone",
              "effects": "reason = 出社前_スマホ"
            },
            {
              "label": "準備がまだ（着替え・風呂・ご飯）",
              "nextNodeId": "pl_home_before_prep",
              "effects": "reason = 出社前_準備"
            },
            {
              "label": "本当に体調が悪い",
              "nextNodeId": "pl_home_sick"
            }
          ]
        },
        {
          "id": "pl_home_before_body",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_body",
          "text": "",
          "textVariants": [
            {
              "text": "眠いのは会社に着いても同じ。だったら、着いてから眠いほうがいいよ。"
            },
            {
              "text": "顔を洗って、水を一杯。それだけで体は起きる側に傾くよ。"
            },
            {
              "text": "まず何か口に入れよう。空っぽのままだと頭が動かないから。"
            }
          ],
          "nextNodeId": "pl_home_leave_time"
        },
        {
          "id": "pl_home_before_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "重いのは会社じゃなくて、残ってる仕事のほうだよね。それは着いてから一個ずつ見よう。"
            },
            {
              "text": "全部を家で考えなくていい。会社でやるのは、最初の一個だけ。"
            },
            {
              "text": "家で決めようとすると、いつまでも出られない。行ってから決めよう。"
            }
          ],
          "nextNodeId": "pl_home_leave_time"
        },
        {
          "id": "pl_home_before_phone",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_phone",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器から抜いて、カバンに入れろ。見るのは電車の中だ。"
            },
            {
              "text": "画面を伏せろ。続きは今日の夜だ。"
            },
            {
              "text": "その動画、会社に着いてからでも見られる。…見ないけどな。"
            }
          ],
          "nextNodeId": "pl_home_leave_time"
        },
        {
          "id": "pl_home_before_prep",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_prep",
          "text": "",
          "textVariants": [
            {
              "text": "完璧に準備しなくていい。着替えて、カバン持って、出る。それだけ。"
            },
            {
              "text": "ご飯は途中で買えばいい。家で座ると出られなくなるよ。"
            },
            {
              "text": "シャワーは5分。湯船は夜にしよう。"
            }
          ],
          "nextNodeId": "pl_home_leave_time"
        },
        {
          "id": "pl_home_sick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "本当に体調が悪いなら、休むのも仕事のうち。ただ、黙って休むのは無しね。どうする？",
          "choices": [
            {
              "label": "会社に連絡して休む",
              "nextNodeId": "pl_home_sick_end",
              "effects": "reason = 体調不良"
            },
            {
              "label": "少し休んで、午後から行く",
              "nextNodeId": "pl_home_sick_pm",
              "effects": "reason = 午後出社"
            },
            {
              "label": "やっぱり行ける",
              "nextNodeId": "pl_home_leave_time"
            }
          ]
        },
        {
          "id": "pl_home_sick_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "連絡だけ先に入れよう。『体調不良のため本日お休みします』、一行でいいよ。送ったら、横になって大丈夫。",
          "actionTitle": "会社に休みの連絡を入れる → 休む",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "pl_home_sick_pm",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出るか、今決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "12:00,13:00,14:00,+1時間",
          "nextNodeId": "pl_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "pl_home_leave_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "何時に家を出る？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+15分,+30分,+1時間",
          "nextNodeId": "pl_home_leave_action",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "pl_home_leave_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず1分。『着替える』か『カバンを玄関に置く』、どっちか一個だけやれ。",
          "actionTitle": "1分だけ：着替える／カバンを玄関に置く",
          "timerSeconds": 60,
          "successLabel": "✓ できた",
          "retryLabel": "まだ動けない",
          "successNodeId": "pl_home_leave_end",
          "retryNodeId": "pl_home_leave_ng"
        },
        {
          "id": "pl_home_leave_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "動けなかったね。もっと小さくしよう。どれならできそう？",
          "choices": [
            {
              "label": "立って洗面所まで行くだけ",
              "nextNodeId": "pl_home_leave_tiny"
            },
            {
              "label": "やっぱり今日は休む（連絡する）",
              "nextNodeId": "pl_home_sick_end",
              "effects": "reason = 体調不良"
            }
          ]
        },
        {
          "id": "pl_home_leave_tiny",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "それだけで大丈夫。30秒で洗面所まで。顔に水をかけたら戻ってきて。",
          "actionTitle": "30秒：立って洗面所で顔を洗う",
          "timerSeconds": 30,
          "successLabel": "✓ 洗った",
          "retryLabel": "まだ無理",
          "successNodeId": "pl_home_leave_action",
          "retryNodeId": "pl_home_leave_ng"
        },
        {
          "id": "pl_home_leave_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、{{leaveTime}}に家を出よう。会社に着いたら、最初の一個はそこで決めればいい。今は玄関まで。",
          "actionTitle": "{{leaveTime}}に家を出る（着いたら最初の1個）",
          "timerMinutes": 15,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "pl_home_afterstay_route",
          "type": "condition",
          "characterId": "mina",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "社泊明け：時間帯判定",
          "rules": [
            {
              "when": "hour >= 13",
              "nextNodeId": "pl_home_afterstay_late"
            }
          ],
          "fallbackNodeId": "pl_home_afterstay"
        },
        {
          "id": "pl_home_afterstay",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterstay",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。泊まったことを責める時間じゃないよ。大事なのは、ここから今日を崩さないこと。"
            },
            {
              "text": "泊まった翌日は、戻りが昼過ぎになって一日が崩れやすい。今それを止めよう。"
            },
            {
              "text": "まず風呂。横になるのはそのあと。順番だけ守ろう。"
            },
            {
              "text": "疲れてるのは当たり前。だからこそ、寝る時間と戻る時間を先に決めよう。"
            }
          ],
          "nextNodeId": "pl_home_afterstay_choice"
        },
        {
          "id": "pl_home_afterstay_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。泊まった翌日の「ちょっと休憩」が、また夕方まで伸びてるぞ。",
              "tag": "strong"
            },
            {
              "text": "昼過ぎまで家にいると、今日も仕事が夜に回る。いつもと同じ流れだ。"
            },
            {
              "text": "今から戻れば、まだ夕方までは使える。ここが分かれ道だ。"
            }
          ],
          "nextNodeId": "pl_home_afterstay_choice"
        },
        {
          "id": "pl_home_afterstay_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "仮眠してから会社に戻る",
              "nextNodeId": "pl_home_nap_len",
              "effects": "reason = 社泊明け仮眠",
              "showIf": "hour < 15"
            },
            {
              "label": "風呂に入って、そのまま会社に戻る",
              "nextNodeId": "pl_home_return_time",
              "effects": "reason = 社泊明け即戻り"
            },
            {
              "label": "今日は家で休む（半休・休み）",
              "nextNodeId": "pl_home_rest_day",
              "effects": "reason = 社泊明け休み"
            },
            {
              "label": "ダラダラしてて決められない",
              "nextNodeId": "pl_home_afterstay_drift"
            }
          ]
        },
        {
          "id": "pl_home_nap_len",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "仮眠は上限を決めてからね。何時間にする？",
          "choices": [
            {
              "label": "1時間",
              "nextNodeId": "pl_home_return_time",
              "effects": "napLen = 1時間"
            },
            {
              "label": "2時間",
              "nextNodeId": "pl_home_return_time",
              "effects": "napLen = 2時間"
            },
            {
              "label": "3時間（これが上限）",
              "nextNodeId": "pl_home_return_time",
              "effects": "napLen = 3時間"
            }
          ]
        },
        {
          "id": "pl_home_return_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出て、会社に戻る？",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+30分,11:00,12:00,13:00,14:00,15:00,16:00",
          "nextNodeId": "pl_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "pl_home_alarm",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "アラームを2回かけろ。{{leaveTime}}の30分前と、{{leaveTime}}ちょうど。かけたら風呂だ。",
          "actionTitle": "アラームを2回セット → 風呂",
          "timerSeconds": 60,
          "successLabel": "✓ かけた",
          "retryLabel": "まだかけてない",
          "successNodeId": "pl_home_afterstay_end",
          "retryNodeId": "pl_home_afterstay_drift"
        },
        {
          "id": "pl_home_afterstay_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{leaveTime}}に家を出る。会社に着いたら、まず最初の一個だけ決めよう。泊まった翌日を、ちゃんと立て直せてるよ。",
          "actionTitle": "風呂 → {{leaveTime}}に家を出る",
          "timerMinutes": 20,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "pl_home_rest_day",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "休むなら、ちゃんと休もう。会社には休むって伝えてある？",
          "choices": [
            {
              "label": "もう伝えてある",
              "nextNodeId": "pl_home_rest_end"
            },
            {
              "label": "まだ伝えてない",
              "nextNodeId": "pl_home_rest_contact"
            }
          ]
        },
        {
          "id": "pl_home_rest_contact",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "『昨日遅くまで作業したため、本日は休み（午後休）をいただきます』。一行でいいから送ろう。",
          "actionTitle": "2分：会社に休みの連絡を送る",
          "timerSeconds": 120,
          "successLabel": "✓ 送った",
          "retryLabel": "やっぱり会社に行く",
          "successNodeId": "pl_home_rest_end",
          "retryNodeId": "pl_home_return_time"
        },
        {
          "id": "pl_home_rest_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は休みの日。仕事のファイルは開かないでね。風呂、ご飯、それから寝よう。明日の最初の一個だけメモしておくと安心だよ。",
          "actionTitle": "風呂 → ご飯 → 早めに寝る（明日の1個だけメモ）",
          "timerMinutes": 10,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "pl_home_afterstay_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_drift",
          "text": "",
          "textVariants": [
            {
              "text": "決めないまま横になったら、起きたら夕方だ。知ってるだろ。",
              "tag": "strong"
            },
            {
              "text": "ダラダラするなら、せめて時刻だけ決めろ。戻るか休むか、それだけだ。"
            },
            {
              "text": "スマホを置いて、時刻を一個決めろ。それで今日は崩れない。"
            }
          ],
          "nextNodeId": "pl_home_return_time"
        },
        {
          "id": "pl_home_afterwork_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "帰宅後：時間帯判定",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "pl_home_night_late"
            }
          ],
          "fallbackNodeId": "pl_home_afterwork"
        },
        {
          "id": "pl_home_afterwork",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterwork",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。ちゃんと家に帰ってこれたね。それだけで今日は合格だよ。"
            },
            {
              "text": "帰ってきたなら、今日の仕事はもう閉店。ここからは家の時間。"
            },
            {
              "text": "家は休む場所。ここで仕事の続きを始めたら、会社に泊まるのと変わらないよ。"
            },
            {
              "text": "{{hour}}時に家にいる。それで今日は十分だよ。"
            }
          ],
          "nextNodeId": "pl_home_stress"
        },
        {
          "id": "pl_home_night_late",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_night_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だね。今からやることは、寝ることだけだよ。"
            },
            {
              "text": "この時間に考えることは、全部明日の朝のほうがうまくいくよ。"
            },
            {
              "text": "帰ってこれてえらい。あとは寝るだけ。"
            }
          ],
          "nextNodeId": "pl_home_afterwork_choice"
        },
        {
          "id": "pl_home_afterwork_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家で今、何してる？",
          "choices": [
            {
              "label": "仕事の続きをやろうとしてる",
              "nextNodeId": "pl_home_work_trap",
              "effects": "reason = 家で仕事"
            },
            {
              "label": "スマホ・動画・アプリでダラダラしてる",
              "nextNodeId": "pl_home_drift",
              "effects": "reason = 家でダラダラ"
            },
            {
              "label": "締切を過ぎてる仕事が気になって落ち着かない",
              "nextNodeId": "pl_home_overdue",
              "effects": "reason = 家で締切不安"
            },
            {
              "label": "どうしても今夜中に出さないといけない",
              "nextNodeId": "pl_home_must_open",
              "effects": "reason = 家で提出必須, load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "明日のことが不安で眠れない",
              "nextNodeId": "pl_home_anxious",
              "effects": "reason = 家で不安"
            },
            {
              "label": "帰ってきてそのまま座り込んでる",
              "nextNodeId": "pl_home_routine",
              "effects": "reason = 帰宅後停止"
            }
          ]
        },
        {
          "id": "pl_home_work_trap",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_work_trap",
          "text": "",
          "textVariants": [
            {
              "text": "家で仕事を始めたら、終わる時間がなくなる。会社に泊まるのと同じだぞ。",
              "tag": "strong"
            },
            {
              "text": "続きは明日の朝イチ。今やるのは、何から始めるかのメモ1行だけだ。"
            },
            {
              "text": "家でやって終わった日、あったか？ ダラダラ伸びて寝落ちしただけだろ。"
            }
          ],
          "nextNodeId": "pl_home_memo"
        },
        {
          "id": "pl_home_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_drift",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器へ。どうせ充電は必要だろ。"
            },
            {
              "text": "動画は「風呂のあと15分」って決めろ。先に風呂だ。"
            },
            {
              "text": "座ったままスマホを見ると、気づいたら2時間だ。先に風呂。"
            }
          ],
          "nextNodeId": "pl_home_routine"
        },
        {
          "id": "pl_home_overdue",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_overdue",
          "text": "",
          "textVariants": [
            {
              "text": "締切が気になるのは、ちゃんと気にしてる証拠。でも家でやっても進まないよ。"
            },
            {
              "text": "今できるのは、明日の何時に何を出すか決めることだけ。それで今夜は閉じよう。"
            },
            {
              "text": "夜に焦って開くと、そのまま朝になる。決めるのは時刻だけにしよう。"
            }
          ],
          "nextNodeId": "pl_home_overdue_choice"
        },
        {
          "id": "pl_home_overdue_choice",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日、何時までに出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "pl_home_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "pl_home_anxious",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_anxious",
          "text": "",
          "textVariants": [
            {
              "text": "不安は、紙に出すと半分になるよ。頭の中に置いたまま寝ないでね。"
            },
            {
              "text": "明日の最初の一個だけ決まれば、あとは明日の自分が動けるよ。"
            },
            {
              "text": "夜の不安は、実際より大きく見えるもの。朝になったら同じ量でも軽く見えるよ。"
            }
          ],
          "nextNodeId": "pl_home_memo"
        },
        {
          "id": "pl_home_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日の最初の1手だけ、メモに1行書こう。書いたら今日の仕事はおしまい。",
          "actionTitle": "2分：明日の最初の1手を1行メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "pl_home_routine",
          "retryNodeId": "pl_home_routine"
        },
        {
          "id": "pl_home_routine",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_routine",
          "text": "",
          "textVariants": [
            {
              "text": "帰ったら順番だ。帰宅記録、米、充電、風呂。座る前にな。"
            },
            {
              "text": "横になるのは風呂のあとだ。今じゃない。"
            },
            {
              "text": "まず米。それから風呂。考えるのはそのあとでいい。"
            }
          ],
          "nextNodeId": "pl_home_routine_end"
        },
        {
          "id": "pl_home_routine_end",
          "type": "ending",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "順番にいくぞ：① 帰宅記録・施錠 → ② 米 → ③ Apple Watch と iPhone 充電 → ④ 風呂。横になるのは風呂のあとだ。",
          "actionTitle": "帰宅ルーティン：記録 → 米 → 充電 → 風呂",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "pl_home_holiday",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_holiday",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日だね。今日は休むのが仕事の日だよ。"
            },
            {
              "text": "休みの日に仕事が浮かぶなら、メモに逃がして閉じよう。"
            },
            {
              "text": "休みをちゃんと休めたら、次の平日が軽くなるよ。"
            }
          ],
          "nextNodeId": "pl_home_holiday_choice"
        },
        {
          "id": "pl_home_holiday_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうなってる？",
          "choices": [
            {
              "label": "仕事が気になって休めない",
              "nextNodeId": "pl_home_holiday_memo",
              "effects": "reason = 休日に仕事が気になる"
            },
            {
              "label": "締切を過ぎてて、今日やるしかない",
              "nextNodeId": "pl_home_must_open",
              "effects": "reason = 休日に締切超過; load = overdue"
            },
            {
              "label": "ダラダラしてる・アプリをいじってる",
              "nextNodeId": "pl_home_holiday_bed",
              "effects": "reason = 休日ダラダラ"
            }
          ]
        },
        {
          "id": "pl_home_holiday_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "気になってることを全部メモに書き出そう。2分だけ。書いたら平日の自分に任せる。",
          "actionTitle": "2分：気になってることを全部メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "pl_home_holiday_bed",
          "retryNodeId": "pl_home_holiday_bed"
        },
        {
          "id": "pl_home_holiday_bed",
          "type": "input",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は何時に閉じて寝る？ 先に決めとこう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "23:00,0:00,1:00",
          "nextNodeId": "pl_home_holiday_end",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "pl_home_holiday_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}になったら閉じて寝よう。それまでは好きに過ごしていいよ。",
          "actionTitle": "{{nextCheckpoint}}まで休む（時間になったら閉じる）",
          "timerMinutes": 5,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "pl_desk_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_open",
          "text": "",
          "textVariants": [
            {
              "text": "席にはいるんだね。座れてるなら、あとは中身の問題だよ。"
            },
            {
              "text": "デスクで気が進まないのは普通。まず、仕事が今どうなってるか見よう。"
            },
            {
              "text": "画面の前にいるなら半分は来てる。何が重いのか、一緒に見よう。"
            },
            {
              "text": "{{timeLabel}}のデスクだね。{{hour}}時{{minute}}分、ここから立て直そう。"
            },
            {
              "text": "席に戻ってこられた時点で、半分は勝ってるよ。"
            }
          ],
          "nextNodeId": "pl_desk_mood"
        },
        {
          "id": "pl_smoke_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_open",
          "text": "",
          "textVariants": [
            {
              "text": "タバコ休憩か。休憩は流れを切る。戻りが長くなるのは知ってるよな。"
            },
            {
              "text": "吸ってる間に、戻って最初にやる一個を決めとけ。"
            },
            {
              "text": "何本目だ？ 1本で戻れ。"
            },
            {
              "text": "作業終わりの一服が、一番崩れやすい節目だぞ。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時{{minute}}分の一服か。吸い終わったら、そのまま席だぞ。"
            }
          ],
          "nextNodeId": "pl_smoke_choice"
        },
        {
          "id": "pl_smoke_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "今、どんな感じだ？",
          "choices": [
            {
              "label": "もうすぐ吸い終わる。戻るつもり",
              "nextNodeId": "pl_smoke_back",
              "effects": "reason = タバコ後"
            },
            {
              "label": "気が乗らなくて戻りたくない",
              "nextNodeId": "pl_smoke_heavy",
              "effects": "reason = タバコ逃避"
            },
            {
              "label": "2本目にいこうとしてる",
              "nextNodeId": "pl_smoke_second",
              "effects": "reason = タバコ2本目"
            },
            {
              "label": "もう10分以上ここにいる",
              "nextNodeId": "pl_smoke_long",
              "effects": "reason = タバコ長居"
            }
          ]
        },
        {
          "id": "pl_smoke_back",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "smoke_back",
          "text": "",
          "textVariants": [
            {
              "text": "いいね。火を消したら、どこにも寄らずに席まで。"
            },
            {
              "text": "戻ったらスマホは伏せて、画面に作業を出そう。"
            },
            {
              "text": "戻る前に、最初の一個だけ頭の中で決めとこう。"
            }
          ],
          "nextNodeId": "pl_smoke_walk"
        },
        {
          "id": "pl_smoke_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "戻りたくないのは、席に重い仕事が待ってるからだよね。何が重いのか、戻りながら決めよう。"
            },
            {
              "text": "気が乗るのを待ってたら、もう一本吸うことになるよ。気が乗らないまま戻っていい。"
            },
            {
              "text": "座ってしまえば半分は終わってる。中身は座ってから考えよう。"
            }
          ],
          "nextNodeId": "pl_smoke_walk"
        },
        {
          "id": "pl_smoke_second",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_second",
          "text": "",
          "textVariants": [
            {
              "text": "2本目は休憩じゃない、逃げだ。",
              "tag": "strong"
            },
            {
              "text": "1本で戻れ。2本目は次の区切りまで取っとけ。"
            },
            {
              "text": "2本目を吸っても、席の仕事は1ミリも減らないぞ。"
            }
          ],
          "nextNodeId": "pl_smoke_walk"
        },
        {
          "id": "pl_smoke_long",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_long",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時{{minute}}分だ。休憩は終わってる。"
            },
            {
              "text": "長居すると、戻ったあとも頭が戻らない。今切れ。"
            },
            {
              "text": "ここにいる時間が長いほど、席に戻るのが重くなるぞ。"
            }
          ],
          "nextNodeId": "pl_smoke_walk"
        },
        {
          "id": "pl_smoke_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "火を消して、そのまま席まで歩け。座ったらファイルを1個開く。そこまでで1分だ。",
          "actionTitle": "1分：火を消す → 席に戻る → ファイルを開く",
          "timerSeconds": 60,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "pl_mood_gate",
          "retryNodeId": "pl_smoke_ng"
        },
        {
          "id": "pl_smoke_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "戻れないね。じゃあもう少し小さくしよう。",
          "choices": [
            {
              "label": "自販機で水を買ってから戻る",
              "nextNodeId": "pl_smoke_water"
            },
            {
              "label": "とりあえず席に座るだけならできる",
              "nextNodeId": "pl_mood_gate"
            },
            {
              "label": "頭が回らない、今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = タバコ後限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "pl_smoke_water",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "水を一本買って、飲みながら席まで歩こう。3分あれば十分だよ。",
          "actionTitle": "3分：水を買う → 席に戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ無理",
          "successNodeId": "pl_mood_gate",
          "retryNodeId": "pl_smoke_ng"
        },
        {
          "id": "pl_out_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "外のどこにいる？",
          "choices": [
            {
              "label": "現場・打ち合わせの帰り",
              "nextNodeId": "pl_out_site",
              "effects": "reason = 現場帰り"
            },
            {
              "label": "移動中（電車・歩き）",
              "nextNodeId": "pl_out_move",
              "effects": "reason = 移動中"
            },
            {
              "label": "店・カフェ・コンビニで止まってる",
              "nextNodeId": "pl_out_shop",
              "effects": "reason = 店で停止"
            },
            {
              "label": "車の中で止まってる",
              "nextNodeId": "pl_out_car",
              "effects": "reason = 車で停止"
            }
          ]
        },
        {
          "id": "pl_out_site",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_site",
          "text": "",
          "textVariants": [
            {
              "text": "現場帰りは崩れやすい節目だ。「ちょっとコーヒー」が1時間コースになるぞ。"
            },
            {
              "text": "外から戻ったら、まず目標を決めろ。座るのはそのあとだ。"
            },
            {
              "text": "現場で見てきたことは、忘れる前にメモ1行。それが戻って最初の一手だ。"
            }
          ],
          "nextNodeId": "pl_out_site_choice"
        },
        {
          "id": "pl_out_site_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "会社に戻って作業する",
              "nextNodeId": "pl_out_return_action",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "現場で問題が出た・宿題をもらった",
              "nextNodeId": "pl_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "直帰する",
              "nextNodeId": "pl_out_direct",
              "effects": "reason = 直帰",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "寄り道したい（コーヒー・ご飯）",
              "nextNodeId": "pl_out_shop"
            }
          ]
        },
        {
          "id": "pl_out_direct",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "out_direct",
          "text": "",
          "textVariants": [
            {
              "text": "直帰でいい。その代わり、現場のメモと明日の最初の一手だけ、今残しておこう。"
            },
            {
              "text": "直帰した日は、家で仕事を開かない。そこまでがセットだよ。"
            }
          ],
          "nextNodeId": "pl_out_direct_memo"
        },
        {
          "id": "pl_out_direct_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "現場で見たことと、明日の最初の1手。1行ずつでいいよ。",
          "actionTitle": "2分：現場メモと明日の1手を1行ずつ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま帰る）",
          "successNodeId": "pl_home_routine",
          "retryNodeId": "pl_home_routine"
        },
        {
          "id": "pl_out_move",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_move",
          "text": "",
          "textVariants": [
            {
              "text": "移動中は、着いて最初にやる一個を決める時間にしよう。"
            },
            {
              "text": "スマホを見るなら、今日のやることだけ見よう。"
            },
            {
              "text": "着いたら、座る前にファイルを開く。それだけ決めとこう。"
            }
          ],
          "nextNodeId": "pl_mood_gate"
        },
        {
          "id": "pl_out_shop",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_shop",
          "text": "",
          "textVariants": [
            {
              "text": "買ったら出ろ。座ったら1時間コースだ。"
            },
            {
              "text": "買うのは缶コーヒー1本。それで切り上げる。"
            },
            {
              "text": "中途半端に食べると眠くなるぞ。ちゃんと食べるなら時間を決めろ。"
            }
          ],
          "nextNodeId": "pl_out_shop_action"
        },
        {
          "id": "pl_out_shop_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "1分で会計して、店を出ろ。",
          "actionTitle": "1分：会計して店を出る",
          "timerSeconds": 60,
          "successLabel": "✓ 店を出た",
          "retryLabel": "ご飯をちゃんと食べる（時間を決める）",
          "successNodeId": "pl_out_return_action",
          "retryNodeId": "pl_out_meal"
        },
        {
          "id": "pl_out_meal",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "食べるならちゃんと食べよう。何分にする？",
          "choices": [
            {
              "label": "20分で食べて戻る",
              "nextNodeId": "pl_out_meal_end",
              "effects": "mealTime = 20分"
            },
            {
              "label": "30分で食べて戻る",
              "nextNodeId": "pl_out_meal_end",
              "effects": "mealTime = 30分"
            }
          ]
        },
        {
          "id": "pl_out_meal_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{mealTime}}で食べて、そのまま戻ろう。食べたあと座り込むと眠くなるから、食べ終わったらすぐ立ってね。",
          "actionTitle": "{{mealTime}}で食べる → すぐ立って戻る",
          "timerMinutes": 20,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "pl_out_car",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_car",
          "text": "",
          "textVariants": [
            {
              "text": "車は寝る場所でも休む場所でもない。移動する道具だ。",
              "tag": "strong"
            },
            {
              "text": "車の中でスマホを見てると、気づいたら暗くなってるぞ。"
            },
            {
              "text": "エンジンをかけるか、降りるか。どっちかを今やれ。"
            }
          ],
          "nextNodeId": "pl_out_car_choice"
        },
        {
          "id": "pl_out_car_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "どうする？",
          "choices": [
            {
              "label": "会社に戻る",
              "nextNodeId": "pl_out_return_action"
            },
            {
              "label": "家に帰る",
              "nextNodeId": "pl_out_direct",
              "effects": "reason = 車から帰宅",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "眠くて運転が不安",
              "nextNodeId": "pl_out_car_nap"
            }
          ]
        },
        {
          "id": "pl_out_car_nap",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "眠いまま運転はしないで。アラームを15分後にかけて、目を閉じよう。起きたら水を飲んで、そのまま出発ね。",
          "actionTitle": "15分だけ仮眠 → 水 → 出発",
          "timerMinutes": 15
        },
        {
          "id": "pl_out_return_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "戻るぞ。着いたら座る前にファイルを開く。まずは歩き出す（エンジンをかける）だけだ。",
          "actionTitle": "1分：歩き出す／エンジンをかける",
          "timerSeconds": 60,
          "successLabel": "✓ 動き出した",
          "retryLabel": "まだ動けない",
          "successNodeId": "pl_mood_gate",
          "retryNodeId": "pl_mood_gate"
        },
        {
          "id": "pl_load_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "仕事、今どんな状況？ いちばん近いのを選んで。",
          "choices": [
            {
              "label": "かなり山積み放置状態。優先順位喪失",
              "nextNodeId": "pl_task_open",
              "effects": "load = tasks, loadLabel = 山積み放置・優先順位喪失"
            },
            {
              "label": "問題・トラブルが山積みで手が止まってる",
              "nextNodeId": "pl_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "締切を過ぎてるものがある",
              "nextNodeId": "pl_over_open",
              "effects": "load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "締切が近いのに「まだいける」と思ってる",
              "nextNodeId": "pl_near_open",
              "effects": "load = near, loadLabel = 締切が近い"
            },
            {
              "label": "泊まりで作業中・泊まりそう",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "load = stay, loadLabel = 泊まりそう",
              "showIf": "hour >= 21 || hour < 6"
            },
            {
              "label": "詰まってはない。ただ気が乗らない",
              "nextNodeId": "pl_start",
              "effects": "load = none, loadLabel = なんとなく気が乗らない"
            }
          ]
        },
        {
          "id": "pl_task_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_open",
          "text": "",
          "textVariants": [
            {
              "text": "山積みなのはわかった。でも片付くのは、いつも1個ずつだ。"
            },
            {
              "text": "全部見てるから動けないんだ。見るのは1個だけでいい。"
            },
            {
              "text": "山が高いほど、早く1個目に手をつけたほうが勝つ。"
            },
            {
              "text": "山積みの日に限って、関係ないことをしたくなる。知ってるよな。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時で山積みか。今から全部は無理だ。だから1個だけやる。"
            },
            {
              "text": "山を眺めてる時間が一番山を高くする。1個選べ。"
            },
            "優先順位が飛んでるなら、基準を一個だけ決めて選べばいい。全部の順番はいらない。"
          ],
          "nextNodeId": "pl_task_route"
        },
        {
          "id": "pl_task_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "山積み：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "pl_task_night"
            }
          ],
          "fallbackNodeId": "pl_task_pick"
        },
        {
          "id": "pl_task_night",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_night",
          "text": "",
          "textVariants": [
            {
              "text": "この時間に山を崩しきるのは無理だ。今夜やるのは1個だけ。あとは明日の朝に回す。"
            },
            {
              "text": "山積みの夜ほど泊まりたくなる。でも泊まっても山は減らないぞ。"
            }
          ],
          "nextNodeId": "pl_task_pick"
        },
        {
          "id": "pl_task_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "山の中から1個だけ選ぶなら、どれ？",
          "choices": [
            {
              "label": "締切が一番近いもの",
              "nextNodeId": "pl_task_stage",
              "effects": "microStep = 締切が一番近いファイルを開く"
            },
            {
              "label": "誰かが返事を待ってるもの",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = 待たれてる件のメールかファイルを開く"
            },
            {
              "label": "5分で終わる小さいもの（返信・確認）",
              "nextNodeId": "pl_task_quick",
              "effects": "microStep = 5分で終わる1件を片付ける"
            },
            {
              "label": "選べない・全部気になる",
              "nextNodeId": "pl_task_list"
            }
          ]
        },
        {
          "id": "pl_task_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "頭の中にあるのを全部、紙かメモに書き出そう。2分だけ。順番はあとで決めるから、とにかく出す。",
          "actionTitle": "2分：やることを全部書き出す",
          "timerSeconds": 120,
          "successLabel": "✓ 書き出した",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "pl_task_pick2",
          "retryNodeId": "pl_task_pick2"
        },
        {
          "id": "pl_task_pick2",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "書き出したね。その中で、締切が一番近いのに印をつけて。それが今の1個だよ。",
          "choices": [
            {
              "label": "印をつけた",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = 印をつけた1個のファイルを開く"
            },
            {
              "label": "締切がどれも分からない",
              "nextNodeId": "pl_task_unknown",
              "effects": "microStep = 一番大きい案件の締切を確認する"
            }
          ]
        },
        {
          "id": "pl_task_unknown",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "task_unknown",
          "text": "",
          "textVariants": [
            {
              "text": "締切が分からないのが一番危ない。まず一番大きい案件の締切を確認しよう。"
            },
            {
              "text": "締切が分からないまま進めると、全部が「まだいける」に見えちゃうよ。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_task_quick",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_quick",
          "text": "",
          "textVariants": [
            {
              "text": "小さいのから片付けるのはアリだ。ただし1件だけな。2件目に行ったら逃げだぞ。"
            },
            {
              "text": "5分で終わるやつで勢いをつけろ。終わったらすぐ重いのに行く。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_prob_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_open",
          "text": "",
          "textVariants": [
            {
              "text": "問題が山積みだと、全部いっぺんに見ちゃって固まるよね。見るのは目の前の1個だけ。"
            },
            {
              "text": "問題は、手をつけた順にしか減らない。考えてる間は1個も減らないよ。"
            },
            {
              "text": "全部を解決しなくていい。今日は目の前の1個を前に進めるだけ。"
            },
            {
              "text": "とにかく目の前。遠くの問題は、今は見ない。",
              "tag": "strong"
            },
            {
              "text": "{{timeLabel}}に問題だらけだと、頭が全部持っていかれるよね。目の前の1個だけ拾おう。"
            }
          ],
          "nextNodeId": "pl_prob_pick"
        },
        {
          "id": "pl_prob_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "いちばん目の前にある問題はどれ？",
          "choices": [
            {
              "label": "誰かに返事・確認を待たれてる",
              "nextNodeId": "pl_prob_reply",
              "effects": "microStep = 確認して何時までに返すか一報を送る"
            },
            {
              "label": "ミス・手戻りが見つかった",
              "nextNodeId": "pl_prob_mistake",
              "effects": "microStep = ミス箇所に印をつけて直す範囲を1行で書く"
            },
            {
              "label": "上司・相手と揉めてて頭から離れない",
              "nextNodeId": "pl_prob_conflict",
              "effects": "microStep = 言いたいことをメモに1行書いて閉じる"
            },
            {
              "label": "相手の返事待ちで進められない",
              "nextNodeId": "pl_prob_waiting",
              "effects": "microStep = 返事待ちの間にできる別の1個を開く"
            },
            {
              "label": "何が問題なのか整理できてない",
              "nextNodeId": "pl_prob_list"
            }
          ]
        },
        {
          "id": "pl_prob_reply",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_reply",
          "text": "",
          "textVariants": [
            {
              "text": "返事は完璧じゃなくていい。まず『受け取りました、何時までに返します』だけ送ろう。"
            },
            {
              "text": "待たせてる時間が長いほど、返しにくくなる。一報だけでも先に。"
            },
            {
              "text": "中身はあとでいい。相手が知りたいのは、いつ返ってくるかだよ。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_prob_mistake",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_mistake",
          "text": "",
          "textVariants": [
            {
              "text": "ミスは見つかった時点で半分直ってる。隠すと倍になるぞ。"
            },
            {
              "text": "直す範囲を先に決めろ。全部やり直す必要はない。"
            },
            {
              "text": "落ち込むのはあとでいい。今は印をつけるだけだ。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_prob_conflict",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_conflict",
          "text": "",
          "textVariants": [
            {
              "text": "揉めてることが頭から離れないの、しんどいよね。言いたいことはメモに1行書いて、いったん閉じよう。"
            },
            {
              "text": "前にもあったよね、メモに1行書いて作業に戻ったら落ち着いたこと。今回もそれでいこう。"
            },
            {
              "text": "相手の言い分を今ここで整理しなくていいよ。手を動かしてるうちに、頭も落ち着くから。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_prob_waiting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_waiting",
          "text": "",
          "textVariants": [
            {
              "text": "待ってる間に止まるのが一番もったいない。返事が来たらすぐ動けるように、別の1個を進めよう。"
            },
            {
              "text": "催促が必要なら、一行で送っておこう。それで手は空くよ。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_prob_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "問題を全部、1行ずつ書き出そう。2分だけ。書いたら、今日中に動かさないとまずいもの1個に印をつけて。",
          "actionTitle": "2分：問題を全部書き出す → 1個に印",
          "timerSeconds": 120,
          "successLabel": "✓ 印をつけた",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "pl_prob_pick",
          "retryNodeId": "pl_prob_pick"
        },
        {
          "id": "pl_over_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_open",
          "text": "",
          "textVariants": [
            {
              "text": "締切はもう過ぎてる。今は遅れを嘆く時間じゃない。「いつ出すか」を決める時間だ。"
            },
            {
              "text": "過ぎた締切は戻らない。でも、ここからの遅れは止められる。"
            },
            {
              "text": "遅れてるときほど、関係ないことをしたくなる。今はそれ一本だ。",
              "tag": "strong"
            },
            {
              "text": "「まだ大丈夫」は締切前の言葉だ。もう過ぎてるぞ。"
            },
            {
              "text": "{{timeLabel}}の時点で締切超過か。なら今日の残り時間は、全部それに使う。"
            },
            {
              "text": "遅れてる仕事があるのに、別のことをしてる余裕はないぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_over_contact"
        },
        {
          "id": "pl_over_contact",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "遅れてること、相手に伝えてる？",
          "choices": [
            {
              "label": "伝えてない",
              "nextNodeId": "pl_over_tell",
              "effects": "reason = 締切超過_未連絡"
            },
            {
              "label": "催促が来てる",
              "nextNodeId": "pl_over_tell",
              "effects": "reason = 締切超過_催促あり"
            },
            {
              "label": "伝えてあって、新しい期限がある",
              "nextNodeId": "pl_over_keep",
              "effects": "reason = 締切超過_再期限"
            }
          ]
        },
        {
          "id": "pl_over_tell",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_tell",
          "text": "",
          "textVariants": [
            {
              "text": "まず一報だ。言い訳はいらない。何時に出すかだけ言え。"
            },
            {
              "text": "黙ってる時間が一番信用をなくす。遅れてるなら、今すぐ伝えろ。"
            },
            {
              "text": "謝るのは一行でいい。大事なのは、次に出す時刻だ。"
            }
          ],
          "nextNodeId": "pl_over_promise"
        },
        {
          "id": "pl_over_promise",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "何時に出すって伝える？ 守れる時刻にしよう。",
          "choices": [
            {
              "label": "今日の◯時（時刻を打ち込む）",
              "nextNodeId": "pl_over_promise_today",
              "showIf": "hour >= 5 && hour < 21"
            },
            {
              "label": "明日の◯時（時刻を打ち込む）",
              "nextNodeId": "pl_over_promise_tmr"
            },
            {
              "label": "明日の朝10時",
              "nextNodeId": "pl_over_send",
              "effects": "promiseTime = 明日の10時"
            },
            {
              "label": "明日中",
              "nextNodeId": "pl_over_send",
              "effects": "promiseTime = 明日中"
            }
          ]
        },
        {
          "id": "pl_over_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "『遅れて申し訳ありません。{{promiseTime}}までにお送りします』。この一行だけ送ろう。",
          "actionTitle": "3分：遅延の一報を送る（{{promiseTime}}まで）",
          "timerSeconds": 180,
          "successLabel": "✓ 送った",
          "retryLabel": "送るのが怖い",
          "successNodeId": "pl_over_stage",
          "retryNodeId": "pl_over_scared"
        },
        {
          "id": "pl_over_scared",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "送るの、怖いよね。でも送らないままのほうが、ずっと重くなっていくよ。下書きだけ作って、送るのは5分後でもいい。どうする？",
          "choices": [
            {
              "label": "やっぱり送る",
              "nextNodeId": "pl_over_send"
            },
            {
              "label": "先に上司に相談する",
              "nextNodeId": "pl_over_boss"
            },
            {
              "label": "送らずに、まず作業を進める",
              "nextNodeId": "pl_over_stage"
            }
          ]
        },
        {
          "id": "pl_over_boss",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "上司に一言だけ。『◯◯が遅れています。出せる時刻と業務量の調整を相談させてください』。お願いじゃなくて、調整の相談でいいんだよ。",
          "actionTitle": "3分：上司に調整の相談を送る",
          "timerSeconds": 180,
          "successLabel": "✓ 送った・話した",
          "retryLabel": "あとで（先に作業）",
          "successNodeId": "pl_over_stage",
          "retryNodeId": "pl_over_stage"
        },
        {
          "id": "pl_over_keep",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "その新しい期限、本当に守れる？ 感覚じゃなくて、残りの作業で考えよう。",
          "choices": [
            {
              "label": "守れる",
              "nextNodeId": "pl_over_stage"
            },
            {
              "label": "正直あやしい",
              "nextNodeId": "pl_over_risky"
            },
            {
              "label": "期限がいつだったか曖昧",
              "nextNodeId": "pl_over_check",
              "effects": "microStep = メールを開いて新しい期限を確認する"
            }
          ]
        },
        {
          "id": "pl_over_risky",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_risky",
          "text": "",
          "textVariants": [
            {
              "text": "あやしいなら、分かった今のうちに言え。当日に言うのが一番まずい。"
            },
            {
              "text": "削れる範囲を決めて、上司に調整を相談だ。一人で抱えるな。"
            }
          ],
          "nextNodeId": "pl_over_boss"
        },
        {
          "id": "pl_over_check",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_check",
          "text": "",
          "textVariants": [
            {
              "text": "まず期限を確認しよう。メールを1通見るだけでいいよ。"
            },
            {
              "text": "期限が曖昧なままだと、また「まだいける」になっちゃう。今確かめよう。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_over_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "pl_over_route",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "ベース・形はできてる",
              "nextNodeId": "pl_over_route",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "pl_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            },
            {
              "label": "ほぼ完成、出すだけ",
              "nextNodeId": "pl_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            }
          ]
        },
        {
          "id": "pl_over_finish",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_finish",
          "text": "",
          "textVariants": [
            {
              "text": "仕上げは軽く見ないで。文字入れと印刷だけで4時間以上かかったこと、あったよね。"
            },
            {
              "text": "仕上げまで来てるなら、出せる形まであと少し。でも時間は多めに見ておこう。"
            }
          ],
          "nextNodeId": "pl_over_route"
        },
        {
          "id": "pl_over_submit",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_submit",
          "text": "",
          "textVariants": [
            {
              "text": "出すだけなら今出せ。完璧にしてから、は無しだ。",
              "tag": "strong"
            },
            {
              "text": "直したい所はあとで差し替えればいい。まず出す。"
            },
            {
              "text": "出せる状態のものを抱えてるのが一番もったいないぞ。"
            }
          ],
          "nextNodeId": "pl_over_route"
        },
        {
          "id": "pl_over_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "締切：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "pl_over_night"
            }
          ],
          "fallbackNodeId": "pl_back_time"
        },
        {
          "id": "pl_over_night",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "{{hour}}時だ。締切を過ぎてても、ダラダラ居残って片付けるのは無しだ。どうする？",
          "choices": [
            {
              "label": "あと1時間だけやって、出せる所まで出す",
              "nextNodeId": "pl_back_action",
              "effects": "nextCheckpoint = 1時間後",
              "showIf": "hour >= 21 && hour < 23"
            },
            {
              "label": "明日の朝何時に出すか決めて、今日は出る",
              "nextNodeId": "pl_over_morning"
            },
            {
              "label": "今日は泊まってでもやる",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "reason = 締切超過で社泊検討"
            }
          ]
        },
        {
          "id": "pl_over_morning",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日、何時に出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00",
          "nextNodeId": "pl_over_morning_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "pl_over_morning_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日の最初の1手と『{{promiseTime}}に出す』を、メモに1行。相手にも同じ時刻を伝えておこう。",
          "actionTitle": "2分：明日の1手と提出時刻をメモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた → 撤収へ",
          "retryLabel": "書けない（撤収へ）",
          "successNodeId": "work_avoidance/sc_pack_up",
          "retryNodeId": "work_avoidance/sc_pack_up"
        },
        {
          "id": "pl_near_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_open",
          "text": "",
          "textVariants": [
            {
              "text": "「まだいける」は判断じゃなくて、止まる合図だよ。"
            },
            {
              "text": "締切まで1〜2日あると感じた瞬間に止まる。夏休みの宿題と同じパターンだね。"
            },
            {
              "text": "間に合うかどうかは、感覚じゃなくて時間を足して決めよう。"
            },
            {
              "text": "「明日やれば間に合う」って、前にも言ってなかった？",
              "tag": "strong"
            },
            {
              "text": "「まだいける」と思った日の夜に、毎回慌ててない？ 今日のうちに一歩でも。"
            }
          ],
          "nextNodeId": "pl_near_stage"
        },
        {
          "id": "pl_near_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "pl_near_zero",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "形はできてる",
              "nextNodeId": "pl_near_mid",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "pl_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            }
          ]
        },
        {
          "id": "pl_near_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_zero",
          "text": "",
          "textVariants": [
            {
              "text": "手つかずなら、もう余裕はない。図面1枚、資料整理から印刷まで8時間はかかるぞ。"
            },
            {
              "text": "「2、3時間で終わる」は、終わらない合図だ。今日始めろ。",
              "tag": "strong"
            },
            {
              "text": "余裕があると思った日から止まってるんだ。今日の1手目を今やれ。"
            }
          ],
          "nextNodeId": "pl_over_route"
        },
        {
          "id": "pl_near_mid",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "near_mid",
          "text": "",
          "textVariants": [
            {
              "text": "形ができてるなら、今日は文字入れに入るところまで進めよう。そこまで行けば、明日崩れても立て直せるよ。"
            },
            {
              "text": "一番重い工程はまだ先だよ。今日のうちに一歩でも近づこう。"
            }
          ],
          "nextNodeId": "pl_over_route"
        },
        {
          "id": "pl_back_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "+25分,+1時間,17:00,19:00,21:00,23:00",
          "nextNodeId": "pl_back_pace",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "pl_back_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで。まず30秒、『{{microStep}}』だけやれ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "pl_back_praise",
          "retryNodeId": "pl_back_ng"
        },
        {
          "id": "pl_back_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "back_praise",
          "text": "",
          "textVariants": [
            {
              "text": "戻れたね。山はこうやって1個ずつ低くなるよ。"
            },
            {
              "text": "ほら、手が動いた。そのまま{{nextCheckpoint}}まで行こう。"
            },
            {
              "text": "1個目に触れたなら、もう止まってないよ。"
            },
            {
              "text": "いいね。この1個が終わったら、次の1個を選べばいい。"
            },
            {
              "text": "{{loadLabel}}でも、1個目は動いた。それが全部だよ。"
            },
            {
              "text": "{{placeLabel}}から戻ってこれたね。そのまま{{nextCheckpoint}}まで。"
            }
          ],
          "nextNodeId": "pl_back_end"
        },
        {
          "id": "pl_back_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで、この1個だけ。25分走ったら一回顔を上げて、終わってたら次の1個、終わってなければそのまま続けよう。",
          "actionTitle": "25分集中：{{microStep}}（{{nextCheckpoint}}まで）",
          "timerMinutes": 25,
          "closingText": "{{nextCheckpoint}}に一回顔を上げよう。それまではこの1個だけ見てればいい。"
        },
        {
          "id": "pl_back_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "止まっちゃったね。もう1段だけ小さくしよう。",
          "choices": [
            {
              "label": "ファイルを開いて眺めるだけ",
              "nextNodeId": "pl_back_mini"
            },
            {
              "label": "3分だけ席を立って戻る",
              "nextNodeId": "pl_back_walk"
            },
            {
              "label": "やっぱり別の1個にする",
              "nextNodeId": "pl_task_pick"
            },
            {
              "label": "今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 作業復帰で限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "pl_back_mini",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "それだけで大丈夫。10秒だけ、ファイルを開いて眺めよう。",
          "actionTitle": "10秒だけ：ファイルを開いて眺める",
          "timerSeconds": 10,
          "successLabel": "✓ 開いた",
          "retryLabel": "まだ無理",
          "successNodeId": "pl_back_praise",
          "retryNodeId": "pl_back_walk"
        },
        {
          "id": "pl_back_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "3分だけ席を立て。一周して、水を一口、座ったらファイルを開く。",
          "actionTitle": "3分：一周 → 水 → 座ってファイルを開く",
          "timerSeconds": 180,
          "successLabel": "✓ 戻って開いた",
          "retryLabel": "まだ動けない",
          "successNodeId": "pl_back_praise",
          "retryNodeId": "pl_back_route"
        },
        {
          "id": "pl_back_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰未達：時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "work_avoidance/sc_pack_up"
            }
          ],
          "fallbackNodeId": "pl_back_mini"
        },
        {
          "id": "pl_entry",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "入口：前回のエンディング記憶チェック",
          "rules": [
            {
              "when": "lastEnding ~= 25分集中 && minsSinceLastRun >= 0 && minsSinceLastRun <= 90",
              "nextNodeId": "pl_cont_focus"
            },
            {
              "when": "lastEnding ~= 家を出る && minsSinceLastRun >= 0 && minsSinceLastRun <= 180 && hour >= 5 && hour < 15",
              "nextNodeId": "pl_cont_leave"
            },
            {
              "when": "lastEnding ~= 撤収完了 && hour >= 6 && hour < 12 && minsSinceLastRun >= 300",
              "nextNodeId": "pl_cont_after_packup"
            }
          ],
          "fallbackNodeId": "pl_loc"
        },
        {
          "id": "pl_cont_focus",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "おかえり。さっきの25分（{{lastEnding}}）、どうだった？",
          "choices": [
            {
              "label": "終わった。次の1個に行く",
              "nextNodeId": "pl_task_pick",
              "effects": "place = desk, placeLabel = 会社のデスク, load = tasks, loadLabel = やることが山積み"
            },
            {
              "label": "途中。もう1区切り続ける",
              "nextNodeId": "pl_back_time",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "止まってた",
              "nextNodeId": "pl_back_ng",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "場所が変わった（タバコ・外・家）",
              "nextNodeId": "pl_loc"
            }
          ]
        },
        {
          "id": "pl_cont_leave",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "さっき『{{lastEnding}}』って決めたよね。家、出られた？",
          "choices": [
            {
              "label": "会社に着いた",
              "nextNodeId": "pl_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "移動中",
              "nextNodeId": "pl_out_move",
              "effects": "place = outside, placeLabel = 外"
            },
            {
              "label": "まだ家にいる",
              "nextNodeId": "pl_home_before_late",
              "effects": "place = home, placeLabel = 家, homeState = before_work"
            }
          ]
        },
        {
          "id": "pl_cont_after_packup",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "cont_after_packup",
          "text": "",
          "textVariants": [
            {
              "text": "前回はちゃんと撤収して帰れたね。その流れ、今日も続けよう。"
            },
            {
              "text": "昨日は帰れた。今日も定時の線を先に引いておこう。"
            },
            {
              "text": "帰れた次の日は、朝の頭がよく動くよ。今のうちに重いのを1個。"
            }
          ],
          "nextNodeId": "pl_loc"
        },
        {
          "id": "pl_load_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "仕事状況の前：同日の再訪チェック",
          "rules": [
            {
              "when": "isWeekend == 1 && place == desk && weekendNoted != 1",
              "nextNodeId": "pl_load_weekend"
            },
            {
              "when": "todayCount >= 3 && repeatNoted != 1",
              "nextNodeId": "pl_load_repeat"
            }
          ],
          "fallbackNodeId": "pl_load_check"
        },
        {
          "id": "pl_load_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "load_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。毎回同じ所で止まってるなら、やる1個が大きすぎる。"
            },
            {
              "text": "開くたびに場所が変わってないか？ {{placeLabel}}にいる理由、言えるか？",
              "tag": "strong"
            },
            {
              "text": "回数は責めない。でも今回は、選んだら必ず30秒動かせ。"
            }
          ],
          "nextNodeId": "pl_load_check",
          "effects": "repeatNoted = 1"
        },
        {
          "id": "pl_back_pace",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰：タップのテンポ判定",
          "rules": [
            {
              "when": "rushCount >= 3",
              "nextNodeId": "pl_back_rush"
            },
            {
              "when": "hesitationCount >= 3",
              "nextNodeId": "pl_back_slow"
            }
          ],
          "fallbackNodeId": "pl_back_action"
        },
        {
          "id": "pl_back_rush",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_rush",
          "text": "",
          "textVariants": [
            {
              "text": "選ぶのがすごく速いね。読まずに押してない？ 一回だけ深呼吸してから始めよう。"
            },
            {
              "text": "焦ってるときほど、最初の30秒はゆっくりでいいよ。"
            }
          ],
          "nextNodeId": "pl_back_action"
        },
        {
          "id": "pl_back_slow",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_slow",
          "text": "",
          "textVariants": [
            {
              "text": "ここまで何回か迷ったね。迷うのは、やる1個がまだ大きいから。もっと小さく始めよう。"
            },
            {
              "text": "迷った分は取り返せる。今から30秒だけ、考えずに手を動かそう。"
            }
          ],
          "nextNodeId": "pl_back_action",
          "effects": "microStep = 画面を開いて最初の1か所だけ触る"
        },
        {
          "id": "pl_desk_mood",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "席で今、どんな感じ？",
          "choices": [
            {
              "label": "なんとなく気が進まない",
              "nextNodeId": "pl_mood_gate"
            },
            {
              "label": "眠くてぼーっとする",
              "nextNodeId": "pl_desk_food",
              "effects": "fatigue += 3"
            },
            {
              "label": "疲れが蓄積して集中できない",
              "nextNodeId": "pl_desk_tired",
              "effects": "fatigue += 3"
            },
            {
              "label": "電話・打ち合わせが終わったところ",
              "nextNodeId": "pl_desk_after_meeting"
            },
            {
              "label": "外部ストレスがメンタルを支配している",
              "nextNodeId": "pl_desk_stress",
              "effects": "load = problems, loadLabel = 外部ストレス, stress += 3"
            }
          ]
        },
        {
          "id": "pl_desk_food",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_food",
          "text": "",
          "textVariants": [
            {
              "text": "眠いまま座って粘ると、そのまま寝るぞ。一回立て。"
            },
            {
              "text": "立って3分作業しろ。立ったままでも画面は見られる。"
            },
            {
              "text": "ぼーっとしたまま、気づいたら夜になってる。その入口に立ってるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_desk_food_act"
        },
        {
          "id": "pl_desk_food_act",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "顔を洗って、水を一杯。戻ったら立ったまま1分だけ画面を見ろ。",
          "actionTitle": "3分：顔を洗う → 水 → 立ったまま画面",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ眠い",
          "successNodeId": "pl_mood_gate",
          "retryNodeId": "pl_desk_food_nap"
        },
        {
          "id": "pl_desk_food_nap",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "眠気が強いね。昼間なら、短い仮眠のほうが早く戻れることもあるよ。",
          "choices": [
            {
              "label": "10分だけ座って目を閉じる（アラーム）",
              "nextNodeId": "pl_desk_food_nap_act",
              "showIf": "hour >= 11 && hour < 17"
            },
            {
              "label": "外の空気を吸って3分歩く",
              "nextNodeId": "pl_desk_walk"
            }
          ]
        },
        {
          "id": "pl_desk_food_nap_act",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "座ったまま10分。アラームを先にかけてね。起きたらすぐ水を飲んで、画面を開こう。",
          "actionTitle": "10分：座って目を閉じる（アラーム必須）",
          "timerSeconds": 600,
          "successLabel": "✓ 起きた",
          "retryLabel": "起きたけどまだぼーっとする",
          "successNodeId": "pl_mood_gate",
          "retryNodeId": "pl_desk_walk"
        },
        {
          "id": "pl_desk_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "外の空気を吸って、3分歩いて戻れ。スマホは置いていけ。",
          "actionTitle": "3分：外の空気 → 歩いて戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "pl_mood_gate",
          "retryNodeId": "pl_mood_gate"
        },
        {
          "id": "pl_desk_tired",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_tired",
          "text": "",
          "textVariants": [
            {
              "text": "集中できないのは、だらけてるからじゃないよ。疲れがたまってるんだね。"
            },
            {
              "text": "ためこんだ疲れは、気合いでは消えないよ。今日は使う力を減らして進もう。"
            },
            {
              "text": "ここまで休まず来たんだね。いつもの半分の力で進めるやり方にしよう。"
            }
          ],
          "nextNodeId": "pl_desk_tired_pick"
        },
        {
          "id": "pl_desk_tired_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今の体力だと、どれならできそう？",
          "choices": [
            {
              "label": "10分だけ席を離れて休む",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = focus, loadLabel = 疲れの蓄積"
            },
            {
              "label": "頭を使わない軽い作業だけやる",
              "nextNodeId": "pl_back_time",
              "effects": "loadLabel = 疲れの蓄積, microStep = 頭を使わない作業を1つだけ片付ける"
            },
            {
              "label": "今日は早めに切り上げて帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 疲れの蓄積",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "何日も疲れが抜けない",
              "nextNodeId": "office_break/bk_v_long",
              "effects": "loadLabel = 疲れの蓄積"
            }
          ]
        },
        {
          "id": "pl_desk_stress",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_stress",
          "text": "",
          "textVariants": [
            {
              "text": "外から来たストレスに、頭の中を占領されてるんだね。集中できなくて当たり前だよ。"
            },
            {
              "text": "それはあなたの中から出たものじゃないよ。外から来たものは、いったん外に置こう。"
            },
            {
              "text": "消そうとしなくていいよ。仕事をする間だけ、少し横にどいてもらおう。"
            }
          ],
          "nextNodeId": "pl_desk_stress_pick"
        },
        {
          "id": "pl_desk_stress_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうするのがいちばん楽になりそう？",
          "choices": [
            {
              "label": "まず吐き出したい",
              "nextNodeId": "office_break/bk_vent_write",
              "effects": "breakMode = vent"
            },
            {
              "label": "1行メモに書いて閉じて、作業に戻る",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = 気になることをメモに1行書いて閉じる"
            },
            {
              "label": "10分だけ席を離れたい",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = vent"
            },
            {
              "label": "もう限界に近い",
              "nextNodeId": "office_break/bk_v_limit"
            }
          ]
        },
        {
          "id": "pl_desk_after_meeting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_after_meeting",
          "text": "",
          "textVariants": [
            {
              "text": "打ち合わせのあとは、決まったことを忘れる前にメモ1行。それが最初の一手だよ。"
            },
            {
              "text": "電話で決まったことを、図面かメモに反映しよう。熱いうちに。"
            },
            {
              "text": "話したあとは頭が散らばってる。決まったこと1個だけ書き出そう。"
            }
          ],
          "nextNodeId": "pl_mood_gate",
          "effects": "microStep = 打ち合わせで決まったことをメモに1行"
        },
        {
          "id": "pl_task_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "その1個、今どの工程？ 工程で最初の一手が変わるよ。",
          "choices": [
            {
              "label": "資料整理・図枠の準備",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = 資料を開いて今日使う図面を1枚だけ選ぶ"
            },
            {
              "label": "ベース部分の作図",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = ベースの線を1本だけ引く"
            },
            {
              "label": "核心部分の作図",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・凡例",
              "nextNodeId": "pl_task_stage_text",
              "effects": "microStep = 文字を1か所だけ入れる"
            },
            {
              "label": "PDF・印刷・送付",
              "nextNodeId": "pl_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            },
            {
              "label": "図面じゃない（書類・メール・見積）",
              "nextNodeId": "pl_back_time",
              "effects": "microStep = そのファイルを開いて1行だけ書く"
            }
          ]
        },
        {
          "id": "pl_task_stage_text",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_stage_text",
          "text": "",
          "textVariants": [
            {
              "text": "文字入れは軽く見ないで。ここで時間が溶けやすいよ。区切りを短めにしよう。"
            },
            {
              "text": "文字入れは単純作業だから、逆に気が散りやすい。25分ずつ区切ろう。"
            }
          ],
          "nextNodeId": "pl_back_time"
        },
        {
          "id": "pl_home_must_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_must_open",
          "text": "",
          "textVariants": [
            {
              "text": "わかった。なら綺麗事は無しだ。寝る時刻を締切にして、それまでに終わらせる。"
            },
            {
              "text": "家でやるなら、机でやれ。ソファと布団は無しだ。"
            },
            {
              "text": "家で「ちょっとだけ」は朝までコースだ。終わる線と寝る時刻を先に決めろ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_home_must_bed"
        },
        {
          "id": "pl_home_must_bed",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に閉じて寝る？ それが今夜の締切だよ。",
          "choices": [
            {
              "label": "寝る時刻を打ち込む",
              "nextNodeId": "pl_home_must_bed_type"
            },
            {
              "label": "寝る時刻はもう過ぎてる。出せる分だけ送って寝る",
              "nextNodeId": "pl_home_must_send",
              "effects": "nextCheckpoint = 今すぐ",
              "showIf": "hour >= 1 && hour < 5"
            }
          ]
        },
        {
          "id": "pl_home_must_rules",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家のスプリントのルールだ。机に座る、スマホは別の部屋、テレビと動画は消す、風呂は送ったあと。全部やったら押せ。",
          "actionTitle": "1分：机に座る・スマホを別の部屋へ",
          "timerSeconds": 60,
          "successLabel": "✓ 全部やった",
          "retryLabel": "まだ（もう一度）",
          "successNodeId": "pl_home_must_go",
          "retryNodeId": "pl_home_must_rules"
        },
        {
          "id": "pl_home_must_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}まで。25分ずつだ。まず最初の25分、出す分のファイルだけ見ろ。",
          "actionTitle": "25分スプリント（{{nextCheckpoint}}に閉じる）",
          "timerSeconds": 1500,
          "successLabel": "✓ 25分やった",
          "retryLabel": "止まった",
          "successNodeId": "pl_home_must_check",
          "retryNodeId": "pl_home_must_slip"
        },
        {
          "id": "pl_home_must_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "25分おつかれ。どう？",
          "choices": [
            {
              "label": "もう1本いく",
              "nextNodeId": "pl_home_must_go"
            },
            {
              "label": "終わった。送る",
              "nextNodeId": "pl_home_must_send"
            },
            {
              "label": "{{nextCheckpoint}}になった（時間切れ）",
              "nextNodeId": "pl_home_must_send"
            }
          ]
        },
        {
          "id": "pl_home_must_slip",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "text": "何に持ってかれた？",
          "choices": [
            {
              "label": "スマホ・動画",
              "nextNodeId": "pl_home_must_go",
              "effects": "slipCount += 1"
            },
            {
              "label": "眠い",
              "nextNodeId": "pl_home_must_send",
              "effects": "slipCount += 1"
            },
            {
              "label": "横になりたい",
              "nextNodeId": "pl_home_must_go",
              "effects": "slipCount += 1"
            }
          ]
        },
        {
          "id": "pl_home_must_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "出せる分を送ろう。足りない所は『残りは明日◯時に』と一行添えればいい。送ったら閉じて、風呂と睡眠ね。",
          "actionTitle": "10分：出せる分を送る → 閉じる",
          "timerSeconds": 600,
          "successLabel": "✓ 送った",
          "retryLabel": "送れない（明日朝に回す）",
          "successNodeId": "pl_home_routine",
          "retryNodeId": "pl_home_overdue_choice"
        },
        {
          "id": "pl_load_weekend",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "load_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日に会社に来たんだね。来たなら、やる分を決めて明るいうちに帰ろう。"
            },
            {
              "text": "休日出勤は、ダラダラすると一日が丸ごと消えるよ。終わる時刻を先に決めよう。"
            },
            {
              "text": "休みの日に来て夜までいるのは、平日の延長戦だよ。今日は短期決戦。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "pl_load_check",
          "effects": "weekendNoted = 1"
        },
        {
          "id": "pl_over_promise_today",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "今日の",
          "presets": "+2時間,17:00,19:00,21:00",
          "nextNodeId": "pl_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "今日のの時刻"
        },
        {
          "id": "pl_over_promise_tmr",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "明日の",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "pl_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "明日のの時刻"
        },
        {
          "id": "pl_home_must_bed_type",
          "type": "input",
          "characterId": "rei",
          "text": "何時に閉じる？ 2時より後はナシね。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "0:00,1:00,2:00,+2時間",
          "nextNodeId": "pl_home_must_rules",
          "confirmLabel": "この時刻を締切にする",
          "inputLabel": "閉じて寝る時刻"
        },
        {
          "id": "pl_mood_gate",
          "type": "condition",
          "rules": [
            {
              "when": "meterDone == 1",
              "nextNodeId": "pl_load_route"
            }
          ],
          "fallbackNodeId": "pl_mood"
        },
        {
          "id": "pl_mood",
          "type": "input",
          "characterId": "mina",
          "text": "今のやる気、ざっくり何%？ 正直でいいよ。",
          "textVariants": [
            "今のやる気、ざっくり何%？ 正直でいいよ。",
            "{{placeLabel}}にいる今、やる気は何%くらい？ 盛らなくていいからね。"
          ],
          "sceneId": "meter_motivation",
          "inputMode": "slider",
          "varName": "motivation",
          "minValue": 0,
          "maxValue": 100,
          "step": 5,
          "unit": "%",
          "defaultValue": 30,
          "inputLabel": "やる気（0%＝ゼロ 〜 100%＝絶好調）",
          "confirmLabel": "これで進む",
          "nextNodeId": "pl_mood_route",
          "effects": "meterDone = 1"
        },
        {
          "id": "pl_mood_route",
          "type": "condition",
          "rules": [
            {
              "when": "motivation <= 10",
              "nextNodeId": "pl_mood_zero"
            },
            {
              "when": "motivation <= 35",
              "nextNodeId": "pl_mood_low"
            },
            {
              "when": "motivation >= 70",
              "nextNodeId": "pl_mood_high"
            }
          ],
          "fallbackNodeId": "pl_mood_mid"
        },
        {
          "id": "pl_mood_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
          "textVariants": [
            "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
            "{{motivation}}%でいい。やる気は後からついてくるもんだ。先に状況だ。"
          ],
          "sceneId": "meter_zero",
          "nextNodeId": "pl_load_route",
          "effects": "motivationBand = zero"
        },
        {
          "id": "pl_mood_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
          "textVariants": [
            "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
            "{{motivation}}%なら上出来。低いときは、やることを小さくすればいいだけだよ。"
          ],
          "sceneId": "meter_low",
          "nextNodeId": "pl_load_route",
          "effects": "motivationBand = low"
        },
        {
          "id": "pl_mood_mid",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
          "textVariants": [
            "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
            "{{motivation}}%。走り出せる数字だよ。止まってる理由だけ片付けよう。"
          ],
          "sceneId": "meter_mid",
          "nextNodeId": "pl_load_route",
          "effects": "motivationBand = mid"
        },
        {
          "id": "pl_mood_high",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
          "textVariants": [
            "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
            "{{motivation}}%あるのに止まってるなら、原因は気分じゃなくて段取りだね。見てみよう。"
          ],
          "sceneId": "meter_high",
          "nextNodeId": "pl_load_route",
          "effects": "motivationBand = high"
        },
        {
          "id": "pl_home_stress",
          "type": "input",
          "characterId": "mina",
          "text": "今日のしんどさ、何%くらい？",
          "textVariants": [
            "今日のしんどさ、何%くらい？",
            "帰ってきた今、しんどさは何%？ 数字にすると見えやすいよ。"
          ],
          "sceneId": "meter_stress",
          "inputMode": "slider",
          "varName": "stressPct",
          "minValue": 0,
          "maxValue": 100,
          "step": 10,
          "unit": "%",
          "defaultValue": 50,
          "inputLabel": "しんどさ（0%＝平気 〜 100%＝限界）",
          "confirmLabel": "これで進む",
          "nextNodeId": "pl_home_stress_route",
          "effects": "stressDone = 1"
        },
        {
          "id": "pl_home_stress_route",
          "type": "condition",
          "rules": [
            {
              "when": "stressPct >= 80",
              "nextNodeId": "pl_home_stress_high"
            },
            {
              "when": "stressPct <= 30",
              "nextNodeId": "pl_home_stress_low"
            }
          ],
          "fallbackNodeId": "pl_home_stress_mid"
        },
        {
          "id": "pl_home_stress_high",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
          "textVariants": [
            "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
            "{{stressPct}}%なら、今夜の仕事は『明日の自分に渡す』だけでいい。"
          ],
          "sceneId": "stress_high",
          "nextNodeId": "pl_home_afterwork_choice"
        },
        {
          "id": "pl_home_stress_mid",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
          "textVariants": [
            "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
            "{{stressPct}}%か。家にいる間は、減らす方向で過ごそう。"
          ],
          "sceneId": "stress_mid",
          "nextNodeId": "pl_home_afterwork_choice"
        },
        {
          "id": "pl_home_stress_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
          "textVariants": [
            "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
            "{{stressPct}}%。いい日だったんだね。このまま崩さずに寝よう。"
          ],
          "sceneId": "stress_low",
          "nextNodeId": "pl_home_afterwork_choice"
        }
      ]
    },
    {
      "id": "avoidance_loop",
      "title": "回避ループ",
      "subtitle": "段取り整理と称してアプリ・AI・Notionをいじり始めたとき",
      "description": "週末/平日の時間帯・再訪・何をいじっていたか別に言葉を切り替え、メモ1行でタブを閉じて本業へ引き戻すシナリオ。",
      "icon": "🔁",
      "accentColor": "#A67638",
      "defaultBgmId": "bgm_reset",
      "startNodeId": "al_entry",
      "nodes": [
        {
          "id": "al_start",
          "type": "condition",
          "characterId": "kaito",
          "expression": "serious",
          "conditionMode": "rules",
          "text": "曜日・時間帯ルーター（回避ループ）",
          "rules": [
            {
              "when": "isWeekend == 1 && hour >= 23 || isWeekend == 1 && hour < 5",
              "nextNodeId": "al_weekend_late",
              "label": "週末深夜 23〜5時"
            },
            {
              "when": "isWeekend == 1",
              "nextNodeId": "al_weekend",
              "label": "週末 → 責めない"
            },
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "al_late",
              "label": "深夜 23〜5時"
            },
            {
              "when": "hour >= 21",
              "nextNodeId": "al_night21",
              "label": "21〜23時"
            },
            {
              "when": "hour >= 18",
              "nextNodeId": "al_evening",
              "label": "18〜21時"
            },
            {
              "when": "hour >= 17",
              "nextNodeId": "al_before_close",
              "label": "定時前 17〜18時"
            },
            {
              "when": "hour >= 15",
              "nextNodeId": "al_afternoon",
              "label": "15〜17時"
            },
            {
              "when": "hour >= 12",
              "nextNodeId": "al_noon",
              "label": "昼明け 12〜15時"
            }
          ],
          "fallbackNodeId": "al_morning"
        },
        {
          "id": "al_morning",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_morning",
          "text": "",
          "textVariants": [
            {
              "text": "朝からアプリ触ってるなら、今日の順番が逆だよ。先に本業。"
            },
            {
              "text": "朝の頭は一番いい頭。それを自分のツールに使うのはもったいない。"
            },
            {
              "text": "「始業前にちょっとだけ」が、始業後まで続いてない？"
            },
            {
              "text": "朝イチで仕組みをいじる日は、本業が夕方にずれるよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_route_visit"
        },
        {
          "id": "al_noon",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_noon",
          "text": "",
          "textVariants": [
            {
              "text": "お昼休みは終わってるよ。アプリの画面、閉じよう。"
            },
            {
              "text": "昼明けのだるさを、楽しい作業で紛らわせてない？"
            },
            {
              "text": "楽しい作業で午後を始めると、本業に戻る坂がきつくなるよ。"
            },
            {
              "text": "15時までに本業1個。アプリはそのあとでも消えないから。"
            }
          ],
          "nextNodeId": "al_route_visit"
        },
        {
          "id": "al_afternoon",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_afternoon",
          "text": "",
          "textVariants": [
            {
              "text": "15時台にアプリ開いてるなら、それはもう逃げだ。",
              "tag": "strong"
            },
            {
              "text": "引き戻しアプリをいじって仕事から逃げてたら、本末転倒だろ。",
              "tag": "strong"
            },
            {
              "text": "一番逃げたくなる時間に、一番楽しいもの開いてるな。分かりやすすぎる。"
            },
            {
              "text": "17時まであと{{hoursTo17}}時間。アプリ触った分だけ夜に回るぞ。"
            },
            {
              "text": "「仕組みを整えれば楽になる」は、今日の締切には効かない。"
            },
            {
              "text": "今いじってるの、明日まで放っといても誰も困らないだろ。本業は困る。"
            }
          ],
          "nextNodeId": "al_route_visit"
        },
        {
          "id": "al_before_close",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_before_close",
          "text": "",
          "textVariants": [
            {
              "text": "定時前にアプリ開くのは、帰る時間を自分で遅らせてるのと同じだよ。"
            },
            {
              "text": "今閉じれば、定時に帰ってからゆっくり触れる。"
            },
            {
              "text": "定時前の1時間は、本業の締めの時間。"
            },
            {
              "text": "17時台にツール触ってる日、何時に帰れてる？",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_route_visit"
        },
        {
          "id": "al_evening",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_evening",
          "text": "",
          "textVariants": [
            {
              "text": "会社に残ってアプリ作るのは、残業じゃなくて居残りだ。",
              "tag": "strong"
            },
            {
              "text": "やるなら本業、やらないなら帰る。アプリは選択肢に入ってない。"
            },
            {
              "text": "1時間アプリをいじったら、1時間帰りが遅くなるだけだぞ。"
            },
            {
              "text": "作りたい気持ちはメモに一行だけ残せ。それで今は閉じろ。"
            }
          ],
          "nextNodeId": "al_route_visit"
        },
        {
          "id": "al_night21",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "al_night21",
          "text": "",
          "textVariants": [
            {
              "text": "21時にアプリ触ってるなら、本業はもう諦めてるってことだろ。違うなら今戻れ。"
            },
            {
              "text": "この時間は「どうしてもやる分」だけ。アプリはその中に入ってない。"
            },
            {
              "text": "「キリのいいところまで」は、この時間だと日付が変わるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_night_choice"
        },
        {
          "id": "al_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "al_late",
          "text": "",
          "textVariants": [
            {
              "text": "23時過ぎてアプリいじってるのは、帰らない理由を作ってるだけだ。",
              "tag": "strong"
            },
            {
              "text": "今は作る時間じゃない。帰る時間だ。"
            },
            {
              "text": "アイデアはメモ1行。続きは明日の夜。"
            },
            {
              "text": "楽しいのは分かる。でもこの時間の楽しさは、明日の朝の分を削ってる。"
            }
          ],
          "nextNodeId": "al_night_choice"
        },
        {
          "id": "al_night_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "今からどうする？",
          "choices": [
            {
              "label": "本業を1個だけやってから帰る",
              "nextNodeId": "al_action",
              "showIf": "hour < 23 && hour >= 5"
            },
            {
              "label": "アイデアを1行メモして会社を出る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = アプリ逃避撤収"
            },
            {
              "label": "家で続きをやる",
              "nextNodeId": "al_home_trap",
              "effects": "reason = 家で続き"
            }
          ]
        },
        {
          "id": "al_home_trap",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "al_home_trap",
          "text": "",
          "textVariants": [
            {
              "text": "家で続けるなら、寝る時刻を先に決めろ。決めないなら今日は触るな。"
            },
            {
              "text": "家に持って帰った「ちょっとだけ」が、一番夜更かしになる。",
              "tag": "strong"
            },
            {
              "text": "まず帰る。風呂が先。アプリはそのあと、時間を決めてからだ。"
            }
          ],
          "nextNodeId": "work_avoidance/sc_pack_up"
        },
        {
          "id": "al_route_visit",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "再訪チェック（回避ループ）",
          "rules": [
            {
              "when": "minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "al_relapse",
              "label": "45分以内に再起動"
            },
            {
              "when": "todayCount >= 3",
              "nextNodeId": "al_repeat",
              "label": "今日3回目以上"
            },
            {
              "when": "todayCount == 1 && lastReason != ''",
              "nextNodeId": "al_callback",
              "label": "前回の理由あり"
            }
          ],
          "fallbackNodeId": "al_what"
        },
        {
          "id": "al_relapse",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_relapse",
          "text": "",
          "textVariants": [
            {
              "text": "また開いたな。閉じたはずのタブ、また開いてないか？",
              "tag": "strong"
            },
            {
              "text": "さっきも同じ話をした。今度はメモ1行で本当に閉じろ。"
            },
            {
              "text": "開いては戻る、の繰り返しも全部、逃げてる時間だ。"
            }
          ],
          "nextNodeId": "al_what",
          "preferStrong": true
        },
        {
          "id": "al_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。回数が答えだろ。",
              "tag": "strong"
            },
            {
              "text": "何回もここに来るってことは、それだけ逃げたいってことだ。今は本業に戻れ。"
            }
          ],
          "nextNodeId": "al_what",
          "preferStrong": true
        },
        {
          "id": "al_callback",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_callback",
          "text": "",
          "textVariants": [
            {
              "text": "前は「{{lastReason}}」で止まってたね。今日も同じパターンじゃない？"
            }
          ],
          "nextNodeId": "al_what"
        },
        {
          "id": "al_what",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "今、何いじってた？",
          "choices": [
            {
              "label": "自作アプリ・ツール",
              "nextNodeId": "al_tool",
              "effects": "reason = アプリ作り; microStep = アプリのタブを閉じて本業のファイルを開く"
            },
            {
              "label": "AIと話してた・指示書を書いてた",
              "nextNodeId": "al_ai",
              "effects": "reason = AI相談; microStep = AIの画面を閉じて本業のファイルを開く"
            },
            {
              "label": "Notion・MDM・予定の整理",
              "nextNodeId": "al_organize",
              "effects": "reason = 整理逃避; ambiguity += 3"
            },
            {
              "label": "調べ物・ネット",
              "nextNodeId": "al_research",
              "effects": "reason = 調べ物; microStep = タブを1個だけ残して閉じる"
            },
            {
              "label": "気づいたら別のタブ・動画",
              "nextNodeId": "al_drift",
              "effects": "reason = 寄り道; fatigue += 3"
            },
            {
              "label": "締切を過ぎた仕事から逃げてた",
              "nextNodeId": "al_over_open",
              "effects": "load = overdue"
            }
          ]
        },
        {
          "id": "al_tool",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_tool",
          "text": "",
          "textVariants": [
            {
              "text": "作ったものを運用する前に、次の機能を足してないか？"
            },
            {
              "text": "使ってから直す。作りながら直すと終わらない。"
            },
            {
              "text": "そのツール、今日の仕事を1分でも早くしたか？"
            },
            {
              "text": "道具を磨くのは週末。平日は道具を使う日だ。"
            }
          ],
          "nextNodeId": "al_route_state"
        },
        {
          "id": "al_ai",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_ai",
          "text": "",
          "textVariants": [
            {
              "text": "AIと段取りの話をしてる間、段取りは1個も進んでないよ。"
            },
            {
              "text": "指示書を書くのは仕事を減らすため。仕事の代わりにしない。"
            },
            {
              "text": "相談はもう十分。あとは手を動かす番。"
            },
            {
              "text": "AIは逃げないよ。仕事が終わってからまた話そう。"
            }
          ],
          "nextNodeId": "al_route_state"
        },
        {
          "id": "al_organize",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_organize",
          "text": "",
          "textVariants": [
            {
              "text": "整理は5分で終わらせるもの。30分たってるなら、それは整理じゃない。"
            },
            {
              "text": "予定表をきれいにしても、図面は進まない。"
            },
            {
              "text": "「段取りを整理する」って言ってNotionを触り始めたら、だいたい逃避だよ。"
            },
            {
              "text": "決めた段取りどおりに1個やってみよう。それが一番の確認。"
            }
          ],
          "nextNodeId": "al_route_state"
        },
        {
          "id": "al_research",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_research",
          "text": "",
          "textVariants": [
            {
              "text": "調べ物は答えが出たら終わり。答えが出たのに続けてるなら、それは寄り道。"
            },
            {
              "text": "今調べてるの、今日の締切に要る情報？"
            },
            {
              "text": "タブ、何個開いてる？ 1個残して閉じよう。"
            }
          ],
          "nextNodeId": "al_route_state"
        },
        {
          "id": "al_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_drift",
          "text": "",
          "textVariants": [
            {
              "text": "気づいたら別のことしてた、は誰にでもある。気づいた今が戻る時だ。"
            },
            {
              "text": "動画は家で。今は1本も見ない。"
            },
            {
              "text": "スマホを裏返して、手の届かない所に置け。"
            }
          ],
          "nextNodeId": "al_route_state"
        },
        {
          "id": "al_route_state",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "状態変数振り分け（回避ループ）",
          "rules": [
            {
              "when": "fatigue >= 3",
              "nextNodeId": "al_mina",
              "label": "疲労 → ミナ"
            },
            {
              "when": "ambiguity >= 3",
              "nextNodeId": "al_decide_first",
              "label": "曖昧 → 先に決める"
            },
            {
              "when": "stress >= 3",
              "nextNodeId": "al_mina",
              "label": "ストレス → ミナ"
            }
          ],
          "fallbackNodeId": "al_choice"
        },
        {
          "id": "al_decide_first",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "整理の前に、今日の1個だけ決めよう。どっち？",
          "choices": [
            {
              "label": "締切が一番近いやつ",
              "nextNodeId": "al_action",
              "effects": "microStep = 締切が一番近いファイルを開く"
            },
            {
              "label": "一番小さいやつ",
              "nextNodeId": "al_action",
              "effects": "microStep = 一番小さい作業のファイルを開く"
            }
          ]
        },
        {
          "id": "al_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "アイデアは消えないから、1行メモに逃がしてタブを閉じよう。どうする？",
          "choices": [
            {
              "label": "アイデアを1行メモしてタブを閉じる",
              "nextNodeId": "al_action"
            },
            {
              "label": "本業が山積みで逃げてた（1個に絞って戻る）",
              "nextNodeId": "al_task_pick",
              "effects": "load = tasks"
            },
            {
              "label": "あと一個だけ直してから…",
              "nextNodeId": "al_excuse"
            },
            {
              "label": "これも仕事の役に立つから",
              "nextNodeId": "al_excuse_useful"
            },
            {
              "label": "今すぐ本業のファイルを開く",
              "nextNodeId": "al_action"
            },
            {
              "label": "もう今日は帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "al_excuse",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_excuse",
          "text": "",
          "textVariants": [
            {
              "text": "「あと一個」のあとに一個で終わった日、思い出せる？",
              "tag": "strong"
            },
            {
              "text": "その「あと一個」でまた1時間消えるぞ。今すぐタブを閉じろ。"
            },
            {
              "text": "続きは帰ってからだ。今は30秒だけ本業に戻るぞ。"
            },
            {
              "text": "「あと一個」が直ったら、また次の「あと一個」が見つかるだけだ。"
            },
            {
              "text": "中途半端で閉じるのが気持ち悪いなら、どこまでやったかメモ1行。それで閉じられる。"
            }
          ],
          "nextNodeId": "al_action"
        },
        {
          "id": "al_excuse_useful",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "al_excuse_useful",
          "text": "",
          "textVariants": [
            {
              "text": "役に立つかどうかは、使ってみて分かる。今は使う側に回れ。"
            },
            {
              "text": "効率化は、今日の仕事を終わらせてからの話だ。"
            },
            {
              "text": "本当に今日要るなら5分で終わる。終わらないなら、今日は要らない。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_action"
        },
        {
          "id": "al_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "30秒だけだ。『{{microStep}}』",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ 閉じて開いた",
          "retryLabel": "まだ閉じられない",
          "successNodeId": "al_praise",
          "retryNodeId": "al_mina"
        },
        {
          "id": "al_mina",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "al_mina",
          "text": "",
          "textVariants": [
            {
              "text": "楽しいほうに流れちゃうのは、本業がちょっとしんどいサインだよ。タブは閉じなくてもいいから、まずウィンドウを最小化して本業だけ前に出そう。"
            }
          ],
          "nextNodeId": "al_action"
        },
        {
          "id": "al_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "al_praise",
          "text": "",
          "textVariants": [
            {
              "text": "切り替えできたじゃん。ほら、0→1は越えたよ。"
            },
            {
              "text": "よく閉じたね。アプリの続きは終わったあとのご褒美にしよう。"
            },
            {
              "text": "30秒でも戻れたなら勝ちだよ。"
            },
            {
              "text": "閉じられたなら、もう半分勝ってる。"
            },
            {
              "text": "本業の画面、ちゃんと前に出てるね。"
            }
          ],
          "nextNodeId": "al_end"
        },
        {
          "id": "al_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、5分だけこのまま本業を進めよう。",
          "actionTitle": "5分だけ本業に集中（アプリ作りは後で）",
          "timerMinutes": 5
        },
        {
          "id": "al_weekend",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "al_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "週末なら好きなだけどうぞ。ただ、寝る時間だけは先に決めといて。"
            },
            {
              "text": "楽しいのはいいこと。月曜の朝に響かない時間で切ろうね。"
            },
            {
              "text": "休みの日に作るのはいいこと。ご飯は忘れないでね。"
            },
            {
              "text": "1個作ったら、次の日に使ってみよう。作るだけで終わらせないのがコツ。"
            }
          ],
          "nextNodeId": "al_weekend_bedtime"
        },
        {
          "id": "al_weekend_bedtime",
          "type": "choice",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "何時に閉じる？ 先に決めとこう。",
          "choices": [
            {
              "label": "23時",
              "nextNodeId": "al_weekend_end",
              "effects": "nextCheckpoint = 23時"
            },
            {
              "label": "0時",
              "nextNodeId": "al_weekend_end",
              "effects": "nextCheckpoint = 0時"
            },
            {
              "label": "1時",
              "nextNodeId": "al_weekend_end",
              "effects": "nextCheckpoint = 1時"
            }
          ]
        },
        {
          "id": "al_weekend_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}になったら保存して閉じる。それまで楽しんで。",
          "actionTitle": "{{nextCheckpoint}}まで楽しむ（時間になったら保存して閉じる）",
          "timerMinutes": 5
        },
        {
          "id": "al_weekend_late",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "al_weekend_late",
          "text": "",
          "textVariants": [
            {
              "text": "週末でも、この時間はもう寝る時間だよ。"
            },
            {
              "text": "楽しい時ほど時間が溶ける。区切りは今。"
            },
            {
              "text": "寝る時間を延ばした分、明日が短くなるよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_weekend_close"
        },
        {
          "id": "al_weekend_close",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "保存して閉じよう。続きは明日の昼から。",
          "actionTitle": "保存して閉じる（続きは明日の昼から）",
          "timerMinutes": 3
        },
        {
          "id": "al_loc",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず、今どこにいる？ 場所によって話が変わるから。",
          "choices": [
            {
              "label": "家にいる",
              "nextNodeId": "al_home_when",
              "effects": "place = home, placeLabel = 家"
            },
            {
              "label": "会社のデスク",
              "nextNodeId": "al_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "タバコ休憩中",
              "nextNodeId": "al_smoke_open",
              "effects": "place = smoke, placeLabel = 喫煙所"
            },
            {
              "label": "外にいる（現場・移動・店・車）",
              "nextNodeId": "al_out_where",
              "effects": "place = outside, placeLabel = 外"
            }
          ]
        },
        {
          "id": "al_home_when",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "家なんだね。今はどのタイミング？",
          "choices": [
            {
              "label": "出社前（これから会社に行く）",
              "nextNodeId": "al_home_before_route",
              "effects": "homeState = before_work",
              "showIf": "hour >= 4 && hour < 16"
            },
            {
              "label": "社泊明けで帰ってきた",
              "nextNodeId": "al_home_afterstay_route",
              "effects": "homeState = after_stay",
              "showIf": "hour >= 5 && hour < 18"
            },
            {
              "label": "仕事が終わって帰ってきた",
              "nextNodeId": "al_home_afterwork_route",
              "effects": "homeState = after_work",
              "showIf": "hour >= 15 || hour < 5"
            },
            {
              "label": "休みの日",
              "nextNodeId": "al_home_holiday",
              "effects": "homeState = holiday"
            }
          ]
        },
        {
          "id": "al_home_before_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "出社前：時間帯判定",
          "rules": [
            {
              "when": "hour >= 11",
              "nextNodeId": "al_home_before_late"
            }
          ],
          "fallbackNodeId": "al_home_before"
        },
        {
          "id": "al_home_before",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before",
          "text": "",
          "textVariants": [
            {
              "text": "家を出るまでが一番重い。出ちゃえば、あとは体が会社に向かってくれるよ。"
            },
            {
              "text": "考えるのは電車の中でいい。今は着替えるだけ。"
            },
            {
              "text": "今{{hour}}時{{minute}}分。何時に家を出るか、先に決めよう。"
            },
            {
              "text": "布団とスマホの近くにいる間は、出発はどんどん遅れていくよ。"
            },
            {
              "text": "{{timeLabel}}の家は、出るのが一番重い場所。だから順番だけ決めよう。"
            }
          ],
          "nextNodeId": "al_home_before_why"
        },
        {
          "id": "al_home_before_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_before_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。ここで出るか出ないかで、今日一日が決まるぞ。",
              "tag": "strong"
            },
            {
              "text": "遅れて行くのは気まずい。でも行かないと、明日はもっと重くなる。今出ろ。"
            },
            {
              "text": "昼までに着けば、午後はまるごと使える。まだ取り返せる時間だ。"
            }
          ],
          "nextNodeId": "al_home_before_why"
        },
        {
          "id": "al_home_before_why",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "出られない理由、いちばん近いのはどれ？",
          "choices": [
            {
              "label": "体が重い・眠い",
              "nextNodeId": "al_home_before_body",
              "effects": "reason = 出社前_眠気"
            },
            {
              "label": "仕事のことを考えると気が重い",
              "nextNodeId": "al_home_before_heavy",
              "effects": "reason = 出社前_気が重い"
            },
            {
              "label": "スマホ・動画・ゲームから離れられない",
              "nextNodeId": "al_home_before_phone",
              "effects": "reason = 出社前_スマホ"
            },
            {
              "label": "準備がまだ（着替え・風呂・ご飯）",
              "nextNodeId": "al_home_before_prep",
              "effects": "reason = 出社前_準備"
            },
            {
              "label": "本当に体調が悪い",
              "nextNodeId": "al_home_sick"
            }
          ]
        },
        {
          "id": "al_home_before_body",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_body",
          "text": "",
          "textVariants": [
            {
              "text": "眠いのは会社に着いても同じ。だったら、着いてから眠いほうがいいよ。"
            },
            {
              "text": "顔を洗って、水を一杯。それだけで体は起きる側に傾くよ。"
            },
            {
              "text": "まず何か口に入れよう。空っぽのままだと頭が動かないから。"
            }
          ],
          "nextNodeId": "al_home_leave_time"
        },
        {
          "id": "al_home_before_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "重いのは会社じゃなくて、残ってる仕事のほうだよね。それは着いてから一個ずつ見よう。"
            },
            {
              "text": "全部を家で考えなくていい。会社でやるのは、最初の一個だけ。"
            },
            {
              "text": "家で決めようとすると、いつまでも出られない。行ってから決めよう。"
            }
          ],
          "nextNodeId": "al_home_leave_time"
        },
        {
          "id": "al_home_before_phone",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_phone",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器から抜いて、カバンに入れろ。見るのは電車の中だ。"
            },
            {
              "text": "画面を伏せろ。続きは今日の夜だ。"
            },
            {
              "text": "その動画、会社に着いてからでも見られる。…見ないけどな。"
            }
          ],
          "nextNodeId": "al_home_leave_time"
        },
        {
          "id": "al_home_before_prep",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_prep",
          "text": "",
          "textVariants": [
            {
              "text": "完璧に準備しなくていい。着替えて、カバン持って、出る。それだけ。"
            },
            {
              "text": "ご飯は途中で買えばいい。家で座ると出られなくなるよ。"
            },
            {
              "text": "シャワーは5分。湯船は夜にしよう。"
            }
          ],
          "nextNodeId": "al_home_leave_time"
        },
        {
          "id": "al_home_sick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "本当に体調が悪いなら、休むのも仕事のうち。ただ、黙って休むのは無しね。どうする？",
          "choices": [
            {
              "label": "会社に連絡して休む",
              "nextNodeId": "al_home_sick_end",
              "effects": "reason = 体調不良"
            },
            {
              "label": "少し休んで、午後から行く",
              "nextNodeId": "al_home_sick_pm",
              "effects": "reason = 午後出社"
            },
            {
              "label": "やっぱり行ける",
              "nextNodeId": "al_home_leave_time"
            }
          ]
        },
        {
          "id": "al_home_sick_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "連絡だけ先に入れよう。『体調不良のため本日お休みします』、一行でいいよ。送ったら、横になって大丈夫。",
          "actionTitle": "会社に休みの連絡を入れる → 休む",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "al_home_sick_pm",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出るか、今決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "12:00,13:00,14:00,+1時間",
          "nextNodeId": "al_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "al_home_leave_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "何時に家を出る？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+15分,+30分,+1時間",
          "nextNodeId": "al_home_leave_action",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "al_home_leave_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず1分。『着替える』か『カバンを玄関に置く』、どっちか一個だけやれ。",
          "actionTitle": "1分だけ：着替える／カバンを玄関に置く",
          "timerSeconds": 60,
          "successLabel": "✓ できた",
          "retryLabel": "まだ動けない",
          "successNodeId": "al_home_leave_end",
          "retryNodeId": "al_home_leave_ng"
        },
        {
          "id": "al_home_leave_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "動けなかったね。もっと小さくしよう。どれならできそう？",
          "choices": [
            {
              "label": "立って洗面所まで行くだけ",
              "nextNodeId": "al_home_leave_tiny"
            },
            {
              "label": "やっぱり今日は休む（連絡する）",
              "nextNodeId": "al_home_sick_end",
              "effects": "reason = 体調不良"
            }
          ]
        },
        {
          "id": "al_home_leave_tiny",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "それだけで大丈夫。30秒で洗面所まで。顔に水をかけたら戻ってきて。",
          "actionTitle": "30秒：立って洗面所で顔を洗う",
          "timerSeconds": 30,
          "successLabel": "✓ 洗った",
          "retryLabel": "まだ無理",
          "successNodeId": "al_home_leave_action",
          "retryNodeId": "al_home_leave_ng"
        },
        {
          "id": "al_home_leave_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、{{leaveTime}}に家を出よう。会社に着いたら、最初の一個はそこで決めればいい。今は玄関まで。",
          "actionTitle": "{{leaveTime}}に家を出る（着いたら最初の1個）",
          "timerMinutes": 15,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "al_home_afterstay_route",
          "type": "condition",
          "characterId": "mina",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "社泊明け：時間帯判定",
          "rules": [
            {
              "when": "hour >= 13",
              "nextNodeId": "al_home_afterstay_late"
            }
          ],
          "fallbackNodeId": "al_home_afterstay"
        },
        {
          "id": "al_home_afterstay",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterstay",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。泊まったことを責める時間じゃないよ。大事なのは、ここから今日を崩さないこと。"
            },
            {
              "text": "泊まった翌日は、戻りが昼過ぎになって一日が崩れやすい。今それを止めよう。"
            },
            {
              "text": "まず風呂。横になるのはそのあと。順番だけ守ろう。"
            },
            {
              "text": "疲れてるのは当たり前。だからこそ、寝る時間と戻る時間を先に決めよう。"
            }
          ],
          "nextNodeId": "al_home_afterstay_choice"
        },
        {
          "id": "al_home_afterstay_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。泊まった翌日の「ちょっと休憩」が、また夕方まで伸びてるぞ。",
              "tag": "strong"
            },
            {
              "text": "昼過ぎまで家にいると、今日も仕事が夜に回る。いつもと同じ流れだ。"
            },
            {
              "text": "今から戻れば、まだ夕方までは使える。ここが分かれ道だ。"
            }
          ],
          "nextNodeId": "al_home_afterstay_choice"
        },
        {
          "id": "al_home_afterstay_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "仮眠してから会社に戻る",
              "nextNodeId": "al_home_nap_len",
              "effects": "reason = 社泊明け仮眠",
              "showIf": "hour < 15"
            },
            {
              "label": "風呂に入って、そのまま会社に戻る",
              "nextNodeId": "al_home_return_time",
              "effects": "reason = 社泊明け即戻り"
            },
            {
              "label": "今日は家で休む（半休・休み）",
              "nextNodeId": "al_home_rest_day",
              "effects": "reason = 社泊明け休み"
            },
            {
              "label": "ダラダラしてて決められない",
              "nextNodeId": "al_home_afterstay_drift"
            }
          ]
        },
        {
          "id": "al_home_nap_len",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "仮眠は上限を決めてからね。何時間にする？",
          "choices": [
            {
              "label": "1時間",
              "nextNodeId": "al_home_return_time",
              "effects": "napLen = 1時間"
            },
            {
              "label": "2時間",
              "nextNodeId": "al_home_return_time",
              "effects": "napLen = 2時間"
            },
            {
              "label": "3時間（これが上限）",
              "nextNodeId": "al_home_return_time",
              "effects": "napLen = 3時間"
            }
          ]
        },
        {
          "id": "al_home_return_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出て、会社に戻る？",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+30分,11:00,12:00,13:00,14:00,15:00,16:00",
          "nextNodeId": "al_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "al_home_alarm",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "アラームを2回かけろ。{{leaveTime}}の30分前と、{{leaveTime}}ちょうど。かけたら風呂だ。",
          "actionTitle": "アラームを2回セット → 風呂",
          "timerSeconds": 60,
          "successLabel": "✓ かけた",
          "retryLabel": "まだかけてない",
          "successNodeId": "al_home_afterstay_end",
          "retryNodeId": "al_home_afterstay_drift"
        },
        {
          "id": "al_home_afterstay_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{leaveTime}}に家を出る。会社に着いたら、まず最初の一個だけ決めよう。泊まった翌日を、ちゃんと立て直せてるよ。",
          "actionTitle": "風呂 → {{leaveTime}}に家を出る",
          "timerMinutes": 20,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "al_home_rest_day",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "休むなら、ちゃんと休もう。会社には休むって伝えてある？",
          "choices": [
            {
              "label": "もう伝えてある",
              "nextNodeId": "al_home_rest_end"
            },
            {
              "label": "まだ伝えてない",
              "nextNodeId": "al_home_rest_contact"
            }
          ]
        },
        {
          "id": "al_home_rest_contact",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "『昨日遅くまで作業したため、本日は休み（午後休）をいただきます』。一行でいいから送ろう。",
          "actionTitle": "2分：会社に休みの連絡を送る",
          "timerSeconds": 120,
          "successLabel": "✓ 送った",
          "retryLabel": "やっぱり会社に行く",
          "successNodeId": "al_home_rest_end",
          "retryNodeId": "al_home_return_time"
        },
        {
          "id": "al_home_rest_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は休みの日。仕事のファイルは開かないでね。風呂、ご飯、それから寝よう。明日の最初の一個だけメモしておくと安心だよ。",
          "actionTitle": "風呂 → ご飯 → 早めに寝る（明日の1個だけメモ）",
          "timerMinutes": 10,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "al_home_afterstay_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_drift",
          "text": "",
          "textVariants": [
            {
              "text": "決めないまま横になったら、起きたら夕方だ。知ってるだろ。",
              "tag": "strong"
            },
            {
              "text": "ダラダラするなら、せめて時刻だけ決めろ。戻るか休むか、それだけだ。"
            },
            {
              "text": "スマホを置いて、時刻を一個決めろ。それで今日は崩れない。"
            }
          ],
          "nextNodeId": "al_home_return_time"
        },
        {
          "id": "al_home_afterwork_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "帰宅後：時間帯判定",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "al_home_night_late"
            }
          ],
          "fallbackNodeId": "al_home_afterwork"
        },
        {
          "id": "al_home_afterwork",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterwork",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。ちゃんと家に帰ってこれたね。それだけで今日は合格だよ。"
            },
            {
              "text": "帰ってきたなら、今日の仕事はもう閉店。ここからは家の時間。"
            },
            {
              "text": "家は休む場所。ここで仕事の続きを始めたら、会社に泊まるのと変わらないよ。"
            },
            {
              "text": "{{hour}}時に家にいる。それで今日は十分だよ。"
            }
          ],
          "nextNodeId": "al_home_stress"
        },
        {
          "id": "al_home_night_late",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_night_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だね。今からやることは、寝ることだけだよ。"
            },
            {
              "text": "この時間に考えることは、全部明日の朝のほうがうまくいくよ。"
            },
            {
              "text": "帰ってこれてえらい。あとは寝るだけ。"
            }
          ],
          "nextNodeId": "al_home_afterwork_choice"
        },
        {
          "id": "al_home_afterwork_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家で今、何してる？",
          "choices": [
            {
              "label": "仕事の続きをやろうとしてる",
              "nextNodeId": "al_home_work_trap",
              "effects": "reason = 家で仕事"
            },
            {
              "label": "スマホ・動画・アプリでダラダラしてる",
              "nextNodeId": "al_home_drift",
              "effects": "reason = 家でダラダラ"
            },
            {
              "label": "締切を過ぎてる仕事が気になって落ち着かない",
              "nextNodeId": "al_home_overdue",
              "effects": "reason = 家で締切不安"
            },
            {
              "label": "どうしても今夜中に出さないといけない",
              "nextNodeId": "al_home_must_open",
              "effects": "reason = 家で提出必須, load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "明日のことが不安で眠れない",
              "nextNodeId": "al_home_anxious",
              "effects": "reason = 家で不安"
            },
            {
              "label": "帰ってきてそのまま座り込んでる",
              "nextNodeId": "al_home_routine",
              "effects": "reason = 帰宅後停止"
            }
          ]
        },
        {
          "id": "al_home_work_trap",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_work_trap",
          "text": "",
          "textVariants": [
            {
              "text": "家で仕事を始めたら、終わる時間がなくなる。会社に泊まるのと同じだぞ。",
              "tag": "strong"
            },
            {
              "text": "続きは明日の朝イチ。今やるのは、何から始めるかのメモ1行だけだ。"
            },
            {
              "text": "家でやって終わった日、あったか？ ダラダラ伸びて寝落ちしただけだろ。"
            }
          ],
          "nextNodeId": "al_home_memo"
        },
        {
          "id": "al_home_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_drift",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器へ。どうせ充電は必要だろ。"
            },
            {
              "text": "動画は「風呂のあと15分」って決めろ。先に風呂だ。"
            },
            {
              "text": "座ったままスマホを見ると、気づいたら2時間だ。先に風呂。"
            }
          ],
          "nextNodeId": "al_home_routine"
        },
        {
          "id": "al_home_overdue",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_overdue",
          "text": "",
          "textVariants": [
            {
              "text": "締切が気になるのは、ちゃんと気にしてる証拠。でも家でやっても進まないよ。"
            },
            {
              "text": "今できるのは、明日の何時に何を出すか決めることだけ。それで今夜は閉じよう。"
            },
            {
              "text": "夜に焦って開くと、そのまま朝になる。決めるのは時刻だけにしよう。"
            }
          ],
          "nextNodeId": "al_home_overdue_choice"
        },
        {
          "id": "al_home_overdue_choice",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日、何時までに出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "al_home_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "al_home_anxious",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_anxious",
          "text": "",
          "textVariants": [
            {
              "text": "不安は、紙に出すと半分になるよ。頭の中に置いたまま寝ないでね。"
            },
            {
              "text": "明日の最初の一個だけ決まれば、あとは明日の自分が動けるよ。"
            },
            {
              "text": "夜の不安は、実際より大きく見えるもの。朝になったら同じ量でも軽く見えるよ。"
            }
          ],
          "nextNodeId": "al_home_memo"
        },
        {
          "id": "al_home_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日の最初の1手だけ、メモに1行書こう。書いたら今日の仕事はおしまい。",
          "actionTitle": "2分：明日の最初の1手を1行メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "al_home_routine",
          "retryNodeId": "al_home_routine"
        },
        {
          "id": "al_home_routine",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_routine",
          "text": "",
          "textVariants": [
            {
              "text": "帰ったら順番だ。帰宅記録、米、充電、風呂。座る前にな。"
            },
            {
              "text": "横になるのは風呂のあとだ。今じゃない。"
            },
            {
              "text": "まず米。それから風呂。考えるのはそのあとでいい。"
            }
          ],
          "nextNodeId": "al_home_routine_end"
        },
        {
          "id": "al_home_routine_end",
          "type": "ending",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "順番にいくぞ：① 帰宅記録・施錠 → ② 米 → ③ Apple Watch と iPhone 充電 → ④ 風呂。横になるのは風呂のあとだ。",
          "actionTitle": "帰宅ルーティン：記録 → 米 → 充電 → 風呂",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "al_home_holiday",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_holiday",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日だね。今日は休むのが仕事の日だよ。"
            },
            {
              "text": "休みの日に仕事が浮かぶなら、メモに逃がして閉じよう。"
            },
            {
              "text": "休みをちゃんと休めたら、次の平日が軽くなるよ。"
            }
          ],
          "nextNodeId": "al_home_holiday_choice"
        },
        {
          "id": "al_home_holiday_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうなってる？",
          "choices": [
            {
              "label": "仕事が気になって休めない",
              "nextNodeId": "al_home_holiday_memo",
              "effects": "reason = 休日に仕事が気になる"
            },
            {
              "label": "締切を過ぎてて、今日やるしかない",
              "nextNodeId": "al_home_must_open",
              "effects": "reason = 休日に締切超過; load = overdue"
            },
            {
              "label": "ダラダラしてる・アプリをいじってる",
              "nextNodeId": "al_home_holiday_bed",
              "effects": "reason = 休日ダラダラ"
            }
          ]
        },
        {
          "id": "al_home_holiday_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "気になってることを全部メモに書き出そう。2分だけ。書いたら平日の自分に任せる。",
          "actionTitle": "2分：気になってることを全部メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "al_home_holiday_bed",
          "retryNodeId": "al_home_holiday_bed"
        },
        {
          "id": "al_home_holiday_bed",
          "type": "input",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は何時に閉じて寝る？ 先に決めとこう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "23:00,0:00,1:00",
          "nextNodeId": "al_home_holiday_end",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "al_home_holiday_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}になったら閉じて寝よう。それまでは好きに過ごしていいよ。",
          "actionTitle": "{{nextCheckpoint}}まで休む（時間になったら閉じる）",
          "timerMinutes": 5,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "al_desk_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_open",
          "text": "",
          "textVariants": [
            {
              "text": "席にはいるんだね。座れてるなら、あとは中身の問題だよ。"
            },
            {
              "text": "デスクで気が進まないのは普通。まず、仕事が今どうなってるか見よう。"
            },
            {
              "text": "画面の前にいるなら半分は来てる。何が重いのか、一緒に見よう。"
            },
            {
              "text": "{{timeLabel}}のデスクだね。{{hour}}時{{minute}}分、ここから立て直そう。"
            },
            {
              "text": "席に戻ってこられた時点で、半分は勝ってるよ。"
            }
          ],
          "nextNodeId": "al_desk_mood"
        },
        {
          "id": "al_smoke_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_open",
          "text": "",
          "textVariants": [
            {
              "text": "タバコ休憩か。休憩は流れを切る。戻りが長くなるのは知ってるよな。"
            },
            {
              "text": "吸ってる間に、戻って最初にやる一個を決めとけ。"
            },
            {
              "text": "何本目だ？ 1本で戻れ。"
            },
            {
              "text": "作業終わりの一服が、一番崩れやすい節目だぞ。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時{{minute}}分の一服か。吸い終わったら、そのまま席だぞ。"
            }
          ],
          "nextNodeId": "al_smoke_choice"
        },
        {
          "id": "al_smoke_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "今、どんな感じだ？",
          "choices": [
            {
              "label": "もうすぐ吸い終わる。戻るつもり",
              "nextNodeId": "al_smoke_back",
              "effects": "reason = タバコ後"
            },
            {
              "label": "気が乗らなくて戻りたくない",
              "nextNodeId": "al_smoke_heavy",
              "effects": "reason = タバコ逃避"
            },
            {
              "label": "2本目にいこうとしてる",
              "nextNodeId": "al_smoke_second",
              "effects": "reason = タバコ2本目"
            },
            {
              "label": "もう10分以上ここにいる",
              "nextNodeId": "al_smoke_long",
              "effects": "reason = タバコ長居"
            }
          ]
        },
        {
          "id": "al_smoke_back",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "smoke_back",
          "text": "",
          "textVariants": [
            {
              "text": "いいね。火を消したら、どこにも寄らずに席まで。"
            },
            {
              "text": "戻ったらスマホは伏せて、画面に作業を出そう。"
            },
            {
              "text": "戻る前に、最初の一個だけ頭の中で決めとこう。"
            }
          ],
          "nextNodeId": "al_smoke_walk"
        },
        {
          "id": "al_smoke_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "戻りたくないのは、席に重い仕事が待ってるからだよね。何が重いのか、戻りながら決めよう。"
            },
            {
              "text": "気が乗るのを待ってたら、もう一本吸うことになるよ。気が乗らないまま戻っていい。"
            },
            {
              "text": "座ってしまえば半分は終わってる。中身は座ってから考えよう。"
            }
          ],
          "nextNodeId": "al_smoke_walk"
        },
        {
          "id": "al_smoke_second",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_second",
          "text": "",
          "textVariants": [
            {
              "text": "2本目は休憩じゃない、逃げだ。",
              "tag": "strong"
            },
            {
              "text": "1本で戻れ。2本目は次の区切りまで取っとけ。"
            },
            {
              "text": "2本目を吸っても、席の仕事は1ミリも減らないぞ。"
            }
          ],
          "nextNodeId": "al_smoke_walk"
        },
        {
          "id": "al_smoke_long",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_long",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時{{minute}}分だ。休憩は終わってる。"
            },
            {
              "text": "長居すると、戻ったあとも頭が戻らない。今切れ。"
            },
            {
              "text": "ここにいる時間が長いほど、席に戻るのが重くなるぞ。"
            }
          ],
          "nextNodeId": "al_smoke_walk"
        },
        {
          "id": "al_smoke_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "火を消して、そのまま席まで歩け。座ったらファイルを1個開く。そこまでで1分だ。",
          "actionTitle": "1分：火を消す → 席に戻る → ファイルを開く",
          "timerSeconds": 60,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "al_mood_gate",
          "retryNodeId": "al_smoke_ng"
        },
        {
          "id": "al_smoke_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "戻れないね。じゃあもう少し小さくしよう。",
          "choices": [
            {
              "label": "自販機で水を買ってから戻る",
              "nextNodeId": "al_smoke_water"
            },
            {
              "label": "とりあえず席に座るだけならできる",
              "nextNodeId": "al_mood_gate"
            },
            {
              "label": "頭が回らない、今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = タバコ後限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "al_smoke_water",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "水を一本買って、飲みながら席まで歩こう。3分あれば十分だよ。",
          "actionTitle": "3分：水を買う → 席に戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ無理",
          "successNodeId": "al_mood_gate",
          "retryNodeId": "al_smoke_ng"
        },
        {
          "id": "al_out_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "外のどこにいる？",
          "choices": [
            {
              "label": "現場・打ち合わせの帰り",
              "nextNodeId": "al_out_site",
              "effects": "reason = 現場帰り"
            },
            {
              "label": "移動中（電車・歩き）",
              "nextNodeId": "al_out_move",
              "effects": "reason = 移動中"
            },
            {
              "label": "店・カフェ・コンビニで止まってる",
              "nextNodeId": "al_out_shop",
              "effects": "reason = 店で停止"
            },
            {
              "label": "車の中で止まってる",
              "nextNodeId": "al_out_car",
              "effects": "reason = 車で停止"
            }
          ]
        },
        {
          "id": "al_out_site",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_site",
          "text": "",
          "textVariants": [
            {
              "text": "現場帰りは崩れやすい節目だ。「ちょっとコーヒー」が1時間コースになるぞ。"
            },
            {
              "text": "外から戻ったら、まず目標を決めろ。座るのはそのあとだ。"
            },
            {
              "text": "現場で見てきたことは、忘れる前にメモ1行。それが戻って最初の一手だ。"
            }
          ],
          "nextNodeId": "al_out_site_choice"
        },
        {
          "id": "al_out_site_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "会社に戻って作業する",
              "nextNodeId": "al_out_return_action",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "現場で問題が出た・宿題をもらった",
              "nextNodeId": "al_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "直帰する",
              "nextNodeId": "al_out_direct",
              "effects": "reason = 直帰",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "寄り道したい（コーヒー・ご飯）",
              "nextNodeId": "al_out_shop"
            }
          ]
        },
        {
          "id": "al_out_direct",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "out_direct",
          "text": "",
          "textVariants": [
            {
              "text": "直帰でいい。その代わり、現場のメモと明日の最初の一手だけ、今残しておこう。"
            },
            {
              "text": "直帰した日は、家で仕事を開かない。そこまでがセットだよ。"
            }
          ],
          "nextNodeId": "al_out_direct_memo"
        },
        {
          "id": "al_out_direct_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "現場で見たことと、明日の最初の1手。1行ずつでいいよ。",
          "actionTitle": "2分：現場メモと明日の1手を1行ずつ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま帰る）",
          "successNodeId": "al_home_routine",
          "retryNodeId": "al_home_routine"
        },
        {
          "id": "al_out_move",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_move",
          "text": "",
          "textVariants": [
            {
              "text": "移動中は、着いて最初にやる一個を決める時間にしよう。"
            },
            {
              "text": "スマホを見るなら、今日のやることだけ見よう。"
            },
            {
              "text": "着いたら、座る前にファイルを開く。それだけ決めとこう。"
            }
          ],
          "nextNodeId": "al_mood_gate"
        },
        {
          "id": "al_out_shop",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_shop",
          "text": "",
          "textVariants": [
            {
              "text": "買ったら出ろ。座ったら1時間コースだ。"
            },
            {
              "text": "買うのは缶コーヒー1本。それで切り上げる。"
            },
            {
              "text": "中途半端に食べると眠くなるぞ。ちゃんと食べるなら時間を決めろ。"
            }
          ],
          "nextNodeId": "al_out_shop_action"
        },
        {
          "id": "al_out_shop_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "1分で会計して、店を出ろ。",
          "actionTitle": "1分：会計して店を出る",
          "timerSeconds": 60,
          "successLabel": "✓ 店を出た",
          "retryLabel": "ご飯をちゃんと食べる（時間を決める）",
          "successNodeId": "al_out_return_action",
          "retryNodeId": "al_out_meal"
        },
        {
          "id": "al_out_meal",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "食べるならちゃんと食べよう。何分にする？",
          "choices": [
            {
              "label": "20分で食べて戻る",
              "nextNodeId": "al_out_meal_end",
              "effects": "mealTime = 20分"
            },
            {
              "label": "30分で食べて戻る",
              "nextNodeId": "al_out_meal_end",
              "effects": "mealTime = 30分"
            }
          ]
        },
        {
          "id": "al_out_meal_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{mealTime}}で食べて、そのまま戻ろう。食べたあと座り込むと眠くなるから、食べ終わったらすぐ立ってね。",
          "actionTitle": "{{mealTime}}で食べる → すぐ立って戻る",
          "timerMinutes": 20,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "al_out_car",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_car",
          "text": "",
          "textVariants": [
            {
              "text": "車は寝る場所でも休む場所でもない。移動する道具だ。",
              "tag": "strong"
            },
            {
              "text": "車の中でスマホを見てると、気づいたら暗くなってるぞ。"
            },
            {
              "text": "エンジンをかけるか、降りるか。どっちかを今やれ。"
            }
          ],
          "nextNodeId": "al_out_car_choice"
        },
        {
          "id": "al_out_car_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "どうする？",
          "choices": [
            {
              "label": "会社に戻る",
              "nextNodeId": "al_out_return_action"
            },
            {
              "label": "家に帰る",
              "nextNodeId": "al_out_direct",
              "effects": "reason = 車から帰宅",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "眠くて運転が不安",
              "nextNodeId": "al_out_car_nap"
            }
          ]
        },
        {
          "id": "al_out_car_nap",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "眠いまま運転はしないで。アラームを15分後にかけて、目を閉じよう。起きたら水を飲んで、そのまま出発ね。",
          "actionTitle": "15分だけ仮眠 → 水 → 出発",
          "timerMinutes": 15
        },
        {
          "id": "al_out_return_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "戻るぞ。着いたら座る前にファイルを開く。まずは歩き出す（エンジンをかける）だけだ。",
          "actionTitle": "1分：歩き出す／エンジンをかける",
          "timerSeconds": 60,
          "successLabel": "✓ 動き出した",
          "retryLabel": "まだ動けない",
          "successNodeId": "al_mood_gate",
          "retryNodeId": "al_mood_gate"
        },
        {
          "id": "al_load_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "仕事、今どんな状況？ いちばん近いのを選んで。",
          "choices": [
            {
              "label": "かなり山積み放置状態。優先順位喪失",
              "nextNodeId": "al_task_open",
              "effects": "load = tasks, loadLabel = 山積み放置・優先順位喪失"
            },
            {
              "label": "問題・トラブルが山積みで手が止まってる",
              "nextNodeId": "al_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "締切を過ぎてるものがある",
              "nextNodeId": "al_over_open",
              "effects": "load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "締切が近いのに「まだいける」と思ってる",
              "nextNodeId": "al_near_open",
              "effects": "load = near, loadLabel = 締切が近い"
            },
            {
              "label": "泊まりで作業中・泊まりそう",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "load = stay, loadLabel = 泊まりそう",
              "showIf": "hour >= 21 || hour < 6"
            },
            {
              "label": "詰まってはない。ただ気が乗らない",
              "nextNodeId": "al_start",
              "effects": "load = none, loadLabel = なんとなく気が乗らない"
            }
          ]
        },
        {
          "id": "al_task_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_open",
          "text": "",
          "textVariants": [
            {
              "text": "山積みなのはわかった。でも片付くのは、いつも1個ずつだ。"
            },
            {
              "text": "全部見てるから動けないんだ。見るのは1個だけでいい。"
            },
            {
              "text": "山が高いほど、早く1個目に手をつけたほうが勝つ。"
            },
            {
              "text": "山積みの日に限って、関係ないことをしたくなる。知ってるよな。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時で山積みか。今から全部は無理だ。だから1個だけやる。"
            },
            {
              "text": "山を眺めてる時間が一番山を高くする。1個選べ。"
            },
            "優先順位が飛んでるなら、基準を一個だけ決めて選べばいい。全部の順番はいらない。"
          ],
          "nextNodeId": "al_task_route"
        },
        {
          "id": "al_task_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "山積み：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "al_task_night"
            }
          ],
          "fallbackNodeId": "al_task_pick"
        },
        {
          "id": "al_task_night",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_night",
          "text": "",
          "textVariants": [
            {
              "text": "この時間に山を崩しきるのは無理だ。今夜やるのは1個だけ。あとは明日の朝に回す。"
            },
            {
              "text": "山積みの夜ほど泊まりたくなる。でも泊まっても山は減らないぞ。"
            }
          ],
          "nextNodeId": "al_task_pick"
        },
        {
          "id": "al_task_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "山の中から1個だけ選ぶなら、どれ？",
          "choices": [
            {
              "label": "締切が一番近いもの",
              "nextNodeId": "al_task_stage",
              "effects": "microStep = 締切が一番近いファイルを開く"
            },
            {
              "label": "誰かが返事を待ってるもの",
              "nextNodeId": "al_back_time",
              "effects": "microStep = 待たれてる件のメールかファイルを開く"
            },
            {
              "label": "5分で終わる小さいもの（返信・確認）",
              "nextNodeId": "al_task_quick",
              "effects": "microStep = 5分で終わる1件を片付ける"
            },
            {
              "label": "選べない・全部気になる",
              "nextNodeId": "al_task_list"
            }
          ]
        },
        {
          "id": "al_task_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "頭の中にあるのを全部、紙かメモに書き出そう。2分だけ。順番はあとで決めるから、とにかく出す。",
          "actionTitle": "2分：やることを全部書き出す",
          "timerSeconds": 120,
          "successLabel": "✓ 書き出した",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "al_task_pick2",
          "retryNodeId": "al_task_pick2"
        },
        {
          "id": "al_task_pick2",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "書き出したね。その中で、締切が一番近いのに印をつけて。それが今の1個だよ。",
          "choices": [
            {
              "label": "印をつけた",
              "nextNodeId": "al_back_time",
              "effects": "microStep = 印をつけた1個のファイルを開く"
            },
            {
              "label": "締切がどれも分からない",
              "nextNodeId": "al_task_unknown",
              "effects": "microStep = 一番大きい案件の締切を確認する"
            }
          ]
        },
        {
          "id": "al_task_unknown",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "task_unknown",
          "text": "",
          "textVariants": [
            {
              "text": "締切が分からないのが一番危ない。まず一番大きい案件の締切を確認しよう。"
            },
            {
              "text": "締切が分からないまま進めると、全部が「まだいける」に見えちゃうよ。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_task_quick",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_quick",
          "text": "",
          "textVariants": [
            {
              "text": "小さいのから片付けるのはアリだ。ただし1件だけな。2件目に行ったら逃げだぞ。"
            },
            {
              "text": "5分で終わるやつで勢いをつけろ。終わったらすぐ重いのに行く。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_prob_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_open",
          "text": "",
          "textVariants": [
            {
              "text": "問題が山積みだと、全部いっぺんに見ちゃって固まるよね。見るのは目の前の1個だけ。"
            },
            {
              "text": "問題は、手をつけた順にしか減らない。考えてる間は1個も減らないよ。"
            },
            {
              "text": "全部を解決しなくていい。今日は目の前の1個を前に進めるだけ。"
            },
            {
              "text": "とにかく目の前。遠くの問題は、今は見ない。",
              "tag": "strong"
            },
            {
              "text": "{{timeLabel}}に問題だらけだと、頭が全部持っていかれるよね。目の前の1個だけ拾おう。"
            }
          ],
          "nextNodeId": "al_prob_pick"
        },
        {
          "id": "al_prob_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "いちばん目の前にある問題はどれ？",
          "choices": [
            {
              "label": "誰かに返事・確認を待たれてる",
              "nextNodeId": "al_prob_reply",
              "effects": "microStep = 確認して何時までに返すか一報を送る"
            },
            {
              "label": "ミス・手戻りが見つかった",
              "nextNodeId": "al_prob_mistake",
              "effects": "microStep = ミス箇所に印をつけて直す範囲を1行で書く"
            },
            {
              "label": "上司・相手と揉めてて頭から離れない",
              "nextNodeId": "al_prob_conflict",
              "effects": "microStep = 言いたいことをメモに1行書いて閉じる"
            },
            {
              "label": "相手の返事待ちで進められない",
              "nextNodeId": "al_prob_waiting",
              "effects": "microStep = 返事待ちの間にできる別の1個を開く"
            },
            {
              "label": "何が問題なのか整理できてない",
              "nextNodeId": "al_prob_list"
            }
          ]
        },
        {
          "id": "al_prob_reply",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_reply",
          "text": "",
          "textVariants": [
            {
              "text": "返事は完璧じゃなくていい。まず『受け取りました、何時までに返します』だけ送ろう。"
            },
            {
              "text": "待たせてる時間が長いほど、返しにくくなる。一報だけでも先に。"
            },
            {
              "text": "中身はあとでいい。相手が知りたいのは、いつ返ってくるかだよ。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_prob_mistake",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_mistake",
          "text": "",
          "textVariants": [
            {
              "text": "ミスは見つかった時点で半分直ってる。隠すと倍になるぞ。"
            },
            {
              "text": "直す範囲を先に決めろ。全部やり直す必要はない。"
            },
            {
              "text": "落ち込むのはあとでいい。今は印をつけるだけだ。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_prob_conflict",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_conflict",
          "text": "",
          "textVariants": [
            {
              "text": "揉めてることが頭から離れないの、しんどいよね。言いたいことはメモに1行書いて、いったん閉じよう。"
            },
            {
              "text": "前にもあったよね、メモに1行書いて作業に戻ったら落ち着いたこと。今回もそれでいこう。"
            },
            {
              "text": "相手の言い分を今ここで整理しなくていいよ。手を動かしてるうちに、頭も落ち着くから。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_prob_waiting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_waiting",
          "text": "",
          "textVariants": [
            {
              "text": "待ってる間に止まるのが一番もったいない。返事が来たらすぐ動けるように、別の1個を進めよう。"
            },
            {
              "text": "催促が必要なら、一行で送っておこう。それで手は空くよ。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_prob_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "問題を全部、1行ずつ書き出そう。2分だけ。書いたら、今日中に動かさないとまずいもの1個に印をつけて。",
          "actionTitle": "2分：問題を全部書き出す → 1個に印",
          "timerSeconds": 120,
          "successLabel": "✓ 印をつけた",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "al_prob_pick",
          "retryNodeId": "al_prob_pick"
        },
        {
          "id": "al_over_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_open",
          "text": "",
          "textVariants": [
            {
              "text": "締切はもう過ぎてる。今は遅れを嘆く時間じゃない。「いつ出すか」を決める時間だ。"
            },
            {
              "text": "過ぎた締切は戻らない。でも、ここからの遅れは止められる。"
            },
            {
              "text": "遅れてるときほど、関係ないことをしたくなる。今はそれ一本だ。",
              "tag": "strong"
            },
            {
              "text": "「まだ大丈夫」は締切前の言葉だ。もう過ぎてるぞ。"
            },
            {
              "text": "{{timeLabel}}の時点で締切超過か。なら今日の残り時間は、全部それに使う。"
            },
            {
              "text": "遅れてる仕事があるのに、別のことをしてる余裕はないぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_over_contact"
        },
        {
          "id": "al_over_contact",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "遅れてること、相手に伝えてる？",
          "choices": [
            {
              "label": "伝えてない",
              "nextNodeId": "al_over_tell",
              "effects": "reason = 締切超過_未連絡"
            },
            {
              "label": "催促が来てる",
              "nextNodeId": "al_over_tell",
              "effects": "reason = 締切超過_催促あり"
            },
            {
              "label": "伝えてあって、新しい期限がある",
              "nextNodeId": "al_over_keep",
              "effects": "reason = 締切超過_再期限"
            }
          ]
        },
        {
          "id": "al_over_tell",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_tell",
          "text": "",
          "textVariants": [
            {
              "text": "まず一報だ。言い訳はいらない。何時に出すかだけ言え。"
            },
            {
              "text": "黙ってる時間が一番信用をなくす。遅れてるなら、今すぐ伝えろ。"
            },
            {
              "text": "謝るのは一行でいい。大事なのは、次に出す時刻だ。"
            }
          ],
          "nextNodeId": "al_over_promise"
        },
        {
          "id": "al_over_promise",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "何時に出すって伝える？ 守れる時刻にしよう。",
          "choices": [
            {
              "label": "今日の◯時（時刻を打ち込む）",
              "nextNodeId": "al_over_promise_today",
              "showIf": "hour >= 5 && hour < 21"
            },
            {
              "label": "明日の◯時（時刻を打ち込む）",
              "nextNodeId": "al_over_promise_tmr"
            },
            {
              "label": "明日の朝10時",
              "nextNodeId": "al_over_send",
              "effects": "promiseTime = 明日の10時"
            },
            {
              "label": "明日中",
              "nextNodeId": "al_over_send",
              "effects": "promiseTime = 明日中"
            }
          ]
        },
        {
          "id": "al_over_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "『遅れて申し訳ありません。{{promiseTime}}までにお送りします』。この一行だけ送ろう。",
          "actionTitle": "3分：遅延の一報を送る（{{promiseTime}}まで）",
          "timerSeconds": 180,
          "successLabel": "✓ 送った",
          "retryLabel": "送るのが怖い",
          "successNodeId": "al_over_stage",
          "retryNodeId": "al_over_scared"
        },
        {
          "id": "al_over_scared",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "送るの、怖いよね。でも送らないままのほうが、ずっと重くなっていくよ。下書きだけ作って、送るのは5分後でもいい。どうする？",
          "choices": [
            {
              "label": "やっぱり送る",
              "nextNodeId": "al_over_send"
            },
            {
              "label": "先に上司に相談する",
              "nextNodeId": "al_over_boss"
            },
            {
              "label": "送らずに、まず作業を進める",
              "nextNodeId": "al_over_stage"
            }
          ]
        },
        {
          "id": "al_over_boss",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "上司に一言だけ。『◯◯が遅れています。出せる時刻と業務量の調整を相談させてください』。お願いじゃなくて、調整の相談でいいんだよ。",
          "actionTitle": "3分：上司に調整の相談を送る",
          "timerSeconds": 180,
          "successLabel": "✓ 送った・話した",
          "retryLabel": "あとで（先に作業）",
          "successNodeId": "al_over_stage",
          "retryNodeId": "al_over_stage"
        },
        {
          "id": "al_over_keep",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "その新しい期限、本当に守れる？ 感覚じゃなくて、残りの作業で考えよう。",
          "choices": [
            {
              "label": "守れる",
              "nextNodeId": "al_over_stage"
            },
            {
              "label": "正直あやしい",
              "nextNodeId": "al_over_risky"
            },
            {
              "label": "期限がいつだったか曖昧",
              "nextNodeId": "al_over_check",
              "effects": "microStep = メールを開いて新しい期限を確認する"
            }
          ]
        },
        {
          "id": "al_over_risky",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_risky",
          "text": "",
          "textVariants": [
            {
              "text": "あやしいなら、分かった今のうちに言え。当日に言うのが一番まずい。"
            },
            {
              "text": "削れる範囲を決めて、上司に調整を相談だ。一人で抱えるな。"
            }
          ],
          "nextNodeId": "al_over_boss"
        },
        {
          "id": "al_over_check",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_check",
          "text": "",
          "textVariants": [
            {
              "text": "まず期限を確認しよう。メールを1通見るだけでいいよ。"
            },
            {
              "text": "期限が曖昧なままだと、また「まだいける」になっちゃう。今確かめよう。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_over_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "al_over_route",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "ベース・形はできてる",
              "nextNodeId": "al_over_route",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "al_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            },
            {
              "label": "ほぼ完成、出すだけ",
              "nextNodeId": "al_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            }
          ]
        },
        {
          "id": "al_over_finish",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_finish",
          "text": "",
          "textVariants": [
            {
              "text": "仕上げは軽く見ないで。文字入れと印刷だけで4時間以上かかったこと、あったよね。"
            },
            {
              "text": "仕上げまで来てるなら、出せる形まであと少し。でも時間は多めに見ておこう。"
            }
          ],
          "nextNodeId": "al_over_route"
        },
        {
          "id": "al_over_submit",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_submit",
          "text": "",
          "textVariants": [
            {
              "text": "出すだけなら今出せ。完璧にしてから、は無しだ。",
              "tag": "strong"
            },
            {
              "text": "直したい所はあとで差し替えればいい。まず出す。"
            },
            {
              "text": "出せる状態のものを抱えてるのが一番もったいないぞ。"
            }
          ],
          "nextNodeId": "al_over_route"
        },
        {
          "id": "al_over_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "締切：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "al_over_night"
            }
          ],
          "fallbackNodeId": "al_back_time"
        },
        {
          "id": "al_over_night",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "{{hour}}時だ。締切を過ぎてても、ダラダラ居残って片付けるのは無しだ。どうする？",
          "choices": [
            {
              "label": "あと1時間だけやって、出せる所まで出す",
              "nextNodeId": "al_back_action",
              "effects": "nextCheckpoint = 1時間後",
              "showIf": "hour >= 21 && hour < 23"
            },
            {
              "label": "明日の朝何時に出すか決めて、今日は出る",
              "nextNodeId": "al_over_morning"
            },
            {
              "label": "今日は泊まってでもやる",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "reason = 締切超過で社泊検討"
            }
          ]
        },
        {
          "id": "al_over_morning",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日、何時に出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00",
          "nextNodeId": "al_over_morning_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "al_over_morning_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日の最初の1手と『{{promiseTime}}に出す』を、メモに1行。相手にも同じ時刻を伝えておこう。",
          "actionTitle": "2分：明日の1手と提出時刻をメモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた → 撤収へ",
          "retryLabel": "書けない（撤収へ）",
          "successNodeId": "work_avoidance/sc_pack_up",
          "retryNodeId": "work_avoidance/sc_pack_up"
        },
        {
          "id": "al_near_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_open",
          "text": "",
          "textVariants": [
            {
              "text": "「まだいける」は判断じゃなくて、止まる合図だよ。"
            },
            {
              "text": "締切まで1〜2日あると感じた瞬間に止まる。夏休みの宿題と同じパターンだね。"
            },
            {
              "text": "間に合うかどうかは、感覚じゃなくて時間を足して決めよう。"
            },
            {
              "text": "「明日やれば間に合う」って、前にも言ってなかった？",
              "tag": "strong"
            },
            {
              "text": "「まだいける」と思った日の夜に、毎回慌ててない？ 今日のうちに一歩でも。"
            }
          ],
          "nextNodeId": "al_near_stage"
        },
        {
          "id": "al_near_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "al_near_zero",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "形はできてる",
              "nextNodeId": "al_near_mid",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "al_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            }
          ]
        },
        {
          "id": "al_near_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_zero",
          "text": "",
          "textVariants": [
            {
              "text": "手つかずなら、もう余裕はない。図面1枚、資料整理から印刷まで8時間はかかるぞ。"
            },
            {
              "text": "「2、3時間で終わる」は、終わらない合図だ。今日始めろ。",
              "tag": "strong"
            },
            {
              "text": "余裕があると思った日から止まってるんだ。今日の1手目を今やれ。"
            }
          ],
          "nextNodeId": "al_over_route"
        },
        {
          "id": "al_near_mid",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "near_mid",
          "text": "",
          "textVariants": [
            {
              "text": "形ができてるなら、今日は文字入れに入るところまで進めよう。そこまで行けば、明日崩れても立て直せるよ。"
            },
            {
              "text": "一番重い工程はまだ先だよ。今日のうちに一歩でも近づこう。"
            }
          ],
          "nextNodeId": "al_over_route"
        },
        {
          "id": "al_back_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "+25分,+1時間,17:00,19:00,21:00,23:00",
          "nextNodeId": "al_back_pace",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "al_back_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで。まず30秒、『{{microStep}}』だけやれ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "al_back_praise",
          "retryNodeId": "al_back_ng"
        },
        {
          "id": "al_back_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "back_praise",
          "text": "",
          "textVariants": [
            {
              "text": "戻れたね。山はこうやって1個ずつ低くなるよ。"
            },
            {
              "text": "ほら、手が動いた。そのまま{{nextCheckpoint}}まで行こう。"
            },
            {
              "text": "1個目に触れたなら、もう止まってないよ。"
            },
            {
              "text": "いいね。この1個が終わったら、次の1個を選べばいい。"
            },
            {
              "text": "{{loadLabel}}でも、1個目は動いた。それが全部だよ。"
            },
            {
              "text": "{{placeLabel}}から戻ってこれたね。そのまま{{nextCheckpoint}}まで。"
            }
          ],
          "nextNodeId": "al_back_end"
        },
        {
          "id": "al_back_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで、この1個だけ。25分走ったら一回顔を上げて、終わってたら次の1個、終わってなければそのまま続けよう。",
          "actionTitle": "25分集中：{{microStep}}（{{nextCheckpoint}}まで）",
          "timerMinutes": 25,
          "closingText": "{{nextCheckpoint}}に一回顔を上げよう。それまではこの1個だけ見てればいい。"
        },
        {
          "id": "al_back_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "止まっちゃったね。もう1段だけ小さくしよう。",
          "choices": [
            {
              "label": "ファイルを開いて眺めるだけ",
              "nextNodeId": "al_back_mini"
            },
            {
              "label": "3分だけ席を立って戻る",
              "nextNodeId": "al_back_walk"
            },
            {
              "label": "やっぱり別の1個にする",
              "nextNodeId": "al_task_pick"
            },
            {
              "label": "今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 作業復帰で限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "al_back_mini",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "それだけで大丈夫。10秒だけ、ファイルを開いて眺めよう。",
          "actionTitle": "10秒だけ：ファイルを開いて眺める",
          "timerSeconds": 10,
          "successLabel": "✓ 開いた",
          "retryLabel": "まだ無理",
          "successNodeId": "al_back_praise",
          "retryNodeId": "al_back_walk"
        },
        {
          "id": "al_back_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "3分だけ席を立て。一周して、水を一口、座ったらファイルを開く。",
          "actionTitle": "3分：一周 → 水 → 座ってファイルを開く",
          "timerSeconds": 180,
          "successLabel": "✓ 戻って開いた",
          "retryLabel": "まだ動けない",
          "successNodeId": "al_back_praise",
          "retryNodeId": "al_back_route"
        },
        {
          "id": "al_back_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰未達：時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "work_avoidance/sc_pack_up"
            }
          ],
          "fallbackNodeId": "al_back_mini"
        },
        {
          "id": "al_entry",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "入口：前回のエンディング記憶チェック",
          "rules": [
            {
              "when": "lastEnding ~= 25分集中 && minsSinceLastRun >= 0 && minsSinceLastRun <= 90",
              "nextNodeId": "al_cont_focus"
            },
            {
              "when": "lastEnding ~= 家を出る && minsSinceLastRun >= 0 && minsSinceLastRun <= 180 && hour >= 5 && hour < 15",
              "nextNodeId": "al_cont_leave"
            },
            {
              "when": "lastEnding ~= 撤収完了 && hour >= 6 && hour < 12 && minsSinceLastRun >= 300",
              "nextNodeId": "al_cont_after_packup"
            }
          ],
          "fallbackNodeId": "al_loc"
        },
        {
          "id": "al_cont_focus",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "おかえり。さっきの25分（{{lastEnding}}）、どうだった？",
          "choices": [
            {
              "label": "終わった。次の1個に行く",
              "nextNodeId": "al_task_pick",
              "effects": "place = desk, placeLabel = 会社のデスク, load = tasks, loadLabel = やることが山積み"
            },
            {
              "label": "途中。もう1区切り続ける",
              "nextNodeId": "al_back_time",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "止まってた",
              "nextNodeId": "al_back_ng",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "場所が変わった（タバコ・外・家）",
              "nextNodeId": "al_loc"
            }
          ]
        },
        {
          "id": "al_cont_leave",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "さっき『{{lastEnding}}』って決めたよね。家、出られた？",
          "choices": [
            {
              "label": "会社に着いた",
              "nextNodeId": "al_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "移動中",
              "nextNodeId": "al_out_move",
              "effects": "place = outside, placeLabel = 外"
            },
            {
              "label": "まだ家にいる",
              "nextNodeId": "al_home_before_late",
              "effects": "place = home, placeLabel = 家, homeState = before_work"
            }
          ]
        },
        {
          "id": "al_cont_after_packup",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "cont_after_packup",
          "text": "",
          "textVariants": [
            {
              "text": "前回はちゃんと撤収して帰れたね。その流れ、今日も続けよう。"
            },
            {
              "text": "昨日は帰れた。今日も定時の線を先に引いておこう。"
            },
            {
              "text": "帰れた次の日は、朝の頭がよく動くよ。今のうちに重いのを1個。"
            }
          ],
          "nextNodeId": "al_loc"
        },
        {
          "id": "al_load_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "仕事状況の前：同日の再訪チェック",
          "rules": [
            {
              "when": "isWeekend == 1 && place == desk && weekendNoted != 1",
              "nextNodeId": "al_load_weekend"
            },
            {
              "when": "todayCount >= 3 && repeatNoted != 1",
              "nextNodeId": "al_load_repeat"
            }
          ],
          "fallbackNodeId": "al_load_check"
        },
        {
          "id": "al_load_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "load_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。毎回同じ所で止まってるなら、やる1個が大きすぎる。"
            },
            {
              "text": "開くたびに場所が変わってないか？ {{placeLabel}}にいる理由、言えるか？",
              "tag": "strong"
            },
            {
              "text": "回数は責めない。でも今回は、選んだら必ず30秒動かせ。"
            }
          ],
          "nextNodeId": "al_load_check",
          "effects": "repeatNoted = 1"
        },
        {
          "id": "al_back_pace",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰：タップのテンポ判定",
          "rules": [
            {
              "when": "rushCount >= 3",
              "nextNodeId": "al_back_rush"
            },
            {
              "when": "hesitationCount >= 3",
              "nextNodeId": "al_back_slow"
            }
          ],
          "fallbackNodeId": "al_back_action"
        },
        {
          "id": "al_back_rush",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_rush",
          "text": "",
          "textVariants": [
            {
              "text": "選ぶのがすごく速いね。読まずに押してない？ 一回だけ深呼吸してから始めよう。"
            },
            {
              "text": "焦ってるときほど、最初の30秒はゆっくりでいいよ。"
            }
          ],
          "nextNodeId": "al_back_action"
        },
        {
          "id": "al_back_slow",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_slow",
          "text": "",
          "textVariants": [
            {
              "text": "ここまで何回か迷ったね。迷うのは、やる1個がまだ大きいから。もっと小さく始めよう。"
            },
            {
              "text": "迷った分は取り返せる。今から30秒だけ、考えずに手を動かそう。"
            }
          ],
          "nextNodeId": "al_back_action",
          "effects": "microStep = 画面を開いて最初の1か所だけ触る"
        },
        {
          "id": "al_desk_mood",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "席で今、どんな感じ？",
          "choices": [
            {
              "label": "なんとなく気が進まない",
              "nextNodeId": "al_mood_gate"
            },
            {
              "label": "眠くてぼーっとする",
              "nextNodeId": "al_desk_food",
              "effects": "fatigue += 3"
            },
            {
              "label": "疲れが蓄積して集中できない",
              "nextNodeId": "al_desk_tired",
              "effects": "fatigue += 3"
            },
            {
              "label": "電話・打ち合わせが終わったところ",
              "nextNodeId": "al_desk_after_meeting"
            },
            {
              "label": "外部ストレスがメンタルを支配している",
              "nextNodeId": "al_desk_stress",
              "effects": "load = problems, loadLabel = 外部ストレス, stress += 3"
            }
          ]
        },
        {
          "id": "al_desk_food",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_food",
          "text": "",
          "textVariants": [
            {
              "text": "眠いまま座って粘ると、そのまま寝るぞ。一回立て。"
            },
            {
              "text": "立って3分作業しろ。立ったままでも画面は見られる。"
            },
            {
              "text": "ぼーっとしたまま、気づいたら夜になってる。その入口に立ってるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_desk_food_act"
        },
        {
          "id": "al_desk_food_act",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "顔を洗って、水を一杯。戻ったら立ったまま1分だけ画面を見ろ。",
          "actionTitle": "3分：顔を洗う → 水 → 立ったまま画面",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ眠い",
          "successNodeId": "al_mood_gate",
          "retryNodeId": "al_desk_food_nap"
        },
        {
          "id": "al_desk_food_nap",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "眠気が強いね。昼間なら、短い仮眠のほうが早く戻れることもあるよ。",
          "choices": [
            {
              "label": "10分だけ座って目を閉じる（アラーム）",
              "nextNodeId": "al_desk_food_nap_act",
              "showIf": "hour >= 11 && hour < 17"
            },
            {
              "label": "外の空気を吸って3分歩く",
              "nextNodeId": "al_desk_walk"
            }
          ]
        },
        {
          "id": "al_desk_food_nap_act",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "座ったまま10分。アラームを先にかけてね。起きたらすぐ水を飲んで、画面を開こう。",
          "actionTitle": "10分：座って目を閉じる（アラーム必須）",
          "timerSeconds": 600,
          "successLabel": "✓ 起きた",
          "retryLabel": "起きたけどまだぼーっとする",
          "successNodeId": "al_mood_gate",
          "retryNodeId": "al_desk_walk"
        },
        {
          "id": "al_desk_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "外の空気を吸って、3分歩いて戻れ。スマホは置いていけ。",
          "actionTitle": "3分：外の空気 → 歩いて戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "al_mood_gate",
          "retryNodeId": "al_mood_gate"
        },
        {
          "id": "al_desk_tired",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_tired",
          "text": "",
          "textVariants": [
            {
              "text": "集中できないのは、だらけてるからじゃないよ。疲れがたまってるんだね。"
            },
            {
              "text": "ためこんだ疲れは、気合いでは消えないよ。今日は使う力を減らして進もう。"
            },
            {
              "text": "ここまで休まず来たんだね。いつもの半分の力で進めるやり方にしよう。"
            }
          ],
          "nextNodeId": "al_desk_tired_pick"
        },
        {
          "id": "al_desk_tired_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今の体力だと、どれならできそう？",
          "choices": [
            {
              "label": "10分だけ席を離れて休む",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = focus, loadLabel = 疲れの蓄積"
            },
            {
              "label": "頭を使わない軽い作業だけやる",
              "nextNodeId": "al_back_time",
              "effects": "loadLabel = 疲れの蓄積, microStep = 頭を使わない作業を1つだけ片付ける"
            },
            {
              "label": "今日は早めに切り上げて帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 疲れの蓄積",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "何日も疲れが抜けない",
              "nextNodeId": "office_break/bk_v_long",
              "effects": "loadLabel = 疲れの蓄積"
            }
          ]
        },
        {
          "id": "al_desk_stress",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_stress",
          "text": "",
          "textVariants": [
            {
              "text": "外から来たストレスに、頭の中を占領されてるんだね。集中できなくて当たり前だよ。"
            },
            {
              "text": "それはあなたの中から出たものじゃないよ。外から来たものは、いったん外に置こう。"
            },
            {
              "text": "消そうとしなくていいよ。仕事をする間だけ、少し横にどいてもらおう。"
            }
          ],
          "nextNodeId": "al_desk_stress_pick"
        },
        {
          "id": "al_desk_stress_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうするのがいちばん楽になりそう？",
          "choices": [
            {
              "label": "まず吐き出したい",
              "nextNodeId": "office_break/bk_vent_write",
              "effects": "breakMode = vent"
            },
            {
              "label": "1行メモに書いて閉じて、作業に戻る",
              "nextNodeId": "al_back_time",
              "effects": "microStep = 気になることをメモに1行書いて閉じる"
            },
            {
              "label": "10分だけ席を離れたい",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = vent"
            },
            {
              "label": "もう限界に近い",
              "nextNodeId": "office_break/bk_v_limit"
            }
          ]
        },
        {
          "id": "al_desk_after_meeting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_after_meeting",
          "text": "",
          "textVariants": [
            {
              "text": "打ち合わせのあとは、決まったことを忘れる前にメモ1行。それが最初の一手だよ。"
            },
            {
              "text": "電話で決まったことを、図面かメモに反映しよう。熱いうちに。"
            },
            {
              "text": "話したあとは頭が散らばってる。決まったこと1個だけ書き出そう。"
            }
          ],
          "nextNodeId": "al_mood_gate",
          "effects": "microStep = 打ち合わせで決まったことをメモに1行"
        },
        {
          "id": "al_task_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "その1個、今どの工程？ 工程で最初の一手が変わるよ。",
          "choices": [
            {
              "label": "資料整理・図枠の準備",
              "nextNodeId": "al_back_time",
              "effects": "microStep = 資料を開いて今日使う図面を1枚だけ選ぶ"
            },
            {
              "label": "ベース部分の作図",
              "nextNodeId": "al_back_time",
              "effects": "microStep = ベースの線を1本だけ引く"
            },
            {
              "label": "核心部分の作図",
              "nextNodeId": "al_back_time",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・凡例",
              "nextNodeId": "al_task_stage_text",
              "effects": "microStep = 文字を1か所だけ入れる"
            },
            {
              "label": "PDF・印刷・送付",
              "nextNodeId": "al_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            },
            {
              "label": "図面じゃない（書類・メール・見積）",
              "nextNodeId": "al_back_time",
              "effects": "microStep = そのファイルを開いて1行だけ書く"
            }
          ]
        },
        {
          "id": "al_task_stage_text",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_stage_text",
          "text": "",
          "textVariants": [
            {
              "text": "文字入れは軽く見ないで。ここで時間が溶けやすいよ。区切りを短めにしよう。"
            },
            {
              "text": "文字入れは単純作業だから、逆に気が散りやすい。25分ずつ区切ろう。"
            }
          ],
          "nextNodeId": "al_back_time"
        },
        {
          "id": "al_home_must_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_must_open",
          "text": "",
          "textVariants": [
            {
              "text": "わかった。なら綺麗事は無しだ。寝る時刻を締切にして、それまでに終わらせる。"
            },
            {
              "text": "家でやるなら、机でやれ。ソファと布団は無しだ。"
            },
            {
              "text": "家で「ちょっとだけ」は朝までコースだ。終わる線と寝る時刻を先に決めろ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_home_must_bed"
        },
        {
          "id": "al_home_must_bed",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に閉じて寝る？ それが今夜の締切だよ。",
          "choices": [
            {
              "label": "寝る時刻を打ち込む",
              "nextNodeId": "al_home_must_bed_type"
            },
            {
              "label": "寝る時刻はもう過ぎてる。出せる分だけ送って寝る",
              "nextNodeId": "al_home_must_send",
              "effects": "nextCheckpoint = 今すぐ",
              "showIf": "hour >= 1 && hour < 5"
            }
          ]
        },
        {
          "id": "al_home_must_rules",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家のスプリントのルールだ。机に座る、スマホは別の部屋、テレビと動画は消す、風呂は送ったあと。全部やったら押せ。",
          "actionTitle": "1分：机に座る・スマホを別の部屋へ",
          "timerSeconds": 60,
          "successLabel": "✓ 全部やった",
          "retryLabel": "まだ（もう一度）",
          "successNodeId": "al_home_must_go",
          "retryNodeId": "al_home_must_rules"
        },
        {
          "id": "al_home_must_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}まで。25分ずつだ。まず最初の25分、出す分のファイルだけ見ろ。",
          "actionTitle": "25分スプリント（{{nextCheckpoint}}に閉じる）",
          "timerSeconds": 1500,
          "successLabel": "✓ 25分やった",
          "retryLabel": "止まった",
          "successNodeId": "al_home_must_check",
          "retryNodeId": "al_home_must_slip"
        },
        {
          "id": "al_home_must_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "25分おつかれ。どう？",
          "choices": [
            {
              "label": "もう1本いく",
              "nextNodeId": "al_home_must_go"
            },
            {
              "label": "終わった。送る",
              "nextNodeId": "al_home_must_send"
            },
            {
              "label": "{{nextCheckpoint}}になった（時間切れ）",
              "nextNodeId": "al_home_must_send"
            }
          ]
        },
        {
          "id": "al_home_must_slip",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "text": "何に持ってかれた？",
          "choices": [
            {
              "label": "スマホ・動画",
              "nextNodeId": "al_home_must_go",
              "effects": "slipCount += 1"
            },
            {
              "label": "眠い",
              "nextNodeId": "al_home_must_send",
              "effects": "slipCount += 1"
            },
            {
              "label": "横になりたい",
              "nextNodeId": "al_home_must_go",
              "effects": "slipCount += 1"
            }
          ]
        },
        {
          "id": "al_home_must_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "出せる分を送ろう。足りない所は『残りは明日◯時に』と一行添えればいい。送ったら閉じて、風呂と睡眠ね。",
          "actionTitle": "10分：出せる分を送る → 閉じる",
          "timerSeconds": 600,
          "successLabel": "✓ 送った",
          "retryLabel": "送れない（明日朝に回す）",
          "successNodeId": "al_home_routine",
          "retryNodeId": "al_home_overdue_choice"
        },
        {
          "id": "al_load_weekend",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "load_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日に会社に来たんだね。来たなら、やる分を決めて明るいうちに帰ろう。"
            },
            {
              "text": "休日出勤は、ダラダラすると一日が丸ごと消えるよ。終わる時刻を先に決めよう。"
            },
            {
              "text": "休みの日に来て夜までいるのは、平日の延長戦だよ。今日は短期決戦。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "al_load_check",
          "effects": "weekendNoted = 1"
        },
        {
          "id": "al_over_promise_today",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "今日の",
          "presets": "+2時間,17:00,19:00,21:00",
          "nextNodeId": "al_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "今日のの時刻"
        },
        {
          "id": "al_over_promise_tmr",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "明日の",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "al_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "明日のの時刻"
        },
        {
          "id": "al_home_must_bed_type",
          "type": "input",
          "characterId": "rei",
          "text": "何時に閉じる？ 2時より後はナシね。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "0:00,1:00,2:00,+2時間",
          "nextNodeId": "al_home_must_rules",
          "confirmLabel": "この時刻を締切にする",
          "inputLabel": "閉じて寝る時刻"
        },
        {
          "id": "al_mood_gate",
          "type": "condition",
          "rules": [
            {
              "when": "meterDone == 1",
              "nextNodeId": "al_load_route"
            }
          ],
          "fallbackNodeId": "al_mood"
        },
        {
          "id": "al_mood",
          "type": "input",
          "characterId": "mina",
          "text": "今のやる気、ざっくり何%？ 正直でいいよ。",
          "textVariants": [
            "今のやる気、ざっくり何%？ 正直でいいよ。",
            "{{placeLabel}}にいる今、やる気は何%くらい？ 盛らなくていいからね。"
          ],
          "sceneId": "meter_motivation",
          "inputMode": "slider",
          "varName": "motivation",
          "minValue": 0,
          "maxValue": 100,
          "step": 5,
          "unit": "%",
          "defaultValue": 30,
          "inputLabel": "やる気（0%＝ゼロ 〜 100%＝絶好調）",
          "confirmLabel": "これで進む",
          "nextNodeId": "al_mood_route",
          "effects": "meterDone = 1"
        },
        {
          "id": "al_mood_route",
          "type": "condition",
          "rules": [
            {
              "when": "motivation <= 10",
              "nextNodeId": "al_mood_zero"
            },
            {
              "when": "motivation <= 35",
              "nextNodeId": "al_mood_low"
            },
            {
              "when": "motivation >= 70",
              "nextNodeId": "al_mood_high"
            }
          ],
          "fallbackNodeId": "al_mood_mid"
        },
        {
          "id": "al_mood_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
          "textVariants": [
            "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
            "{{motivation}}%でいい。やる気は後からついてくるもんだ。先に状況だ。"
          ],
          "sceneId": "meter_zero",
          "nextNodeId": "al_load_route",
          "effects": "motivationBand = zero"
        },
        {
          "id": "al_mood_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
          "textVariants": [
            "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
            "{{motivation}}%なら上出来。低いときは、やることを小さくすればいいだけだよ。"
          ],
          "sceneId": "meter_low",
          "nextNodeId": "al_load_route",
          "effects": "motivationBand = low"
        },
        {
          "id": "al_mood_mid",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
          "textVariants": [
            "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
            "{{motivation}}%。走り出せる数字だよ。止まってる理由だけ片付けよう。"
          ],
          "sceneId": "meter_mid",
          "nextNodeId": "al_load_route",
          "effects": "motivationBand = mid"
        },
        {
          "id": "al_mood_high",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
          "textVariants": [
            "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
            "{{motivation}}%あるのに止まってるなら、原因は気分じゃなくて段取りだね。見てみよう。"
          ],
          "sceneId": "meter_high",
          "nextNodeId": "al_load_route",
          "effects": "motivationBand = high"
        },
        {
          "id": "al_home_stress",
          "type": "input",
          "characterId": "mina",
          "text": "今日のしんどさ、何%くらい？",
          "textVariants": [
            "今日のしんどさ、何%くらい？",
            "帰ってきた今、しんどさは何%？ 数字にすると見えやすいよ。"
          ],
          "sceneId": "meter_stress",
          "inputMode": "slider",
          "varName": "stressPct",
          "minValue": 0,
          "maxValue": 100,
          "step": 10,
          "unit": "%",
          "defaultValue": 50,
          "inputLabel": "しんどさ（0%＝平気 〜 100%＝限界）",
          "confirmLabel": "これで進む",
          "nextNodeId": "al_home_stress_route",
          "effects": "stressDone = 1"
        },
        {
          "id": "al_home_stress_route",
          "type": "condition",
          "rules": [
            {
              "when": "stressPct >= 80",
              "nextNodeId": "al_home_stress_high"
            },
            {
              "when": "stressPct <= 30",
              "nextNodeId": "al_home_stress_low"
            }
          ],
          "fallbackNodeId": "al_home_stress_mid"
        },
        {
          "id": "al_home_stress_high",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
          "textVariants": [
            "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
            "{{stressPct}}%なら、今夜の仕事は『明日の自分に渡す』だけでいい。"
          ],
          "sceneId": "stress_high",
          "nextNodeId": "al_home_afterwork_choice"
        },
        {
          "id": "al_home_stress_mid",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
          "textVariants": [
            "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
            "{{stressPct}}%か。家にいる間は、減らす方向で過ごそう。"
          ],
          "sceneId": "stress_mid",
          "nextNodeId": "al_home_afterwork_choice"
        },
        {
          "id": "al_home_stress_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
          "textVariants": [
            "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
            "{{stressPct}}%。いい日だったんだね。このまま崩さずに寝よう。"
          ],
          "sceneId": "stress_low",
          "nextNodeId": "al_home_afterwork_choice"
        }
      ]
    },
    {
      "id": "weak_execution",
      "title": "遂行意思薄弱",
      "subtitle": "始められない・途中で手が止まる・終わりが見えないとき",
      "description": "時間帯・再訪・状態（疲労/曖昧さ/ストレス）で言葉と1手を切り替え、30秒・10秒アクションまたは夜の撤収（sc_pack_up）へつなぐシナリオ。",
      "icon": "⚡",
      "accentColor": "#B05A52",
      "defaultBgmId": "bgm_reset",
      "startNodeId": "we_entry",
      "nodes": [
        {
          "id": "we_start",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "時間帯ルーター（遂行意思薄弱）",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "we_open_late",
              "label": "深夜 23〜5時"
            },
            {
              "when": "hour >= 21",
              "nextNodeId": "we_open_21",
              "label": "21〜23時"
            },
            {
              "when": "hour >= 18",
              "nextNodeId": "we_open_evening",
              "label": "18〜21時"
            },
            {
              "when": "hour >= 17",
              "nextNodeId": "we_open_before_close",
              "label": "定時前 17〜18時"
            },
            {
              "when": "hour >= 15",
              "nextNodeId": "we_open_afternoon",
              "label": "15〜17時"
            },
            {
              "when": "hour >= 12",
              "nextNodeId": "we_open_noon",
              "label": "昼明け 12〜15時"
            }
          ],
          "fallbackNodeId": "we_open_morning"
        },
        {
          "id": "we_open_morning",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_open_morning",
          "text": "",
          "textVariants": [
            {
              "text": "朝の「やらなきゃ」は、昼になると「もう午後でいいか」に変わるよ。今のうちに。"
            },
            {
              "text": "午前中に1個終わらせた日は、帰りが早い。最初の1個、今。"
            },
            {
              "text": "今{{hour}}時台。今日一番重いやつ、最初の30秒だけ触ろう。"
            },
            {
              "text": "メールを見る前に、本業のファイルを1個開いとこう。"
            },
            {
              "text": "朝から止まってたら、今日は夜まで止まるよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_route_visit"
        },
        {
          "id": "we_open_noon",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_open_noon",
          "text": "",
          "textVariants": [
            {
              "text": "昼明けは一番エンジンがかかりにくい時間。だから30秒だけでいい。"
            },
            {
              "text": "お昼のあとぼーっとするのは普通。でも15時まで続けたら普通じゃない。"
            },
            {
              "text": "今{{hour}}時。15時になる前に1回動いとこう。"
            },
            {
              "text": "午後の「何時までに何」、決めてないなら今決めよう。"
            }
          ],
          "nextNodeId": "we_route_visit"
        },
        {
          "id": "we_open_afternoon",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "we_open_afternoon",
          "text": "",
          "textVariants": [
            {
              "text": "15時台に止まってるなら、それは疲れじゃなくて逃げだ。",
              "tag": "strong"
            },
            {
              "text": "17時まであと{{hoursTo17}}時間。座ってるだけで終わるぞ。"
            },
            {
              "text": "考えるのはあと。30秒、手だけ動かせ。"
            },
            {
              "text": "「わかってるのに動けない」は頭で解決しない。指で解決する。"
            },
            {
              "text": "今の止まり方のままだと、夜に持ち越しだ。"
            }
          ],
          "nextNodeId": "we_route_visit"
        },
        {
          "id": "we_open_before_close",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "we_open_before_close",
          "text": "",
          "textVariants": [
            {
              "text": "定時まであと少し。今の1手で帰る時間が決まるよ。"
            },
            {
              "text": "定時に1個片付けて帰る。それだけ考えよう。"
            },
            {
              "text": "今から始めれば、まだ普通の時間に帰れる。"
            },
            {
              "text": "定時前に固まるの、何回目？",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_route_visit"
        },
        {
          "id": "we_open_evening",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "we_open_evening",
          "text": "",
          "textVariants": [
            {
              "text": "18時過ぎた。やるなら今、やらないなら撤収だ。"
            },
            {
              "text": "夕飯のあとの「ちょっと休憩」が一番危ない。座ったまま30秒やれ。"
            },
            {
              "text": "19時までに1個。それが今日の目標ラインだ。"
            },
            {
              "text": "残ってるのに手が止まってるのが、一番もったいない。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_route_visit"
        },
        {
          "id": "we_open_21",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "we_open_21",
          "text": "",
          "textVariants": [
            {
              "text": "21時。ここからは「どうしてもやる分」だけだ。それ以外は明日。"
            },
            {
              "text": "今夜やる分を1個だけ決めろ。それが終わったら帰る。"
            },
            {
              "text": "この時間に止まってるなら、答えはだいたい撤収だ。"
            },
            {
              "text": "動けないまま座ってると、泊まりコースだぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_route_visit"
        },
        {
          "id": "we_open_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "we_open_late",
          "text": "",
          "textVariants": [
            {
              "text": "23時過ぎて手が止まってるなら、今日はもう終わりだ。"
            },
            {
              "text": "この時間の「やらなきゃ」は、明日の朝やる方が早い。"
            },
            {
              "text": "今やるのは作業じゃなくて、帰る準備だ。"
            },
            {
              "text": "動けない体で深夜に座り続けても、何も進まない。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_late_choice"
        },
        {
          "id": "we_late_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "明日の朝が締切の作業、ある？",
          "choices": [
            {
              "label": "ある。それだけやる",
              "nextNodeId": "we_action",
              "effects": "reason = 深夜締切; microStep = 締切の作業のファイルを開く"
            },
            {
              "label": "ない",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 深夜撤収"
            }
          ]
        },
        {
          "id": "we_route_visit",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "再訪チェック（遂行意思薄弱）",
          "rules": [
            {
              "when": "minsSinceLastRun >= 0 && minsSinceLastRun <= 45",
              "nextNodeId": "we_relapse",
              "label": "45分以内に再起動"
            },
            {
              "when": "todayCount >= 3",
              "nextNodeId": "we_repeat",
              "label": "今日3回目以上"
            },
            {
              "when": "todayCount == 1 && lastReason != ''",
              "nextNodeId": "we_callback",
              "label": "前回の理由あり"
            }
          ],
          "fallbackNodeId": "we_where"
        },
        {
          "id": "we_relapse",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "we_relapse",
          "text": "",
          "textVariants": [
            {
              "text": "さっきも開いたよな。開くだけで動いた気になってないか？",
              "tag": "strong"
            },
            {
              "text": "また来たってことは、まだ止まってるってことだ。今度こそ30秒。"
            },
            {
              "text": "開いた回数じゃなくて、動いた回数を増やせ。"
            }
          ],
          "nextNodeId": "we_where",
          "preferStrong": true
        },
        {
          "id": "we_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "we_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。回数がもう答えだろ。",
              "tag": "strong"
            },
            {
              "text": "何回開いても、押さなきゃ同じだ。今度は押すところまで行け。"
            },
            {
              "text": "止まるたびに開けてるなら、それはそれでえらい。でも次は動け。"
            }
          ],
          "nextNodeId": "we_where",
          "preferStrong": true
        },
        {
          "id": "we_callback",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_callback",
          "text": "",
          "textVariants": [
            {
              "text": "前は「{{lastReason}}」で止まってたね。今日は同じ所で止まらないようにしよう。"
            },
            {
              "text": "前回の理由は「{{lastReason}}」。今日はそれ、先に潰しとこう。"
            }
          ],
          "nextNodeId": "we_where"
        },
        {
          "id": "we_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "どこで止まってる？",
          "choices": [
            {
              "label": "やることが多すぎて手が出ない",
              "nextNodeId": "we_task_open",
              "effects": "load = tasks"
            },
            {
              "label": "問題が山積みで固まってる",
              "nextNodeId": "we_prob_open",
              "effects": "load = problems"
            },
            {
              "label": "締切を過ぎてるものがある",
              "nextNodeId": "we_over_open",
              "effects": "load = overdue"
            },
            {
              "label": "まだ始められてない",
              "nextNodeId": "we_cant_start",
              "effects": "reason = 始められない; microStep = 対象ファイルを開く"
            },
            {
              "label": "始めたけど途中で手が止まった",
              "nextNodeId": "we_mid_stop",
              "effects": "reason = 途中停止; microStep = 止まった所の続きを1つだけやる"
            },
            {
              "label": "終わりが見えなくて手が出ない",
              "nextNodeId": "we_no_end",
              "effects": "reason = 終わりが見えない; ambiguity += 3; microStep = 今日の分だけ切り出してメモする"
            },
            {
              "label": "何からやるか決まってない",
              "nextNodeId": "we_no_next",
              "effects": "reason = 順番が決まらない; ambiguity += 3"
            },
            {
              "label": "ちゃんとやりたくて止まってる",
              "nextNodeId": "we_perfect",
              "effects": "reason = 完璧主義; stress += 3; microStep = 30点の下書きを出す"
            },
            {
              "label": "頭が重い・疲れてる",
              "nextNodeId": "we_tired",
              "effects": "reason = 疲労; fatigue += 3; microStep = 画面を開いて眺める"
            },
            {
              "label": "もう今日は無理",
              "nextNodeId": "we_giveup",
              "showIf": "hour >= 18 || hour < 5",
              "effects": "reason = 限界"
            }
          ]
        },
        {
          "id": "we_cant_start",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_cant_start",
          "text": "",
          "textVariants": [
            {
              "text": "始める前が一番重い。始めたら半分終わったようなもの。"
            },
            {
              "text": "踏ん切りは待っても来ない。来るのは時計の針だけ。"
            },
            {
              "text": "「やる気が出たらやる」は順番が逆。やったら出るの。"
            },
            {
              "text": "散らかったままでいいから開く。準備が整うのを待たない。"
            }
          ],
          "nextNodeId": "we_route_state"
        },
        {
          "id": "we_mid_stop",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_mid_stop",
          "text": "",
          "textVariants": [
            {
              "text": "途中で止まるのは、次の1手が見えてないだけ。続きの1行だけ見よう。"
            },
            {
              "text": "止まった所に戻るのが一番早い。最初からやり直さなくていい。"
            },
            {
              "text": "手が止まって何分？ 長くなるほど戻りにくくなるよ。"
            },
            {
              "text": "スマホに手が伸びたなら、そこが止まった瞬間。戻すのも今。"
            },
            {
              "text": "「ちょっと休憩」のつもりが、もう休憩の長さじゃないよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_route_state"
        },
        {
          "id": "we_no_end",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "we_no_end",
          "text": "",
          "textVariants": [
            {
              "text": "全部終わらせようとするから止まる。今日の分だけ切り出せ。"
            },
            {
              "text": "終わりが見えないなら、終わりを決めろ。「何時まで」でいい。"
            },
            {
              "text": "山全体を見るな。目の前の1枚だけ見ろ。"
            }
          ],
          "nextNodeId": "we_route_state"
        },
        {
          "id": "we_no_next",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_no_next",
          "text": "",
          "textVariants": [
            {
              "text": "迷ったら、締切が一番近いやつ。それだけ。"
            },
            {
              "text": "決めるのに5分以上かけない。今目に入ったやつでいい。"
            },
            {
              "text": "リストを眺めてる時間も、作業してない時間だよ。"
            }
          ],
          "nextNodeId": "we_route_state"
        },
        {
          "id": "we_perfect",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "we_perfect",
          "text": "",
          "textVariants": [
            {
              "text": "ちゃんとやりたいのは分かるよ。でも0点で止まってるより、30点を出した方が前に進む。"
            },
            {
              "text": "最初は雑でいい。直すのは後でできるから。"
            },
            {
              "text": "まだ誰も見てないよ。下書きなんだから気楽に。"
            }
          ],
          "nextNodeId": "we_route_state"
        },
        {
          "id": "we_tired",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "we_tired",
          "text": "",
          "textVariants": [
            {
              "text": "疲れてる時は、一番小さい1手だけでいいよ。画面を開くだけ。"
            },
            {
              "text": "頭が重い日は、考えないでできることから。"
            },
            {
              "text": "疲れてるなら、なおさら早く終わらせて帰ろう。"
            }
          ],
          "nextNodeId": "we_route_state"
        },
        {
          "id": "we_route_state",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "状態変数振り分け（遂行意思薄弱）",
          "rules": [
            {
              "when": "fatigue >= 3",
              "nextNodeId": "we_mini_action",
              "label": "疲労 → 10秒行動"
            },
            {
              "when": "ambiguity >= 3",
              "nextNodeId": "we_decide_first",
              "label": "曖昧 → 先に決める"
            },
            {
              "when": "stress >= 3",
              "nextNodeId": "we_stress",
              "label": "ストレス → ミナ一言"
            }
          ],
          "fallbackNodeId": "we_action"
        },
        {
          "id": "we_decide_first",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "先に決めるのはどっち？",
          "choices": [
            {
              "label": "何時までやるか",
              "nextNodeId": "we_cut_time"
            },
            {
              "label": "一番締切が近いのはどれか",
              "nextNodeId": "we_action",
              "effects": "microStep = 締切が一番近いファイルを開く"
            }
          ]
        },
        {
          "id": "we_cut_time",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？",
          "choices": [
            {
              "label": "30分後まで",
              "nextNodeId": "we_action",
              "effects": "nextCheckpoint = 30分後"
            },
            {
              "label": "1時間後まで",
              "nextNodeId": "we_action",
              "effects": "nextCheckpoint = 1時間後"
            },
            {
              "label": "17時まで",
              "nextNodeId": "we_action",
              "showIf": "hour < 17",
              "effects": "nextCheckpoint = 17時"
            },
            {
              "label": "19時まで",
              "nextNodeId": "we_action",
              "showIf": "hour >= 17 && hour < 19",
              "effects": "nextCheckpoint = 19時"
            },
            {
              "label": "21時まで",
              "nextNodeId": "we_action",
              "showIf": "hour >= 19 && hour < 21",
              "effects": "nextCheckpoint = 21時"
            }
          ]
        },
        {
          "id": "we_stress",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "we_stress",
          "text": "",
          "textVariants": [
            {
              "text": "大丈夫、全部じゃなくていい。最初の30秒だけ一緒にやろう。"
            },
            {
              "text": "焦ってる時ほど、手は小さく動かすのが早いよ。"
            }
          ],
          "nextNodeId": "we_action"
        },
        {
          "id": "we_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "30秒だけだ。やることは『{{microStep}}』だけ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ 触れた・開いた",
          "retryLabel": "まだ指が動かない",
          "successNodeId": "we_praise",
          "retryNodeId": "we_step_down"
        },
        {
          "id": "we_step_down",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "無理に気合い入れなくていいよ。もう1段階だけ下げよう。どれならできそう？",
          "choices": [
            {
              "label": "別の1個に選び直す",
              "nextNodeId": "we_task_pick"
            },
            {
              "label": "マウスに手を置いて画面を見るだけ",
              "nextNodeId": "we_mini_action"
            },
            {
              "label": "立って水を一口飲んでから戻る",
              "nextNodeId": "we_mini_action"
            },
            {
              "label": "席を立って一周して戻る（3分）",
              "nextNodeId": "we_walk_back"
            },
            {
              "label": "今日は会社を出る",
              "nextNodeId": "we_giveup",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "we_mini_action",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "それだけで大丈夫。10秒だけやってみよう。",
          "actionTitle": "10秒だけ：1段階下げた最小アクション",
          "timerSeconds": 10,
          "successLabel": "✓ できた",
          "retryLabel": "まだ動けない",
          "successNodeId": "we_praise",
          "retryNodeId": "we_route_after_mini"
        },
        {
          "id": "we_walk_back",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "席を立って3分だけ歩け。戻ったらすぐ30秒に入るぞ。",
          "actionTitle": "3分だけ：席を立って一周して戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 戻ってきた",
          "retryLabel": "まだ戻れない",
          "successNodeId": "we_action",
          "retryNodeId": "we_where"
        },
        {
          "id": "we_route_after_mini",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "10秒未達後の時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "we_giveup",
              "label": "18時以降・深夜 → 撤収判断"
            }
          ],
          "fallbackNodeId": "we_day_nogo"
        },
        {
          "id": "we_day_nogo",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "we_day_nogo",
          "text": "",
          "textVariants": [
            {
              "text": "昼間に「今日は限界」はまだ早い。定時まではいる時間だ。"
            },
            {
              "text": "動けないなら、作業を小さくする。帰る話はまだしない。"
            },
            {
              "text": "疲れてるなら、休むんじゃなくて3分歩いて戻れ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_walk_back"
        },
        {
          "id": "we_giveup",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "we_giveup",
          "text": "",
          "textVariants": [
            {
              "text": "定時は過ぎてる。出るのもアリだ。ただし決めて出ろ。"
            },
            {
              "text": "ダラダラ残って何も進まないのが一番悪い。やるか帰るか、今決めろ。"
            },
            {
              "text": "今{{hour}}時。帰るなら、明日の最初の1手だけメモして出ろ。"
            }
          ],
          "nextNodeId": "we_giveup_choice"
        },
        {
          "id": "we_giveup_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "どうする？",
          "choices": [
            {
              "label": "1個だけやってから出る",
              "nextNodeId": "we_action"
            },
            {
              "label": "締切を過ぎてるものだけ片付ける",
              "nextNodeId": "we_over_open",
              "effects": "load = overdue"
            },
            {
              "label": "このまま会社を出る",
              "nextNodeId": "work_avoidance/sc_pack_up"
            }
          ]
        },
        {
          "id": "we_praise",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "we_praise",
          "text": "",
          "textVariants": [
            {
              "text": "出れるじゃん。ちゃんと動けたよ。"
            },
            {
              "text": "ほら、0→1は越えたね。"
            },
            {
              "text": "30秒でも動いたなら、今日はゼロじゃないよ。"
            },
            {
              "text": "動けたじゃん。止まってたのが嘘みたい。"
            },
            {
              "text": "ほらね、始めたら手は動くの。"
            },
            {
              "text": "その調子。次の区切りまでこのまま。"
            }
          ],
          "nextNodeId": "we_end_focus"
        },
        {
          "id": "we_end_focus",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "いい滑り出しだね。そのまま5分だけ続けよう。",
          "actionTitle": "5分だけそのまま進める",
          "timerMinutes": 5,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "we_loc",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず、今どこにいる？ 場所によって話が変わるから。",
          "choices": [
            {
              "label": "家にいる",
              "nextNodeId": "we_home_when",
              "effects": "place = home, placeLabel = 家"
            },
            {
              "label": "会社のデスク",
              "nextNodeId": "we_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "タバコ休憩中",
              "nextNodeId": "we_smoke_open",
              "effects": "place = smoke, placeLabel = 喫煙所"
            },
            {
              "label": "外にいる（現場・移動・店・車）",
              "nextNodeId": "we_out_where",
              "effects": "place = outside, placeLabel = 外"
            }
          ]
        },
        {
          "id": "we_home_when",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "家なんだね。今はどのタイミング？",
          "choices": [
            {
              "label": "出社前（これから会社に行く）",
              "nextNodeId": "we_home_before_route",
              "effects": "homeState = before_work",
              "showIf": "hour >= 4 && hour < 16"
            },
            {
              "label": "社泊明けで帰ってきた",
              "nextNodeId": "we_home_afterstay_route",
              "effects": "homeState = after_stay",
              "showIf": "hour >= 5 && hour < 18"
            },
            {
              "label": "仕事が終わって帰ってきた",
              "nextNodeId": "we_home_afterwork_route",
              "effects": "homeState = after_work",
              "showIf": "hour >= 15 || hour < 5"
            },
            {
              "label": "休みの日",
              "nextNodeId": "we_home_holiday",
              "effects": "homeState = holiday"
            }
          ]
        },
        {
          "id": "we_home_before_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "出社前：時間帯判定",
          "rules": [
            {
              "when": "hour >= 11",
              "nextNodeId": "we_home_before_late"
            }
          ],
          "fallbackNodeId": "we_home_before"
        },
        {
          "id": "we_home_before",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before",
          "text": "",
          "textVariants": [
            {
              "text": "家を出るまでが一番重い。出ちゃえば、あとは体が会社に向かってくれるよ。"
            },
            {
              "text": "考えるのは電車の中でいい。今は着替えるだけ。"
            },
            {
              "text": "今{{hour}}時{{minute}}分。何時に家を出るか、先に決めよう。"
            },
            {
              "text": "布団とスマホの近くにいる間は、出発はどんどん遅れていくよ。"
            },
            {
              "text": "{{timeLabel}}の家は、出るのが一番重い場所。だから順番だけ決めよう。"
            }
          ],
          "nextNodeId": "we_home_before_why"
        },
        {
          "id": "we_home_before_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_before_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。ここで出るか出ないかで、今日一日が決まるぞ。",
              "tag": "strong"
            },
            {
              "text": "遅れて行くのは気まずい。でも行かないと、明日はもっと重くなる。今出ろ。"
            },
            {
              "text": "昼までに着けば、午後はまるごと使える。まだ取り返せる時間だ。"
            }
          ],
          "nextNodeId": "we_home_before_why"
        },
        {
          "id": "we_home_before_why",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "出られない理由、いちばん近いのはどれ？",
          "choices": [
            {
              "label": "体が重い・眠い",
              "nextNodeId": "we_home_before_body",
              "effects": "reason = 出社前_眠気"
            },
            {
              "label": "仕事のことを考えると気が重い",
              "nextNodeId": "we_home_before_heavy",
              "effects": "reason = 出社前_気が重い"
            },
            {
              "label": "スマホ・動画・ゲームから離れられない",
              "nextNodeId": "we_home_before_phone",
              "effects": "reason = 出社前_スマホ"
            },
            {
              "label": "準備がまだ（着替え・風呂・ご飯）",
              "nextNodeId": "we_home_before_prep",
              "effects": "reason = 出社前_準備"
            },
            {
              "label": "本当に体調が悪い",
              "nextNodeId": "we_home_sick"
            }
          ]
        },
        {
          "id": "we_home_before_body",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_body",
          "text": "",
          "textVariants": [
            {
              "text": "眠いのは会社に着いても同じ。だったら、着いてから眠いほうがいいよ。"
            },
            {
              "text": "顔を洗って、水を一杯。それだけで体は起きる側に傾くよ。"
            },
            {
              "text": "まず何か口に入れよう。空っぽのままだと頭が動かないから。"
            }
          ],
          "nextNodeId": "we_home_leave_time"
        },
        {
          "id": "we_home_before_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "home_before_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "重いのは会社じゃなくて、残ってる仕事のほうだよね。それは着いてから一個ずつ見よう。"
            },
            {
              "text": "全部を家で考えなくていい。会社でやるのは、最初の一個だけ。"
            },
            {
              "text": "家で決めようとすると、いつまでも出られない。行ってから決めよう。"
            }
          ],
          "nextNodeId": "we_home_leave_time"
        },
        {
          "id": "we_home_before_phone",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_phone",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器から抜いて、カバンに入れろ。見るのは電車の中だ。"
            },
            {
              "text": "画面を伏せろ。続きは今日の夜だ。"
            },
            {
              "text": "その動画、会社に着いてからでも見られる。…見ないけどな。"
            }
          ],
          "nextNodeId": "we_home_leave_time"
        },
        {
          "id": "we_home_before_prep",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_before_prep",
          "text": "",
          "textVariants": [
            {
              "text": "完璧に準備しなくていい。着替えて、カバン持って、出る。それだけ。"
            },
            {
              "text": "ご飯は途中で買えばいい。家で座ると出られなくなるよ。"
            },
            {
              "text": "シャワーは5分。湯船は夜にしよう。"
            }
          ],
          "nextNodeId": "we_home_leave_time"
        },
        {
          "id": "we_home_sick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "本当に体調が悪いなら、休むのも仕事のうち。ただ、黙って休むのは無しね。どうする？",
          "choices": [
            {
              "label": "会社に連絡して休む",
              "nextNodeId": "we_home_sick_end",
              "effects": "reason = 体調不良"
            },
            {
              "label": "少し休んで、午後から行く",
              "nextNodeId": "we_home_sick_pm",
              "effects": "reason = 午後出社"
            },
            {
              "label": "やっぱり行ける",
              "nextNodeId": "we_home_leave_time"
            }
          ]
        },
        {
          "id": "we_home_sick_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "連絡だけ先に入れよう。『体調不良のため本日お休みします』、一行でいいよ。送ったら、横になって大丈夫。",
          "actionTitle": "会社に休みの連絡を入れる → 休む",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "we_home_sick_pm",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出るか、今決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "12:00,13:00,14:00,+1時間",
          "nextNodeId": "we_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "we_home_leave_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "何時に家を出る？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+15分,+30分,+1時間",
          "nextNodeId": "we_home_leave_action",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "we_home_leave_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "まず1分。『着替える』か『カバンを玄関に置く』、どっちか一個だけやれ。",
          "actionTitle": "1分だけ：着替える／カバンを玄関に置く",
          "timerSeconds": 60,
          "successLabel": "✓ できた",
          "retryLabel": "まだ動けない",
          "successNodeId": "we_home_leave_end",
          "retryNodeId": "we_home_leave_ng"
        },
        {
          "id": "we_home_leave_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "動けなかったね。もっと小さくしよう。どれならできそう？",
          "choices": [
            {
              "label": "立って洗面所まで行くだけ",
              "nextNodeId": "we_home_leave_tiny"
            },
            {
              "label": "やっぱり今日は休む（連絡する）",
              "nextNodeId": "we_home_sick_end",
              "effects": "reason = 体調不良"
            }
          ]
        },
        {
          "id": "we_home_leave_tiny",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "それだけで大丈夫。30秒で洗面所まで。顔に水をかけたら戻ってきて。",
          "actionTitle": "30秒：立って洗面所で顔を洗う",
          "timerSeconds": 30,
          "successLabel": "✓ 洗った",
          "retryLabel": "まだ無理",
          "successNodeId": "we_home_leave_action",
          "retryNodeId": "we_home_leave_ng"
        },
        {
          "id": "we_home_leave_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "よし、{{leaveTime}}に家を出よう。会社に着いたら、最初の一個はそこで決めればいい。今は玄関まで。",
          "actionTitle": "{{leaveTime}}に家を出る（着いたら最初の1個）",
          "timerMinutes": 15,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "we_home_afterstay_route",
          "type": "condition",
          "characterId": "mina",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "社泊明け：時間帯判定",
          "rules": [
            {
              "when": "hour >= 13",
              "nextNodeId": "we_home_afterstay_late"
            }
          ],
          "fallbackNodeId": "we_home_afterstay"
        },
        {
          "id": "we_home_afterstay",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterstay",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。泊まったことを責める時間じゃないよ。大事なのは、ここから今日を崩さないこと。"
            },
            {
              "text": "泊まった翌日は、戻りが昼過ぎになって一日が崩れやすい。今それを止めよう。"
            },
            {
              "text": "まず風呂。横になるのはそのあと。順番だけ守ろう。"
            },
            {
              "text": "疲れてるのは当たり前。だからこそ、寝る時間と戻る時間を先に決めよう。"
            }
          ],
          "nextNodeId": "we_home_afterstay_choice"
        },
        {
          "id": "we_home_afterstay_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。泊まった翌日の「ちょっと休憩」が、また夕方まで伸びてるぞ。",
              "tag": "strong"
            },
            {
              "text": "昼過ぎまで家にいると、今日も仕事が夜に回る。いつもと同じ流れだ。"
            },
            {
              "text": "今から戻れば、まだ夕方までは使える。ここが分かれ道だ。"
            }
          ],
          "nextNodeId": "we_home_afterstay_choice"
        },
        {
          "id": "we_home_afterstay_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "仮眠してから会社に戻る",
              "nextNodeId": "we_home_nap_len",
              "effects": "reason = 社泊明け仮眠",
              "showIf": "hour < 15"
            },
            {
              "label": "風呂に入って、そのまま会社に戻る",
              "nextNodeId": "we_home_return_time",
              "effects": "reason = 社泊明け即戻り"
            },
            {
              "label": "今日は家で休む（半休・休み）",
              "nextNodeId": "we_home_rest_day",
              "effects": "reason = 社泊明け休み"
            },
            {
              "label": "ダラダラしてて決められない",
              "nextNodeId": "we_home_afterstay_drift"
            }
          ]
        },
        {
          "id": "we_home_nap_len",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "仮眠は上限を決めてからね。何時間にする？",
          "choices": [
            {
              "label": "1時間",
              "nextNodeId": "we_home_return_time",
              "effects": "napLen = 1時間"
            },
            {
              "label": "2時間",
              "nextNodeId": "we_home_return_time",
              "effects": "napLen = 2時間"
            },
            {
              "label": "3時間（これが上限）",
              "nextNodeId": "we_home_return_time",
              "effects": "napLen = 3時間"
            }
          ]
        },
        {
          "id": "we_home_return_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に家を出て、会社に戻る？",
          "inputMode": "time",
          "varName": "leaveTime",
          "presets": "+30分,11:00,12:00,13:00,14:00,15:00,16:00",
          "nextNodeId": "we_home_alarm",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "we_home_alarm",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "アラームを2回かけろ。{{leaveTime}}の30分前と、{{leaveTime}}ちょうど。かけたら風呂だ。",
          "actionTitle": "アラームを2回セット → 風呂",
          "timerSeconds": 60,
          "successLabel": "✓ かけた",
          "retryLabel": "まだかけてない",
          "successNodeId": "we_home_afterstay_end",
          "retryNodeId": "we_home_afterstay_drift"
        },
        {
          "id": "we_home_afterstay_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{leaveTime}}に家を出る。会社に着いたら、まず最初の一個だけ決めよう。泊まった翌日を、ちゃんと立て直せてるよ。",
          "actionTitle": "風呂 → {{leaveTime}}に家を出る",
          "timerMinutes": 20,
          "closingText": "タイマーが鳴ったら玄関。考えるのは電車の中でいいよ。"
        },
        {
          "id": "we_home_rest_day",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "休むなら、ちゃんと休もう。会社には休むって伝えてある？",
          "choices": [
            {
              "label": "もう伝えてある",
              "nextNodeId": "we_home_rest_end"
            },
            {
              "label": "まだ伝えてない",
              "nextNodeId": "we_home_rest_contact"
            }
          ]
        },
        {
          "id": "we_home_rest_contact",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "『昨日遅くまで作業したため、本日は休み（午後休）をいただきます』。一行でいいから送ろう。",
          "actionTitle": "2分：会社に休みの連絡を送る",
          "timerSeconds": 120,
          "successLabel": "✓ 送った",
          "retryLabel": "やっぱり会社に行く",
          "successNodeId": "we_home_rest_end",
          "retryNodeId": "we_home_return_time"
        },
        {
          "id": "we_home_rest_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は休みの日。仕事のファイルは開かないでね。風呂、ご飯、それから寝よう。明日の最初の一個だけメモしておくと安心だよ。",
          "actionTitle": "風呂 → ご飯 → 早めに寝る（明日の1個だけメモ）",
          "timerMinutes": 10,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "we_home_afterstay_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "home_afterstay_drift",
          "text": "",
          "textVariants": [
            {
              "text": "決めないまま横になったら、起きたら夕方だ。知ってるだろ。",
              "tag": "strong"
            },
            {
              "text": "ダラダラするなら、せめて時刻だけ決めろ。戻るか休むか、それだけだ。"
            },
            {
              "text": "スマホを置いて、時刻を一個決めろ。それで今日は崩れない。"
            }
          ],
          "nextNodeId": "we_home_return_time"
        },
        {
          "id": "we_home_afterwork_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "帰宅後：時間帯判定",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "we_home_night_late"
            }
          ],
          "fallbackNodeId": "we_home_afterwork"
        },
        {
          "id": "we_home_afterwork",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_afterwork",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。ちゃんと家に帰ってこれたね。それだけで今日は合格だよ。"
            },
            {
              "text": "帰ってきたなら、今日の仕事はもう閉店。ここからは家の時間。"
            },
            {
              "text": "家は休む場所。ここで仕事の続きを始めたら、会社に泊まるのと変わらないよ。"
            },
            {
              "text": "{{hour}}時に家にいる。それで今日は十分だよ。"
            }
          ],
          "nextNodeId": "we_home_stress"
        },
        {
          "id": "we_home_night_late",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_night_late",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だね。今からやることは、寝ることだけだよ。"
            },
            {
              "text": "この時間に考えることは、全部明日の朝のほうがうまくいくよ。"
            },
            {
              "text": "帰ってこれてえらい。あとは寝るだけ。"
            }
          ],
          "nextNodeId": "we_home_afterwork_choice"
        },
        {
          "id": "we_home_afterwork_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家で今、何してる？",
          "choices": [
            {
              "label": "仕事の続きをやろうとしてる",
              "nextNodeId": "we_home_work_trap",
              "effects": "reason = 家で仕事"
            },
            {
              "label": "スマホ・動画・アプリでダラダラしてる",
              "nextNodeId": "we_home_drift",
              "effects": "reason = 家でダラダラ"
            },
            {
              "label": "締切を過ぎてる仕事が気になって落ち着かない",
              "nextNodeId": "we_home_overdue",
              "effects": "reason = 家で締切不安"
            },
            {
              "label": "どうしても今夜中に出さないといけない",
              "nextNodeId": "we_home_must_open",
              "effects": "reason = 家で提出必須, load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "明日のことが不安で眠れない",
              "nextNodeId": "we_home_anxious",
              "effects": "reason = 家で不安"
            },
            {
              "label": "帰ってきてそのまま座り込んでる",
              "nextNodeId": "we_home_routine",
              "effects": "reason = 帰宅後停止"
            }
          ]
        },
        {
          "id": "we_home_work_trap",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_work_trap",
          "text": "",
          "textVariants": [
            {
              "text": "家で仕事を始めたら、終わる時間がなくなる。会社に泊まるのと同じだぞ。",
              "tag": "strong"
            },
            {
              "text": "続きは明日の朝イチ。今やるのは、何から始めるかのメモ1行だけだ。"
            },
            {
              "text": "家でやって終わった日、あったか？ ダラダラ伸びて寝落ちしただけだろ。"
            }
          ],
          "nextNodeId": "we_home_memo"
        },
        {
          "id": "we_home_drift",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_drift",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは充電器へ。どうせ充電は必要だろ。"
            },
            {
              "text": "動画は「風呂のあと15分」って決めろ。先に風呂だ。"
            },
            {
              "text": "座ったままスマホを見ると、気づいたら2時間だ。先に風呂。"
            }
          ],
          "nextNodeId": "we_home_routine"
        },
        {
          "id": "we_home_overdue",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_overdue",
          "text": "",
          "textVariants": [
            {
              "text": "締切が気になるのは、ちゃんと気にしてる証拠。でも家でやっても進まないよ。"
            },
            {
              "text": "今できるのは、明日の何時に何を出すか決めることだけ。それで今夜は閉じよう。"
            },
            {
              "text": "夜に焦って開くと、そのまま朝になる。決めるのは時刻だけにしよう。"
            }
          ],
          "nextNodeId": "we_home_overdue_choice"
        },
        {
          "id": "we_home_overdue_choice",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日、何時までに出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "we_home_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "we_home_anxious",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_anxious",
          "text": "",
          "textVariants": [
            {
              "text": "不安は、紙に出すと半分になるよ。頭の中に置いたまま寝ないでね。"
            },
            {
              "text": "明日の最初の一個だけ決まれば、あとは明日の自分が動けるよ。"
            },
            {
              "text": "夜の不安は、実際より大きく見えるもの。朝になったら同じ量でも軽く見えるよ。"
            }
          ],
          "nextNodeId": "we_home_memo"
        },
        {
          "id": "we_home_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "明日の最初の1手だけ、メモに1行書こう。書いたら今日の仕事はおしまい。",
          "actionTitle": "2分：明日の最初の1手を1行メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "we_home_routine",
          "retryNodeId": "we_home_routine"
        },
        {
          "id": "we_home_routine",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_routine",
          "text": "",
          "textVariants": [
            {
              "text": "帰ったら順番だ。帰宅記録、米、充電、風呂。座る前にな。"
            },
            {
              "text": "横になるのは風呂のあとだ。今じゃない。"
            },
            {
              "text": "まず米。それから風呂。考えるのはそのあとでいい。"
            }
          ],
          "nextNodeId": "we_home_routine_end"
        },
        {
          "id": "we_home_routine_end",
          "type": "ending",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "順番にいくぞ：① 帰宅記録・施錠 → ② 米 → ③ Apple Watch と iPhone 充電 → ④ 風呂。横になるのは風呂のあとだ。",
          "actionTitle": "帰宅ルーティン：記録 → 米 → 充電 → 風呂",
          "timerMinutes": 3,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "we_home_holiday",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_holiday",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日だね。今日は休むのが仕事の日だよ。"
            },
            {
              "text": "休みの日に仕事が浮かぶなら、メモに逃がして閉じよう。"
            },
            {
              "text": "休みをちゃんと休めたら、次の平日が軽くなるよ。"
            }
          ],
          "nextNodeId": "we_home_holiday_choice"
        },
        {
          "id": "we_home_holiday_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうなってる？",
          "choices": [
            {
              "label": "仕事が気になって休めない",
              "nextNodeId": "we_home_holiday_memo",
              "effects": "reason = 休日に仕事が気になる"
            },
            {
              "label": "締切を過ぎてて、今日やるしかない",
              "nextNodeId": "we_home_must_open",
              "effects": "reason = 休日に締切超過; load = overdue"
            },
            {
              "label": "ダラダラしてる・アプリをいじってる",
              "nextNodeId": "we_home_holiday_bed",
              "effects": "reason = 休日ダラダラ"
            }
          ]
        },
        {
          "id": "we_home_holiday_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "気になってることを全部メモに書き出そう。2分だけ。書いたら平日の自分に任せる。",
          "actionTitle": "2分：気になってることを全部メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま次へ）",
          "successNodeId": "we_home_holiday_bed",
          "retryNodeId": "we_home_holiday_bed"
        },
        {
          "id": "we_home_holiday_bed",
          "type": "input",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は何時に閉じて寝る？ 先に決めとこう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "23:00,0:00,1:00",
          "nextNodeId": "we_home_holiday_end",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "we_home_holiday_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}になったら閉じて寝よう。それまでは好きに過ごしていいよ。",
          "actionTitle": "{{nextCheckpoint}}まで休む（時間になったら閉じる）",
          "timerMinutes": 5,
          "closingText": "おつかれさま。今日はここで区切れたよ。それで十分。"
        },
        {
          "id": "we_desk_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_open",
          "text": "",
          "textVariants": [
            {
              "text": "席にはいるんだね。座れてるなら、あとは中身の問題だよ。"
            },
            {
              "text": "デスクで気が進まないのは普通。まず、仕事が今どうなってるか見よう。"
            },
            {
              "text": "画面の前にいるなら半分は来てる。何が重いのか、一緒に見よう。"
            },
            {
              "text": "{{timeLabel}}のデスクだね。{{hour}}時{{minute}}分、ここから立て直そう。"
            },
            {
              "text": "席に戻ってこられた時点で、半分は勝ってるよ。"
            }
          ],
          "nextNodeId": "we_desk_mood"
        },
        {
          "id": "we_smoke_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_open",
          "text": "",
          "textVariants": [
            {
              "text": "タバコ休憩か。休憩は流れを切る。戻りが長くなるのは知ってるよな。"
            },
            {
              "text": "吸ってる間に、戻って最初にやる一個を決めとけ。"
            },
            {
              "text": "何本目だ？ 1本で戻れ。"
            },
            {
              "text": "作業終わりの一服が、一番崩れやすい節目だぞ。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時{{minute}}分の一服か。吸い終わったら、そのまま席だぞ。"
            }
          ],
          "nextNodeId": "we_smoke_choice"
        },
        {
          "id": "we_smoke_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "今、どんな感じだ？",
          "choices": [
            {
              "label": "もうすぐ吸い終わる。戻るつもり",
              "nextNodeId": "we_smoke_back",
              "effects": "reason = タバコ後"
            },
            {
              "label": "気が乗らなくて戻りたくない",
              "nextNodeId": "we_smoke_heavy",
              "effects": "reason = タバコ逃避"
            },
            {
              "label": "2本目にいこうとしてる",
              "nextNodeId": "we_smoke_second",
              "effects": "reason = タバコ2本目"
            },
            {
              "label": "もう10分以上ここにいる",
              "nextNodeId": "we_smoke_long",
              "effects": "reason = タバコ長居"
            }
          ]
        },
        {
          "id": "we_smoke_back",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "smoke_back",
          "text": "",
          "textVariants": [
            {
              "text": "いいね。火を消したら、どこにも寄らずに席まで。"
            },
            {
              "text": "戻ったらスマホは伏せて、画面に作業を出そう。"
            },
            {
              "text": "戻る前に、最初の一個だけ頭の中で決めとこう。"
            }
          ],
          "nextNodeId": "we_smoke_walk"
        },
        {
          "id": "we_smoke_heavy",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "戻りたくないのは、席に重い仕事が待ってるからだよね。何が重いのか、戻りながら決めよう。"
            },
            {
              "text": "気が乗るのを待ってたら、もう一本吸うことになるよ。気が乗らないまま戻っていい。"
            },
            {
              "text": "座ってしまえば半分は終わってる。中身は座ってから考えよう。"
            }
          ],
          "nextNodeId": "we_smoke_walk"
        },
        {
          "id": "we_smoke_second",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_second",
          "text": "",
          "textVariants": [
            {
              "text": "2本目は休憩じゃない、逃げだ。",
              "tag": "strong"
            },
            {
              "text": "1本で戻れ。2本目は次の区切りまで取っとけ。"
            },
            {
              "text": "2本目を吸っても、席の仕事は1ミリも減らないぞ。"
            }
          ],
          "nextNodeId": "we_smoke_walk"
        },
        {
          "id": "we_smoke_long",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "smoke_long",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時{{minute}}分だ。休憩は終わってる。"
            },
            {
              "text": "長居すると、戻ったあとも頭が戻らない。今切れ。"
            },
            {
              "text": "ここにいる時間が長いほど、席に戻るのが重くなるぞ。"
            }
          ],
          "nextNodeId": "we_smoke_walk"
        },
        {
          "id": "we_smoke_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "火を消して、そのまま席まで歩け。座ったらファイルを1個開く。そこまでで1分だ。",
          "actionTitle": "1分：火を消す → 席に戻る → ファイルを開く",
          "timerSeconds": 60,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "we_mood_gate",
          "retryNodeId": "we_smoke_ng"
        },
        {
          "id": "we_smoke_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "戻れないね。じゃあもう少し小さくしよう。",
          "choices": [
            {
              "label": "自販機で水を買ってから戻る",
              "nextNodeId": "we_smoke_water"
            },
            {
              "label": "とりあえず席に座るだけならできる",
              "nextNodeId": "we_mood_gate"
            },
            {
              "label": "頭が回らない、今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = タバコ後限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "we_smoke_water",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "水を一本買って、飲みながら席まで歩こう。3分あれば十分だよ。",
          "actionTitle": "3分：水を買う → 席に戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ無理",
          "successNodeId": "we_mood_gate",
          "retryNodeId": "we_smoke_ng"
        },
        {
          "id": "we_out_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "外のどこにいる？",
          "choices": [
            {
              "label": "現場・打ち合わせの帰り",
              "nextNodeId": "we_out_site",
              "effects": "reason = 現場帰り"
            },
            {
              "label": "移動中（電車・歩き）",
              "nextNodeId": "we_out_move",
              "effects": "reason = 移動中"
            },
            {
              "label": "店・カフェ・コンビニで止まってる",
              "nextNodeId": "we_out_shop",
              "effects": "reason = 店で停止"
            },
            {
              "label": "車の中で止まってる",
              "nextNodeId": "we_out_car",
              "effects": "reason = 車で停止"
            }
          ]
        },
        {
          "id": "we_out_site",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_site",
          "text": "",
          "textVariants": [
            {
              "text": "現場帰りは崩れやすい節目だ。「ちょっとコーヒー」が1時間コースになるぞ。"
            },
            {
              "text": "外から戻ったら、まず目標を決めろ。座るのはそのあとだ。"
            },
            {
              "text": "現場で見てきたことは、忘れる前にメモ1行。それが戻って最初の一手だ。"
            }
          ],
          "nextNodeId": "we_out_site_choice"
        },
        {
          "id": "we_out_site_choice",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "このあと、どうする？",
          "choices": [
            {
              "label": "会社に戻って作業する",
              "nextNodeId": "we_out_return_action",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "現場で問題が出た・宿題をもらった",
              "nextNodeId": "we_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "直帰する",
              "nextNodeId": "we_out_direct",
              "effects": "reason = 直帰",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "寄り道したい（コーヒー・ご飯）",
              "nextNodeId": "we_out_shop"
            }
          ]
        },
        {
          "id": "we_out_direct",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "sceneId": "out_direct",
          "text": "",
          "textVariants": [
            {
              "text": "直帰でいい。その代わり、現場のメモと明日の最初の一手だけ、今残しておこう。"
            },
            {
              "text": "直帰した日は、家で仕事を開かない。そこまでがセットだよ。"
            }
          ],
          "nextNodeId": "we_out_direct_memo"
        },
        {
          "id": "we_out_direct_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "現場で見たことと、明日の最初の1手。1行ずつでいいよ。",
          "actionTitle": "2分：現場メモと明日の1手を1行ずつ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "書けない（そのまま帰る）",
          "successNodeId": "we_home_routine",
          "retryNodeId": "we_home_routine"
        },
        {
          "id": "we_out_move",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "out_move",
          "text": "",
          "textVariants": [
            {
              "text": "移動中は、着いて最初にやる一個を決める時間にしよう。"
            },
            {
              "text": "スマホを見るなら、今日のやることだけ見よう。"
            },
            {
              "text": "着いたら、座る前にファイルを開く。それだけ決めとこう。"
            }
          ],
          "nextNodeId": "we_mood_gate"
        },
        {
          "id": "we_out_shop",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_shop",
          "text": "",
          "textVariants": [
            {
              "text": "買ったら出ろ。座ったら1時間コースだ。"
            },
            {
              "text": "買うのは缶コーヒー1本。それで切り上げる。"
            },
            {
              "text": "中途半端に食べると眠くなるぞ。ちゃんと食べるなら時間を決めろ。"
            }
          ],
          "nextNodeId": "we_out_shop_action"
        },
        {
          "id": "we_out_shop_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "1分で会計して、店を出ろ。",
          "actionTitle": "1分：会計して店を出る",
          "timerSeconds": 60,
          "successLabel": "✓ 店を出た",
          "retryLabel": "ご飯をちゃんと食べる（時間を決める）",
          "successNodeId": "we_out_return_action",
          "retryNodeId": "we_out_meal"
        },
        {
          "id": "we_out_meal",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "食べるならちゃんと食べよう。何分にする？",
          "choices": [
            {
              "label": "20分で食べて戻る",
              "nextNodeId": "we_out_meal_end",
              "effects": "mealTime = 20分"
            },
            {
              "label": "30分で食べて戻る",
              "nextNodeId": "we_out_meal_end",
              "effects": "mealTime = 30分"
            }
          ]
        },
        {
          "id": "we_out_meal_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "{{mealTime}}で食べて、そのまま戻ろう。食べたあと座り込むと眠くなるから、食べ終わったらすぐ立ってね。",
          "actionTitle": "{{mealTime}}で食べる → すぐ立って戻る",
          "timerMinutes": 20,
          "closingText": "タイマーを押したら、この画面は閉じていいよ。あとは手元だけ。"
        },
        {
          "id": "we_out_car",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "out_car",
          "text": "",
          "textVariants": [
            {
              "text": "車は寝る場所でも休む場所でもない。移動する道具だ。",
              "tag": "strong"
            },
            {
              "text": "車の中でスマホを見てると、気づいたら暗くなってるぞ。"
            },
            {
              "text": "エンジンをかけるか、降りるか。どっちかを今やれ。"
            }
          ],
          "nextNodeId": "we_out_car_choice"
        },
        {
          "id": "we_out_car_choice",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "どうする？",
          "choices": [
            {
              "label": "会社に戻る",
              "nextNodeId": "we_out_return_action"
            },
            {
              "label": "家に帰る",
              "nextNodeId": "we_out_direct",
              "effects": "reason = 車から帰宅",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "眠くて運転が不安",
              "nextNodeId": "we_out_car_nap"
            }
          ]
        },
        {
          "id": "we_out_car_nap",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "眠いまま運転はしないで。アラームを15分後にかけて、目を閉じよう。起きたら水を飲んで、そのまま出発ね。",
          "actionTitle": "15分だけ仮眠 → 水 → 出発",
          "timerMinutes": 15
        },
        {
          "id": "we_out_return_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "戻るぞ。着いたら座る前にファイルを開く。まずは歩き出す（エンジンをかける）だけだ。",
          "actionTitle": "1分：歩き出す／エンジンをかける",
          "timerSeconds": 60,
          "successLabel": "✓ 動き出した",
          "retryLabel": "まだ動けない",
          "successNodeId": "we_mood_gate",
          "retryNodeId": "we_mood_gate"
        },
        {
          "id": "we_load_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "仕事、今どんな状況？ いちばん近いのを選んで。",
          "choices": [
            {
              "label": "かなり山積み放置状態。優先順位喪失",
              "nextNodeId": "we_task_open",
              "effects": "load = tasks, loadLabel = 山積み放置・優先順位喪失"
            },
            {
              "label": "問題・トラブルが山積みで手が止まってる",
              "nextNodeId": "we_prob_open",
              "effects": "load = problems, loadLabel = 問題が山積み"
            },
            {
              "label": "締切を過ぎてるものがある",
              "nextNodeId": "we_over_open",
              "effects": "load = overdue, loadLabel = 締切超過"
            },
            {
              "label": "締切が近いのに「まだいける」と思ってる",
              "nextNodeId": "we_near_open",
              "effects": "load = near, loadLabel = 締切が近い"
            },
            {
              "label": "泊まりで作業中・泊まりそう",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "load = stay, loadLabel = 泊まりそう",
              "showIf": "hour >= 21 || hour < 6"
            },
            {
              "label": "詰まってはない。ただ気が乗らない",
              "nextNodeId": "we_start",
              "effects": "load = none, loadLabel = なんとなく気が乗らない"
            }
          ]
        },
        {
          "id": "we_task_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_open",
          "text": "",
          "textVariants": [
            {
              "text": "山積みなのはわかった。でも片付くのは、いつも1個ずつだ。"
            },
            {
              "text": "全部見てるから動けないんだ。見るのは1個だけでいい。"
            },
            {
              "text": "山が高いほど、早く1個目に手をつけたほうが勝つ。"
            },
            {
              "text": "山積みの日に限って、関係ないことをしたくなる。知ってるよな。",
              "tag": "strong"
            },
            {
              "text": "{{hour}}時で山積みか。今から全部は無理だ。だから1個だけやる。"
            },
            {
              "text": "山を眺めてる時間が一番山を高くする。1個選べ。"
            },
            "優先順位が飛んでるなら、基準を一個だけ決めて選べばいい。全部の順番はいらない。"
          ],
          "nextNodeId": "we_task_route"
        },
        {
          "id": "we_task_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "山積み：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "we_task_night"
            }
          ],
          "fallbackNodeId": "we_task_pick"
        },
        {
          "id": "we_task_night",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_night",
          "text": "",
          "textVariants": [
            {
              "text": "この時間に山を崩しきるのは無理だ。今夜やるのは1個だけ。あとは明日の朝に回す。"
            },
            {
              "text": "山積みの夜ほど泊まりたくなる。でも泊まっても山は減らないぞ。"
            }
          ],
          "nextNodeId": "we_task_pick"
        },
        {
          "id": "we_task_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "山の中から1個だけ選ぶなら、どれ？",
          "choices": [
            {
              "label": "締切が一番近いもの",
              "nextNodeId": "we_task_stage",
              "effects": "microStep = 締切が一番近いファイルを開く"
            },
            {
              "label": "誰かが返事を待ってるもの",
              "nextNodeId": "we_back_time",
              "effects": "microStep = 待たれてる件のメールかファイルを開く"
            },
            {
              "label": "5分で終わる小さいもの（返信・確認）",
              "nextNodeId": "we_task_quick",
              "effects": "microStep = 5分で終わる1件を片付ける"
            },
            {
              "label": "選べない・全部気になる",
              "nextNodeId": "we_task_list"
            }
          ]
        },
        {
          "id": "we_task_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "頭の中にあるのを全部、紙かメモに書き出そう。2分だけ。順番はあとで決めるから、とにかく出す。",
          "actionTitle": "2分：やることを全部書き出す",
          "timerSeconds": 120,
          "successLabel": "✓ 書き出した",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "we_task_pick2",
          "retryNodeId": "we_task_pick2"
        },
        {
          "id": "we_task_pick2",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "書き出したね。その中で、締切が一番近いのに印をつけて。それが今の1個だよ。",
          "choices": [
            {
              "label": "印をつけた",
              "nextNodeId": "we_back_time",
              "effects": "microStep = 印をつけた1個のファイルを開く"
            },
            {
              "label": "締切がどれも分からない",
              "nextNodeId": "we_task_unknown",
              "effects": "microStep = 一番大きい案件の締切を確認する"
            }
          ]
        },
        {
          "id": "we_task_unknown",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "task_unknown",
          "text": "",
          "textVariants": [
            {
              "text": "締切が分からないのが一番危ない。まず一番大きい案件の締切を確認しよう。"
            },
            {
              "text": "締切が分からないまま進めると、全部が「まだいける」に見えちゃうよ。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_task_quick",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_quick",
          "text": "",
          "textVariants": [
            {
              "text": "小さいのから片付けるのはアリだ。ただし1件だけな。2件目に行ったら逃げだぞ。"
            },
            {
              "text": "5分で終わるやつで勢いをつけろ。終わったらすぐ重いのに行く。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_prob_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_open",
          "text": "",
          "textVariants": [
            {
              "text": "問題が山積みだと、全部いっぺんに見ちゃって固まるよね。見るのは目の前の1個だけ。"
            },
            {
              "text": "問題は、手をつけた順にしか減らない。考えてる間は1個も減らないよ。"
            },
            {
              "text": "全部を解決しなくていい。今日は目の前の1個を前に進めるだけ。"
            },
            {
              "text": "とにかく目の前。遠くの問題は、今は見ない。",
              "tag": "strong"
            },
            {
              "text": "{{timeLabel}}に問題だらけだと、頭が全部持っていかれるよね。目の前の1個だけ拾おう。"
            }
          ],
          "nextNodeId": "we_prob_pick"
        },
        {
          "id": "we_prob_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "いちばん目の前にある問題はどれ？",
          "choices": [
            {
              "label": "誰かに返事・確認を待たれてる",
              "nextNodeId": "we_prob_reply",
              "effects": "microStep = 確認して何時までに返すか一報を送る"
            },
            {
              "label": "ミス・手戻りが見つかった",
              "nextNodeId": "we_prob_mistake",
              "effects": "microStep = ミス箇所に印をつけて直す範囲を1行で書く"
            },
            {
              "label": "上司・相手と揉めてて頭から離れない",
              "nextNodeId": "we_prob_conflict",
              "effects": "microStep = 言いたいことをメモに1行書いて閉じる"
            },
            {
              "label": "相手の返事待ちで進められない",
              "nextNodeId": "we_prob_waiting",
              "effects": "microStep = 返事待ちの間にできる別の1個を開く"
            },
            {
              "label": "何が問題なのか整理できてない",
              "nextNodeId": "we_prob_list"
            }
          ]
        },
        {
          "id": "we_prob_reply",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_reply",
          "text": "",
          "textVariants": [
            {
              "text": "返事は完璧じゃなくていい。まず『受け取りました、何時までに返します』だけ送ろう。"
            },
            {
              "text": "待たせてる時間が長いほど、返しにくくなる。一報だけでも先に。"
            },
            {
              "text": "中身はあとでいい。相手が知りたいのは、いつ返ってくるかだよ。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_prob_mistake",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_mistake",
          "text": "",
          "textVariants": [
            {
              "text": "ミスは見つかった時点で半分直ってる。隠すと倍になるぞ。"
            },
            {
              "text": "直す範囲を先に決めろ。全部やり直す必要はない。"
            },
            {
              "text": "落ち込むのはあとでいい。今は印をつけるだけだ。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_prob_conflict",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_conflict",
          "text": "",
          "textVariants": [
            {
              "text": "揉めてることが頭から離れないの、しんどいよね。言いたいことはメモに1行書いて、いったん閉じよう。"
            },
            {
              "text": "前にもあったよね、メモに1行書いて作業に戻ったら落ち着いたこと。今回もそれでいこう。"
            },
            {
              "text": "相手の言い分を今ここで整理しなくていいよ。手を動かしてるうちに、頭も落ち着くから。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_prob_waiting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "prob_waiting",
          "text": "",
          "textVariants": [
            {
              "text": "待ってる間に止まるのが一番もったいない。返事が来たらすぐ動けるように、別の1個を進めよう。"
            },
            {
              "text": "催促が必要なら、一行で送っておこう。それで手は空くよ。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_prob_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "問題を全部、1行ずつ書き出そう。2分だけ。書いたら、今日中に動かさないとまずいもの1個に印をつけて。",
          "actionTitle": "2分：問題を全部書き出す → 1個に印",
          "timerSeconds": 120,
          "successLabel": "✓ 印をつけた",
          "retryLabel": "途中だけど次へ",
          "successNodeId": "we_prob_pick",
          "retryNodeId": "we_prob_pick"
        },
        {
          "id": "we_over_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_open",
          "text": "",
          "textVariants": [
            {
              "text": "締切はもう過ぎてる。今は遅れを嘆く時間じゃない。「いつ出すか」を決める時間だ。"
            },
            {
              "text": "過ぎた締切は戻らない。でも、ここからの遅れは止められる。"
            },
            {
              "text": "遅れてるときほど、関係ないことをしたくなる。今はそれ一本だ。",
              "tag": "strong"
            },
            {
              "text": "「まだ大丈夫」は締切前の言葉だ。もう過ぎてるぞ。"
            },
            {
              "text": "{{timeLabel}}の時点で締切超過か。なら今日の残り時間は、全部それに使う。"
            },
            {
              "text": "遅れてる仕事があるのに、別のことをしてる余裕はないぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_over_contact"
        },
        {
          "id": "we_over_contact",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "遅れてること、相手に伝えてる？",
          "choices": [
            {
              "label": "伝えてない",
              "nextNodeId": "we_over_tell",
              "effects": "reason = 締切超過_未連絡"
            },
            {
              "label": "催促が来てる",
              "nextNodeId": "we_over_tell",
              "effects": "reason = 締切超過_催促あり"
            },
            {
              "label": "伝えてあって、新しい期限がある",
              "nextNodeId": "we_over_keep",
              "effects": "reason = 締切超過_再期限"
            }
          ]
        },
        {
          "id": "we_over_tell",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_tell",
          "text": "",
          "textVariants": [
            {
              "text": "まず一報だ。言い訳はいらない。何時に出すかだけ言え。"
            },
            {
              "text": "黙ってる時間が一番信用をなくす。遅れてるなら、今すぐ伝えろ。"
            },
            {
              "text": "謝るのは一行でいい。大事なのは、次に出す時刻だ。"
            }
          ],
          "nextNodeId": "we_over_promise"
        },
        {
          "id": "we_over_promise",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "何時に出すって伝える？ 守れる時刻にしよう。",
          "choices": [
            {
              "label": "今日の◯時（時刻を打ち込む）",
              "nextNodeId": "we_over_promise_today",
              "showIf": "hour >= 5 && hour < 21"
            },
            {
              "label": "明日の◯時（時刻を打ち込む）",
              "nextNodeId": "we_over_promise_tmr"
            },
            {
              "label": "明日の朝10時",
              "nextNodeId": "we_over_send",
              "effects": "promiseTime = 明日の10時"
            },
            {
              "label": "明日中",
              "nextNodeId": "we_over_send",
              "effects": "promiseTime = 明日中"
            }
          ]
        },
        {
          "id": "we_over_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "『遅れて申し訳ありません。{{promiseTime}}までにお送りします』。この一行だけ送ろう。",
          "actionTitle": "3分：遅延の一報を送る（{{promiseTime}}まで）",
          "timerSeconds": 180,
          "successLabel": "✓ 送った",
          "retryLabel": "送るのが怖い",
          "successNodeId": "we_over_stage",
          "retryNodeId": "we_over_scared"
        },
        {
          "id": "we_over_scared",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "text": "送るの、怖いよね。でも送らないままのほうが、ずっと重くなっていくよ。下書きだけ作って、送るのは5分後でもいい。どうする？",
          "choices": [
            {
              "label": "やっぱり送る",
              "nextNodeId": "we_over_send"
            },
            {
              "label": "先に上司に相談する",
              "nextNodeId": "we_over_boss"
            },
            {
              "label": "送らずに、まず作業を進める",
              "nextNodeId": "we_over_stage"
            }
          ]
        },
        {
          "id": "we_over_boss",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "上司に一言だけ。『◯◯が遅れています。出せる時刻と業務量の調整を相談させてください』。お願いじゃなくて、調整の相談でいいんだよ。",
          "actionTitle": "3分：上司に調整の相談を送る",
          "timerSeconds": 180,
          "successLabel": "✓ 送った・話した",
          "retryLabel": "あとで（先に作業）",
          "successNodeId": "we_over_stage",
          "retryNodeId": "we_over_stage"
        },
        {
          "id": "we_over_keep",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "その新しい期限、本当に守れる？ 感覚じゃなくて、残りの作業で考えよう。",
          "choices": [
            {
              "label": "守れる",
              "nextNodeId": "we_over_stage"
            },
            {
              "label": "正直あやしい",
              "nextNodeId": "we_over_risky"
            },
            {
              "label": "期限がいつだったか曖昧",
              "nextNodeId": "we_over_check",
              "effects": "microStep = メールを開いて新しい期限を確認する"
            }
          ]
        },
        {
          "id": "we_over_risky",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_risky",
          "text": "",
          "textVariants": [
            {
              "text": "あやしいなら、分かった今のうちに言え。当日に言うのが一番まずい。"
            },
            {
              "text": "削れる範囲を決めて、上司に調整を相談だ。一人で抱えるな。"
            }
          ],
          "nextNodeId": "we_over_boss"
        },
        {
          "id": "we_over_check",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "over_check",
          "text": "",
          "textVariants": [
            {
              "text": "まず期限を確認しよう。メールを1通見るだけでいいよ。"
            },
            {
              "text": "期限が曖昧なままだと、また「まだいける」になっちゃう。今確かめよう。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_over_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "we_over_route",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "ベース・形はできてる",
              "nextNodeId": "we_over_route",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "we_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            },
            {
              "label": "ほぼ完成、出すだけ",
              "nextNodeId": "we_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            }
          ]
        },
        {
          "id": "we_over_finish",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_finish",
          "text": "",
          "textVariants": [
            {
              "text": "仕上げは軽く見ないで。文字入れと印刷だけで4時間以上かかったこと、あったよね。"
            },
            {
              "text": "仕上げまで来てるなら、出せる形まであと少し。でも時間は多めに見ておこう。"
            }
          ],
          "nextNodeId": "we_over_route"
        },
        {
          "id": "we_over_submit",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "over_submit",
          "text": "",
          "textVariants": [
            {
              "text": "出すだけなら今出せ。完璧にしてから、は無しだ。",
              "tag": "strong"
            },
            {
              "text": "直したい所はあとで差し替えればいい。まず出す。"
            },
            {
              "text": "出せる状態のものを抱えてるのが一番もったいないぞ。"
            }
          ],
          "nextNodeId": "we_over_route"
        },
        {
          "id": "we_over_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "締切：夜判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "we_over_night"
            }
          ],
          "fallbackNodeId": "we_back_time"
        },
        {
          "id": "we_over_night",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "{{hour}}時だ。締切を過ぎてても、ダラダラ居残って片付けるのは無しだ。どうする？",
          "choices": [
            {
              "label": "あと1時間だけやって、出せる所まで出す",
              "nextNodeId": "we_back_action",
              "effects": "nextCheckpoint = 1時間後",
              "showIf": "hour >= 21 && hour < 23"
            },
            {
              "label": "明日の朝何時に出すか決めて、今日は出る",
              "nextNodeId": "we_over_morning"
            },
            {
              "label": "今日は泊まってでもやる",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "reason = 締切超過で社泊検討"
            }
          ]
        },
        {
          "id": "we_over_morning",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日、何時に出す？",
          "inputMode": "time",
          "varName": "promiseTime",
          "presets": "10:00,12:00,15:00",
          "nextNodeId": "we_over_morning_memo",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "明日のの時刻",
          "timePrefix": "明日の"
        },
        {
          "id": "we_over_morning_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "明日の最初の1手と『{{promiseTime}}に出す』を、メモに1行。相手にも同じ時刻を伝えておこう。",
          "actionTitle": "2分：明日の1手と提出時刻をメモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた → 撤収へ",
          "retryLabel": "書けない（撤収へ）",
          "successNodeId": "work_avoidance/sc_pack_up",
          "retryNodeId": "work_avoidance/sc_pack_up"
        },
        {
          "id": "we_near_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_open",
          "text": "",
          "textVariants": [
            {
              "text": "「まだいける」は判断じゃなくて、止まる合図だよ。"
            },
            {
              "text": "締切まで1〜2日あると感じた瞬間に止まる。夏休みの宿題と同じパターンだね。"
            },
            {
              "text": "間に合うかどうかは、感覚じゃなくて時間を足して決めよう。"
            },
            {
              "text": "「明日やれば間に合う」って、前にも言ってなかった？",
              "tag": "strong"
            },
            {
              "text": "「まだいける」と思った日の夜に、毎回慌ててない？ 今日のうちに一歩でも。"
            }
          ],
          "nextNodeId": "we_near_stage"
        },
        {
          "id": "we_near_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、どこまでできてる？",
          "choices": [
            {
              "label": "まだ手をつけてない",
              "nextNodeId": "we_near_zero",
              "effects": "microStep = 資料を開いて図枠を用意する"
            },
            {
              "label": "形はできてる",
              "nextNodeId": "we_near_mid",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・仕上げ中",
              "nextNodeId": "we_over_finish",
              "effects": "microStep = 文字入れの続きを1か所入れる"
            }
          ]
        },
        {
          "id": "we_near_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "near_zero",
          "text": "",
          "textVariants": [
            {
              "text": "手つかずなら、もう余裕はない。図面1枚、資料整理から印刷まで8時間はかかるぞ。"
            },
            {
              "text": "「2、3時間で終わる」は、終わらない合図だ。今日始めろ。",
              "tag": "strong"
            },
            {
              "text": "余裕があると思った日から止まってるんだ。今日の1手目を今やれ。"
            }
          ],
          "nextNodeId": "we_over_route"
        },
        {
          "id": "we_near_mid",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "near_mid",
          "text": "",
          "textVariants": [
            {
              "text": "形ができてるなら、今日は文字入れに入るところまで進めよう。そこまで行けば、明日崩れても立て直せるよ。"
            },
            {
              "text": "一番重い工程はまだ先だよ。今日のうちに一歩でも近づこう。"
            }
          ],
          "nextNodeId": "we_over_route"
        },
        {
          "id": "we_back_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "+25分,+1時間,17:00,19:00,21:00,23:00",
          "nextNodeId": "we_back_pace",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "we_back_action",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで。まず30秒、『{{microStep}}』だけやれ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "we_back_praise",
          "retryNodeId": "we_back_ng"
        },
        {
          "id": "we_back_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "back_praise",
          "text": "",
          "textVariants": [
            {
              "text": "戻れたね。山はこうやって1個ずつ低くなるよ。"
            },
            {
              "text": "ほら、手が動いた。そのまま{{nextCheckpoint}}まで行こう。"
            },
            {
              "text": "1個目に触れたなら、もう止まってないよ。"
            },
            {
              "text": "いいね。この1個が終わったら、次の1個を選べばいい。"
            },
            {
              "text": "{{loadLabel}}でも、1個目は動いた。それが全部だよ。"
            },
            {
              "text": "{{placeLabel}}から戻ってこれたね。そのまま{{nextCheckpoint}}まで。"
            }
          ],
          "nextNodeId": "we_back_end"
        },
        {
          "id": "we_back_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで、この1個だけ。25分走ったら一回顔を上げて、終わってたら次の1個、終わってなければそのまま続けよう。",
          "actionTitle": "25分集中：{{microStep}}（{{nextCheckpoint}}まで）",
          "timerMinutes": 25,
          "closingText": "{{nextCheckpoint}}に一回顔を上げよう。それまではこの1個だけ見てればいい。"
        },
        {
          "id": "we_back_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "止まっちゃったね。もう1段だけ小さくしよう。",
          "choices": [
            {
              "label": "ファイルを開いて眺めるだけ",
              "nextNodeId": "we_back_mini"
            },
            {
              "label": "3分だけ席を立って戻る",
              "nextNodeId": "we_back_walk"
            },
            {
              "label": "やっぱり別の1個にする",
              "nextNodeId": "we_task_pick"
            },
            {
              "label": "今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 作業復帰で限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "we_back_mini",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "それだけで大丈夫。10秒だけ、ファイルを開いて眺めよう。",
          "actionTitle": "10秒だけ：ファイルを開いて眺める",
          "timerSeconds": 10,
          "successLabel": "✓ 開いた",
          "retryLabel": "まだ無理",
          "successNodeId": "we_back_praise",
          "retryNodeId": "we_back_walk"
        },
        {
          "id": "we_back_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "3分だけ席を立て。一周して、水を一口、座ったらファイルを開く。",
          "actionTitle": "3分：一周 → 水 → 座ってファイルを開く",
          "timerSeconds": 180,
          "successLabel": "✓ 戻って開いた",
          "retryLabel": "まだ動けない",
          "successNodeId": "we_back_praise",
          "retryNodeId": "we_back_route"
        },
        {
          "id": "we_back_route",
          "type": "condition",
          "characterId": "kaito",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰未達：時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "work_avoidance/sc_pack_up"
            }
          ],
          "fallbackNodeId": "we_back_mini"
        },
        {
          "id": "we_entry",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "入口：前回のエンディング記憶チェック",
          "rules": [
            {
              "when": "lastEnding ~= 25分集中 && minsSinceLastRun >= 0 && minsSinceLastRun <= 90",
              "nextNodeId": "we_cont_focus"
            },
            {
              "when": "lastEnding ~= 家を出る && minsSinceLastRun >= 0 && minsSinceLastRun <= 180 && hour >= 5 && hour < 15",
              "nextNodeId": "we_cont_leave"
            },
            {
              "when": "lastEnding ~= 撤収完了 && hour >= 6 && hour < 12 && minsSinceLastRun >= 300",
              "nextNodeId": "we_cont_after_packup"
            }
          ],
          "fallbackNodeId": "we_loc"
        },
        {
          "id": "we_cont_focus",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "おかえり。さっきの25分（{{lastEnding}}）、どうだった？",
          "choices": [
            {
              "label": "終わった。次の1個に行く",
              "nextNodeId": "we_task_pick",
              "effects": "place = desk, placeLabel = 会社のデスク, load = tasks, loadLabel = やることが山積み"
            },
            {
              "label": "途中。もう1区切り続ける",
              "nextNodeId": "we_back_time",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "止まってた",
              "nextNodeId": "we_back_ng",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "場所が変わった（タバコ・外・家）",
              "nextNodeId": "we_loc"
            }
          ]
        },
        {
          "id": "we_cont_leave",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "さっき『{{lastEnding}}』って決めたよね。家、出られた？",
          "choices": [
            {
              "label": "会社に着いた",
              "nextNodeId": "we_desk_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "移動中",
              "nextNodeId": "we_out_move",
              "effects": "place = outside, placeLabel = 外"
            },
            {
              "label": "まだ家にいる",
              "nextNodeId": "we_home_before_late",
              "effects": "place = home, placeLabel = 家, homeState = before_work"
            }
          ]
        },
        {
          "id": "we_cont_after_packup",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "cont_after_packup",
          "text": "",
          "textVariants": [
            {
              "text": "前回はちゃんと撤収して帰れたね。その流れ、今日も続けよう。"
            },
            {
              "text": "昨日は帰れた。今日も定時の線を先に引いておこう。"
            },
            {
              "text": "帰れた次の日は、朝の頭がよく動くよ。今のうちに重いのを1個。"
            }
          ],
          "nextNodeId": "we_loc"
        },
        {
          "id": "we_load_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "仕事状況の前：同日の再訪チェック",
          "rules": [
            {
              "when": "isWeekend == 1 && place == desk && weekendNoted != 1",
              "nextNodeId": "we_load_weekend"
            },
            {
              "when": "todayCount >= 3 && repeatNoted != 1",
              "nextNodeId": "we_load_repeat"
            }
          ],
          "fallbackNodeId": "we_load_check"
        },
        {
          "id": "we_load_repeat",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "load_repeat",
          "text": "",
          "textVariants": [
            {
              "text": "今日{{todayCount}}回目だ。毎回同じ所で止まってるなら、やる1個が大きすぎる。"
            },
            {
              "text": "開くたびに場所が変わってないか？ {{placeLabel}}にいる理由、言えるか？",
              "tag": "strong"
            },
            {
              "text": "回数は責めない。でも今回は、選んだら必ず30秒動かせ。"
            }
          ],
          "nextNodeId": "we_load_check",
          "effects": "repeatNoted = 1"
        },
        {
          "id": "we_back_pace",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作業復帰：タップのテンポ判定",
          "rules": [
            {
              "when": "rushCount >= 3",
              "nextNodeId": "we_back_rush"
            },
            {
              "when": "hesitationCount >= 3",
              "nextNodeId": "we_back_slow"
            }
          ],
          "fallbackNodeId": "we_back_action"
        },
        {
          "id": "we_back_rush",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_rush",
          "text": "",
          "textVariants": [
            {
              "text": "選ぶのがすごく速いね。読まずに押してない？ 一回だけ深呼吸してから始めよう。"
            },
            {
              "text": "焦ってるときほど、最初の30秒はゆっくりでいいよ。"
            }
          ],
          "nextNodeId": "we_back_action"
        },
        {
          "id": "we_back_slow",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "back_slow",
          "text": "",
          "textVariants": [
            {
              "text": "ここまで何回か迷ったね。迷うのは、やる1個がまだ大きいから。もっと小さく始めよう。"
            },
            {
              "text": "迷った分は取り返せる。今から30秒だけ、考えずに手を動かそう。"
            }
          ],
          "nextNodeId": "we_back_action",
          "effects": "microStep = 画面を開いて最初の1か所だけ触る"
        },
        {
          "id": "we_desk_mood",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "席で今、どんな感じ？",
          "choices": [
            {
              "label": "なんとなく気が進まない",
              "nextNodeId": "we_mood_gate"
            },
            {
              "label": "眠くてぼーっとする",
              "nextNodeId": "we_desk_food",
              "effects": "fatigue += 3"
            },
            {
              "label": "疲れが蓄積して集中できない",
              "nextNodeId": "we_desk_tired",
              "effects": "fatigue += 3"
            },
            {
              "label": "電話・打ち合わせが終わったところ",
              "nextNodeId": "we_desk_after_meeting"
            },
            {
              "label": "外部ストレスがメンタルを支配している",
              "nextNodeId": "we_desk_stress",
              "effects": "load = problems, loadLabel = 外部ストレス, stress += 3"
            }
          ]
        },
        {
          "id": "we_desk_food",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_food",
          "text": "",
          "textVariants": [
            {
              "text": "眠いまま座って粘ると、そのまま寝るぞ。一回立て。"
            },
            {
              "text": "立って3分作業しろ。立ったままでも画面は見られる。"
            },
            {
              "text": "ぼーっとしたまま、気づいたら夜になってる。その入口に立ってるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_desk_food_act"
        },
        {
          "id": "we_desk_food_act",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "顔を洗って、水を一杯。戻ったら立ったまま1分だけ画面を見ろ。",
          "actionTitle": "3分：顔を洗う → 水 → 立ったまま画面",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ眠い",
          "successNodeId": "we_mood_gate",
          "retryNodeId": "we_desk_food_nap"
        },
        {
          "id": "we_desk_food_nap",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "眠気が強いね。昼間なら、短い仮眠のほうが早く戻れることもあるよ。",
          "choices": [
            {
              "label": "10分だけ座って目を閉じる（アラーム）",
              "nextNodeId": "we_desk_food_nap_act",
              "showIf": "hour >= 11 && hour < 17"
            },
            {
              "label": "外の空気を吸って3分歩く",
              "nextNodeId": "we_desk_walk"
            }
          ]
        },
        {
          "id": "we_desk_food_nap_act",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "座ったまま10分。アラームを先にかけてね。起きたらすぐ水を飲んで、画面を開こう。",
          "actionTitle": "10分：座って目を閉じる（アラーム必須）",
          "timerSeconds": 600,
          "successLabel": "✓ 起きた",
          "retryLabel": "起きたけどまだぼーっとする",
          "successNodeId": "we_mood_gate",
          "retryNodeId": "we_desk_walk"
        },
        {
          "id": "we_desk_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "外の空気を吸って、3分歩いて戻れ。スマホは置いていけ。",
          "actionTitle": "3分：外の空気 → 歩いて戻る",
          "timerSeconds": 180,
          "successLabel": "✓ 戻った",
          "retryLabel": "まだ戻れない",
          "successNodeId": "we_mood_gate",
          "retryNodeId": "we_mood_gate"
        },
        {
          "id": "we_desk_tired",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_tired",
          "text": "",
          "textVariants": [
            {
              "text": "集中できないのは、だらけてるからじゃないよ。疲れがたまってるんだね。"
            },
            {
              "text": "ためこんだ疲れは、気合いでは消えないよ。今日は使う力を減らして進もう。"
            },
            {
              "text": "ここまで休まず来たんだね。いつもの半分の力で進めるやり方にしよう。"
            }
          ],
          "nextNodeId": "we_desk_tired_pick"
        },
        {
          "id": "we_desk_tired_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今の体力だと、どれならできそう？",
          "choices": [
            {
              "label": "10分だけ席を離れて休む",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = focus, loadLabel = 疲れの蓄積"
            },
            {
              "label": "頭を使わない軽い作業だけやる",
              "nextNodeId": "we_back_time",
              "effects": "loadLabel = 疲れの蓄積, microStep = 頭を使わない作業を1つだけ片付ける"
            },
            {
              "label": "今日は早めに切り上げて帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 疲れの蓄積",
              "showIf": "hour >= 17 || hour < 5"
            },
            {
              "label": "何日も疲れが抜けない",
              "nextNodeId": "office_break/bk_v_long",
              "effects": "loadLabel = 疲れの蓄積"
            }
          ]
        },
        {
          "id": "we_desk_stress",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "desk_stress",
          "text": "",
          "textVariants": [
            {
              "text": "外から来たストレスに、頭の中を占領されてるんだね。集中できなくて当たり前だよ。"
            },
            {
              "text": "それはあなたの中から出たものじゃないよ。外から来たものは、いったん外に置こう。"
            },
            {
              "text": "消そうとしなくていいよ。仕事をする間だけ、少し横にどいてもらおう。"
            }
          ],
          "nextNodeId": "we_desk_stress_pick"
        },
        {
          "id": "we_desk_stress_pick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、どうするのがいちばん楽になりそう？",
          "choices": [
            {
              "label": "まず吐き出したい",
              "nextNodeId": "office_break/bk_vent_write",
              "effects": "breakMode = vent"
            },
            {
              "label": "1行メモに書いて閉じて、作業に戻る",
              "nextNodeId": "we_back_time",
              "effects": "microStep = 気になることをメモに1行書いて閉じる"
            },
            {
              "label": "10分だけ席を離れたい",
              "nextNodeId": "office_break/bk_place",
              "effects": "breakMode = vent"
            },
            {
              "label": "もう限界に近い",
              "nextNodeId": "office_break/bk_v_limit"
            }
          ]
        },
        {
          "id": "we_desk_after_meeting",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "desk_after_meeting",
          "text": "",
          "textVariants": [
            {
              "text": "打ち合わせのあとは、決まったことを忘れる前にメモ1行。それが最初の一手だよ。"
            },
            {
              "text": "電話で決まったことを、図面かメモに反映しよう。熱いうちに。"
            },
            {
              "text": "話したあとは頭が散らばってる。決まったこと1個だけ書き出そう。"
            }
          ],
          "nextNodeId": "we_mood_gate",
          "effects": "microStep = 打ち合わせで決まったことをメモに1行"
        },
        {
          "id": "we_task_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "その1個、今どの工程？ 工程で最初の一手が変わるよ。",
          "choices": [
            {
              "label": "資料整理・図枠の準備",
              "nextNodeId": "we_back_time",
              "effects": "microStep = 資料を開いて今日使う図面を1枚だけ選ぶ"
            },
            {
              "label": "ベース部分の作図",
              "nextNodeId": "we_back_time",
              "effects": "microStep = ベースの線を1本だけ引く"
            },
            {
              "label": "核心部分の作図",
              "nextNodeId": "we_back_time",
              "effects": "microStep = 核心部分の続きを1か所描く"
            },
            {
              "label": "文字入れ・凡例",
              "nextNodeId": "we_task_stage_text",
              "effects": "microStep = 文字を1か所だけ入れる"
            },
            {
              "label": "PDF・印刷・送付",
              "nextNodeId": "we_over_submit",
              "effects": "microStep = PDFにして送る準備をする"
            },
            {
              "label": "図面じゃない（書類・メール・見積）",
              "nextNodeId": "we_back_time",
              "effects": "microStep = そのファイルを開いて1行だけ書く"
            }
          ]
        },
        {
          "id": "we_task_stage_text",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "task_stage_text",
          "text": "",
          "textVariants": [
            {
              "text": "文字入れは軽く見ないで。ここで時間が溶けやすいよ。区切りを短めにしよう。"
            },
            {
              "text": "文字入れは単純作業だから、逆に気が散りやすい。25分ずつ区切ろう。"
            }
          ],
          "nextNodeId": "we_back_time"
        },
        {
          "id": "we_home_must_open",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "sceneId": "home_must_open",
          "text": "",
          "textVariants": [
            {
              "text": "わかった。なら綺麗事は無しだ。寝る時刻を締切にして、それまでに終わらせる。"
            },
            {
              "text": "家でやるなら、机でやれ。ソファと布団は無しだ。"
            },
            {
              "text": "家で「ちょっとだけ」は朝までコースだ。終わる線と寝る時刻を先に決めろ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_home_must_bed"
        },
        {
          "id": "we_home_must_bed",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "何時に閉じて寝る？ それが今夜の締切だよ。",
          "choices": [
            {
              "label": "寝る時刻を打ち込む",
              "nextNodeId": "we_home_must_bed_type"
            },
            {
              "label": "寝る時刻はもう過ぎてる。出せる分だけ送って寝る",
              "nextNodeId": "we_home_must_send",
              "effects": "nextCheckpoint = 今すぐ",
              "showIf": "hour >= 1 && hour < 5"
            }
          ]
        },
        {
          "id": "we_home_must_rules",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "家のスプリントのルールだ。机に座る、スマホは別の部屋、テレビと動画は消す、風呂は送ったあと。全部やったら押せ。",
          "actionTitle": "1分：机に座る・スマホを別の部屋へ",
          "timerSeconds": 60,
          "successLabel": "✓ 全部やった",
          "retryLabel": "まだ（もう一度）",
          "successNodeId": "we_home_must_go",
          "retryNodeId": "we_home_must_rules"
        },
        {
          "id": "we_home_must_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "{{nextCheckpoint}}まで。25分ずつだ。まず最初の25分、出す分のファイルだけ見ろ。",
          "actionTitle": "25分スプリント（{{nextCheckpoint}}に閉じる）",
          "timerSeconds": 1500,
          "successLabel": "✓ 25分やった",
          "retryLabel": "止まった",
          "successNodeId": "we_home_must_check",
          "retryNodeId": "we_home_must_slip"
        },
        {
          "id": "we_home_must_check",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "25分おつかれ。どう？",
          "choices": [
            {
              "label": "もう1本いく",
              "nextNodeId": "we_home_must_go"
            },
            {
              "label": "終わった。送る",
              "nextNodeId": "we_home_must_send"
            },
            {
              "label": "{{nextCheckpoint}}になった（時間切れ）",
              "nextNodeId": "we_home_must_send"
            }
          ]
        },
        {
          "id": "we_home_must_slip",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "text": "何に持ってかれた？",
          "choices": [
            {
              "label": "スマホ・動画",
              "nextNodeId": "we_home_must_go",
              "effects": "slipCount += 1"
            },
            {
              "label": "眠い",
              "nextNodeId": "we_home_must_send",
              "effects": "slipCount += 1"
            },
            {
              "label": "横になりたい",
              "nextNodeId": "we_home_must_go",
              "effects": "slipCount += 1"
            }
          ]
        },
        {
          "id": "we_home_must_send",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "出せる分を送ろう。足りない所は『残りは明日◯時に』と一行添えればいい。送ったら閉じて、風呂と睡眠ね。",
          "actionTitle": "10分：出せる分を送る → 閉じる",
          "timerSeconds": 600,
          "successLabel": "✓ 送った",
          "retryLabel": "送れない（明日朝に回す）",
          "successNodeId": "we_home_routine",
          "retryNodeId": "we_home_overdue_choice"
        },
        {
          "id": "we_load_weekend",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "load_weekend",
          "text": "",
          "textVariants": [
            {
              "text": "休みの日に会社に来たんだね。来たなら、やる分を決めて明るいうちに帰ろう。"
            },
            {
              "text": "休日出勤は、ダラダラすると一日が丸ごと消えるよ。終わる時刻を先に決めよう。"
            },
            {
              "text": "休みの日に来て夜までいるのは、平日の延長戦だよ。今日は短期決戦。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "we_load_check",
          "effects": "weekendNoted = 1"
        },
        {
          "id": "we_over_promise_today",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "今日の",
          "presets": "+2時間,17:00,19:00,21:00",
          "nextNodeId": "we_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "今日のの時刻"
        },
        {
          "id": "we_over_promise_tmr",
          "type": "input",
          "characterId": "rei",
          "text": "何時にする？ 守れる時刻を入れてね。",
          "inputMode": "time",
          "varName": "promiseTime",
          "timePrefix": "明日の",
          "presets": "10:00,12:00,15:00,17:00",
          "nextNodeId": "we_over_send",
          "confirmLabel": "この時刻で伝える",
          "inputLabel": "明日のの時刻"
        },
        {
          "id": "we_home_must_bed_type",
          "type": "input",
          "characterId": "rei",
          "text": "何時に閉じる？ 2時より後はナシね。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "0:00,1:00,2:00,+2時間",
          "nextNodeId": "we_home_must_rules",
          "confirmLabel": "この時刻を締切にする",
          "inputLabel": "閉じて寝る時刻"
        },
        {
          "id": "we_mood_gate",
          "type": "condition",
          "rules": [
            {
              "when": "meterDone == 1",
              "nextNodeId": "we_load_route"
            }
          ],
          "fallbackNodeId": "we_mood"
        },
        {
          "id": "we_mood",
          "type": "input",
          "characterId": "mina",
          "text": "今のやる気、ざっくり何%？ 正直でいいよ。",
          "textVariants": [
            "今のやる気、ざっくり何%？ 正直でいいよ。",
            "{{placeLabel}}にいる今、やる気は何%くらい？ 盛らなくていいからね。"
          ],
          "sceneId": "meter_motivation",
          "inputMode": "slider",
          "varName": "motivation",
          "minValue": 0,
          "maxValue": 100,
          "step": 5,
          "unit": "%",
          "defaultValue": 30,
          "inputLabel": "やる気（0%＝ゼロ 〜 100%＝絶好調）",
          "confirmLabel": "これで進む",
          "nextNodeId": "we_mood_route",
          "effects": "meterDone = 1"
        },
        {
          "id": "we_mood_route",
          "type": "condition",
          "rules": [
            {
              "when": "motivation <= 10",
              "nextNodeId": "we_mood_zero"
            },
            {
              "when": "motivation <= 35",
              "nextNodeId": "we_mood_low"
            },
            {
              "when": "motivation >= 70",
              "nextNodeId": "we_mood_high"
            }
          ],
          "fallbackNodeId": "we_mood_mid"
        },
        {
          "id": "we_mood_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
          "textVariants": [
            "{{motivation}}%か。ならやる気を出すのは諦めろ。やる気ゼロでも指は動く。状況だけ教えろ。",
            "{{motivation}}%でいい。やる気は後からついてくるもんだ。先に状況だ。"
          ],
          "sceneId": "meter_zero",
          "nextNodeId": "we_load_route",
          "effects": "motivationBand = zero"
        },
        {
          "id": "we_mood_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
          "textVariants": [
            "{{motivation}}%ね。なら今日の目標は『進める』じゃなくて『触る』。状況だけ聞かせて。",
            "{{motivation}}%なら上出来。低いときは、やることを小さくすればいいだけだよ。"
          ],
          "sceneId": "meter_low",
          "nextNodeId": "we_load_route",
          "effects": "motivationBand = low"
        },
        {
          "id": "we_mood_mid",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
          "textVariants": [
            "{{motivation}}%あれば十分。最初の5分さえ越えれば、あとは上がってくるよ。",
            "{{motivation}}%。走り出せる数字だよ。止まってる理由だけ片付けよう。"
          ],
          "sceneId": "meter_mid",
          "nextNodeId": "we_load_route",
          "effects": "motivationBand = mid"
        },
        {
          "id": "we_mood_high",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
          "textVariants": [
            "{{motivation}}%もあるなら、もう走れるね。迷ってる時間がもったいないよ。",
            "{{motivation}}%あるのに止まってるなら、原因は気分じゃなくて段取りだね。見てみよう。"
          ],
          "sceneId": "meter_high",
          "nextNodeId": "we_load_route",
          "effects": "motivationBand = high"
        },
        {
          "id": "we_home_stress",
          "type": "input",
          "characterId": "mina",
          "text": "今日のしんどさ、何%くらい？",
          "textVariants": [
            "今日のしんどさ、何%くらい？",
            "帰ってきた今、しんどさは何%？ 数字にすると見えやすいよ。"
          ],
          "sceneId": "meter_stress",
          "inputMode": "slider",
          "varName": "stressPct",
          "minValue": 0,
          "maxValue": 100,
          "step": 10,
          "unit": "%",
          "defaultValue": 50,
          "inputLabel": "しんどさ（0%＝平気 〜 100%＝限界）",
          "confirmLabel": "これで進む",
          "nextNodeId": "we_home_stress_route",
          "effects": "stressDone = 1"
        },
        {
          "id": "we_home_stress_route",
          "type": "condition",
          "rules": [
            {
              "when": "stressPct >= 80",
              "nextNodeId": "we_home_stress_high"
            },
            {
              "when": "stressPct <= 30",
              "nextNodeId": "we_home_stress_low"
            }
          ],
          "fallbackNodeId": "we_home_stress_mid"
        },
        {
          "id": "we_home_stress_high",
          "type": "dialogue",
          "characterId": "kaito",
          "text": "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
          "textVariants": [
            "{{stressPct}}%は限界寄りだ。今夜は、どうしても今夜出すやつ以外は触るな。",
            "{{stressPct}}%なら、今夜の仕事は『明日の自分に渡す』だけでいい。"
          ],
          "sceneId": "stress_high",
          "nextNodeId": "we_home_afterwork_choice"
        },
        {
          "id": "we_home_stress_mid",
          "type": "dialogue",
          "characterId": "mina",
          "text": "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
          "textVariants": [
            "{{stressPct}}%。ちゃんと疲れてる数字だね。今夜は回復を優先しよう。",
            "{{stressPct}}%か。家にいる間は、減らす方向で過ごそう。"
          ],
          "sceneId": "stress_mid",
          "nextNodeId": "we_home_afterwork_choice"
        },
        {
          "id": "we_home_stress_low",
          "type": "dialogue",
          "characterId": "rei",
          "text": "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
          "textVariants": [
            "{{stressPct}}%なら余裕あるね。それでも家は休む場所だよ。",
            "{{stressPct}}%。いい日だったんだね。このまま崩さずに寝よう。"
          ],
          "sceneId": "stress_low",
          "nextNodeId": "we_home_afterwork_choice"
        }
      ]
    },
    {
      "id": "drawing",
      "title": "図面作図",
      "subtitle": "だらだらして進まない・描き始められない・直しが重いとき",
      "description": "止まっている工程（手つかず／準備段階／ベース／核心部分／文字入れ／チェックバック／見直し・送付／だらだら）を聞いて、最初の1手と25分の作図へつなぐシナリオ。",
      "icon": "📐",
      "accentColor": "#7A6FB0",
      "defaultBgmId": "bgm_calm",
      "startNodeId": "dr_entry",
      "nodes": [
        {
          "id": "dr_entry",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "入口：前回のエンディング記憶チェック（図面）",
          "rules": [
            {
              "when": "lastEnding ~= 25分集中・作図 && minsSinceLastRun >= 0 && minsSinceLastRun <= 90",
              "nextNodeId": "dr_cont",
              "label": "作図25分のあと90分以内"
            }
          ],
          "fallbackNodeId": "dr_loc"
        },
        {
          "id": "dr_cont",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "おかえり。さっきの図面、どうだった？",
          "choices": [
            {
              "label": "進んだ。次の所に行く",
              "nextNodeId": "dr_stage",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "途中。もう1区切り描く",
              "nextNodeId": "dr_time",
              "effects": "place = desk, placeLabel = 会社のデスク, microStep = さっきの続きを1か所描く"
            },
            {
              "label": "だらだらして、あまり進まなかった",
              "nextNodeId": "dr_drag",
              "effects": "place = desk, placeLabel = 会社のデスク, loadLabel = 図面：だらだら遅延"
            },
            {
              "label": "細かい所をいじって終わった",
              "nextNodeId": "dr_perfect",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "止まってた",
              "nextNodeId": "dr_ng",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "場所が変わった（タバコ・外・家）",
              "nextNodeId": "dr_loc"
            }
          ]
        },
        {
          "id": "dr_loc",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "図面だね。まず、今どこにいる？",
          "choices": [
            {
              "label": "会社のデスク",
              "nextNodeId": "dr_open",
              "effects": "place = desk, placeLabel = 会社のデスク"
            },
            {
              "label": "タバコ休憩中",
              "nextNodeId": "dr_smoke",
              "effects": "place = smoke, placeLabel = 喫煙所"
            },
            {
              "label": "外にいる（現場・移動・店・車）",
              "nextNodeId": "dr_out",
              "effects": "place = outside, placeLabel = 外"
            },
            {
              "label": "家にいる",
              "nextNodeId": "weak_execution/we_home_when",
              "effects": "place = home, placeLabel = 家"
            }
          ]
        },
        {
          "id": "dr_smoke",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_smoke",
          "text": "",
          "textVariants": [
            {
              "text": "吸いながらでいい。戻って最初に触る図面、1枚だけ決めろ。"
            },
            {
              "text": "頭の中で完成図を描くな。決めるのは最初の1本だけでいい。"
            },
            {
              "text": "一服のあいだに図面は1ミリも進まない。それ吸ったら席だ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_smoke_go"
        },
        {
          "id": "dr_smoke_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "3分で席に戻れ。座ったら図面ファイルを開く。そこまででいい。",
          "actionTitle": "3分：席に戻って図面を開く",
          "timerSeconds": 180,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "まだ戻りたくない",
          "successNodeId": "dr_smoke_back",
          "retryNodeId": "weak_execution/we_smoke_choice"
        },
        {
          "id": "dr_smoke_back",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_smoke_back",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。図面の前に座れたなら、あとは手を動かすだけだよ。"
            },
            {
              "text": "戻れたね。じゃあ、止まってる所を見よう。"
            }
          ],
          "nextNodeId": "dr_open_route",
          "effects": "place = desk, placeLabel = 会社のデスク"
        },
        {
          "id": "dr_out",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "外だね。図面のほうは、今どういう状況？",
          "choices": [
            {
              "label": "現場や打ち合わせで決まったことがある",
              "nextNodeId": "dr_out_memo"
            },
            {
              "label": "これから会社に戻って描く",
              "nextNodeId": "dr_out_back"
            },
            {
              "label": "店や車で止まってる・動きたくない",
              "nextNodeId": "weak_execution/we_out_where"
            }
          ]
        },
        {
          "id": "dr_out_memo",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "忘れないうちに、図面に反映することを3行だけメモしよう。寸法と、変わった所と、確認が要る所。",
          "actionTitle": "2分：図面に反映することを3行メモ",
          "timerSeconds": 120,
          "successLabel": "✓ 書いた",
          "retryLabel": "1行だけ書いた",
          "successNodeId": "dr_out_back",
          "retryNodeId": "dr_out_back"
        },
        {
          "id": "dr_out_back",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "drawing_out_back",
          "text": "",
          "textVariants": [
            {
              "text": "席に着いたら、最初に開くのは図面だ。メールでも予定表でもない。"
            },
            {
              "text": "戻る途中で「ついでに」を足すな。まっすぐ席だ。"
            }
          ],
          "nextNodeId": "dr_out_end"
        },
        {
          "id": "dr_out_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "会社に着いたら、もう一度ここを開いて。どこから描くか、一緒に決めよう。",
          "actionTitle": "会社に戻って図面ファイルを開く",
          "timerMinutes": 15,
          "closingText": "席に着いたら、まず図面。ほかの画面はそのあとでいいよ。"
        },
        {
          "id": "dr_open",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_open",
          "text": "",
          "textVariants": [
            {
              "text": "図面の前にいるんだね。どこで止まってるかだけ、教えて。"
            },
            {
              "text": "図面は一気には完成しない。今日の線を増やすだけでいいよ。"
            },
            {
              "text": "{{hour}}時{{minute}}分。ここから1か所だけ進めよう。"
            },
            {
              "text": "図面が重いんじゃない。「全部描く」と思ってるから重いんだよ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_open_route"
        },
        {
          "id": "dr_open_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "図面：時間帯ルーター",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "dr_late",
              "label": "深夜 23〜5時"
            },
            {
              "when": "hour >= 21",
              "nextNodeId": "dr_night",
              "label": "21〜23時"
            }
          ],
          "fallbackNodeId": "dr_stage"
        },
        {
          "id": "dr_night",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_night",
          "text": "",
          "textVariants": [
            {
              "text": "もう{{hour}}時だ。今夜は1か所描いて終わり。仕上げは明日の朝に回せ。"
            },
            {
              "text": "この時間の「あと少し」は信用するな。図面のあと少しは2時間だ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_stage"
        },
        {
          "id": "dr_late",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "text": "{{hour}}時だぞ。その図面、今夜どうしても出さないとまずいのか？",
          "choices": [
            {
              "label": "今夜中に出さないとまずい",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "load = stay, loadLabel = 図面：今夜提出"
            },
            {
              "label": "明日でも間に合う。帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 図面は明日に回す, loadLabel = 図面：明日に回す"
            },
            {
              "label": "キリの悪い所だけ描いて帰る",
              "nextNodeId": "dr_late_one",
              "effects": "reason = 図面のキリをつけて帰る, loadLabel = 図面：キリをつけて帰る"
            }
          ]
        },
        {
          "id": "dr_late_one",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "10分だけ。今の1か所を閉じて、保存して、明日の最初の1手を図面の端に書いておこう。",
          "actionTitle": "10分：1か所閉じて保存、明日の1手を書く",
          "timerSeconds": 600,
          "successLabel": "✓ 保存した",
          "retryLabel": "終わらないけど保存した",
          "successNodeId": "work_avoidance/sc_pack_up",
          "retryNodeId": "work_avoidance/sc_pack_up"
        },
        {
          "id": "dr_stage",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "その図面、今どこで止まってる？",
          "choices": [
            {
              "label": "手つかず",
              "nextNodeId": "dr_zero",
              "effects": "loadLabel = 図面：手つかず"
            },
            {
              "label": "準備段階（資料・図枠・条件）",
              "nextNodeId": "dr_prep",
              "effects": "loadLabel = 図面：準備段階"
            },
            {
              "label": "ベース（通り芯・壁）",
              "nextNodeId": "dr_base",
              "effects": "loadLabel = 図面：ベース作図"
            },
            {
              "label": "核心部分（納まり・展開・詳細）",
              "nextNodeId": "dr_core",
              "effects": "loadLabel = 図面：核心部分"
            },
            {
              "label": "文字入れ（寸法・凡例）",
              "nextNodeId": "dr_text",
              "effects": "loadLabel = 図面：文字入れ"
            },
            {
              "label": "チェックバック",
              "nextNodeId": "dr_fix",
              "effects": "loadLabel = 図面：チェックバック修正"
            },
            {
              "label": "見直し・送付",
              "nextNodeId": "dr_check",
              "effects": "loadLabel = 図面：見直しと送付"
            },
            {
              "label": "だらだら（別のことに逃げる・進まない）",
              "nextNodeId": "dr_drag",
              "effects": "loadLabel = 図面：だらだら遅延"
            }
          ]
        },
        {
          "id": "dr_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "1枚だけ選ぼう。どれがいちばん近い？",
          "choices": [
            {
              "label": "締切が一番近い図面",
              "nextNodeId": "dr_picked"
            },
            {
              "label": "ほかの図面の元になる図面（平面図など）",
              "nextNodeId": "dr_picked"
            },
            {
              "label": "誰かが待ってる図面",
              "nextNodeId": "dr_picked"
            },
            {
              "label": "選べない・全部気になる",
              "nextNodeId": "dr_pick_list"
            }
          ]
        },
        {
          "id": "dr_pick_list",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "図面名を全部、紙に書き出そう。2分だけ。書けたら、ほかの図面の元になる1枚に丸をつけて。",
          "actionTitle": "2分：図面名を書き出して1枚に丸",
          "timerSeconds": 120,
          "successLabel": "✓ 丸をつけた",
          "retryLabel": "書いたけど選べない",
          "successNodeId": "dr_picked",
          "retryNodeId": "dr_pick_force"
        },
        {
          "id": "dr_pick_force",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_pick_force",
          "text": "",
          "textVariants": [
            {
              "text": "迷うなら平面だ。ほかの図面は全部そこから起こすんだからな。"
            },
            {
              "text": "選べないなら、書いた紙の一番上だ。順番より着手だ。"
            }
          ],
          "nextNodeId": "dr_picked"
        },
        {
          "id": "dr_picked",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_picked",
          "text": "",
          "textVariants": [
            {
              "text": "それ1枚だ。残りのファイルは閉じろ。"
            },
            {
              "text": "決まったな。ほかの図面は、これが進むまで存在しないと思え。"
            }
          ],
          "nextNodeId": "dr_stage",
          "effects": "drawingPicked = 1"
        },
        {
          "id": "dr_zero",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_zero",
          "text": "",
          "textVariants": [
            {
              "text": "手つかずか。なら最初の仕事は「描く」じゃない。「開く」だ。"
            },
            {
              "text": "白紙が一番重い。1本引けば、もう白紙じゃない。"
            },
            {
              "text": "図面1枚、資料整理から印刷まで8時間はかかる。後ろに回すほど首が絞まるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_zero_pick"
        },
        {
          "id": "dr_zero_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "手をつけられない理由、どれが近い？",
          "choices": [
            {
              "label": "ただ重くて開けない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 図面ファイルを開いて全体を眺める"
            },
            {
              "label": "まだ間に合うと思ってる",
              "nextNodeId": "dr_zero_later"
            },
            {
              "label": "何枚もあって、どれから描くか決まらない",
              "nextNodeId": "dr_pick",
              "showIf": "drawingPicked != 1"
            },
            {
              "label": "資料や条件がそろってない",
              "nextNodeId": "dr_prep",
              "effects": "loadLabel = 図面：準備段階"
            }
          ]
        },
        {
          "id": "dr_zero_later",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_zero_later",
          "text": "",
          "textVariants": [
            {
              "text": "「まだ間に合う」で始めた図面が、間に合ったことあるか？ 今日1本引いとけ。"
            },
            {
              "text": "余裕があるうちに触ると、足りない資料が早く分かる。それだけで勝ちだ。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 図面ファイルを作って図面名だけ入れる"
        },
        {
          "id": "dr_prep",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_prep",
          "text": "",
          "textVariants": [
            {
              "text": "準備は、描き始めるためにやるもの。全部そろえるのが目的じゃないよ。"
            },
            {
              "text": "準備が8割そろったら、もう描いていい。残りは描きながら足そう。"
            },
            {
              "text": "準備が一番、仕事した気になれるんだよ。図面はまだ白いままだからね。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_prep_pick"
        },
        {
          "id": "dr_prep_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "準備の、どこで止まってる？",
          "choices": [
            {
              "label": "資料が散らばってる",
              "nextNodeId": "dr_zero_docs"
            },
            {
              "label": "図枠やファイルの用意が面倒",
              "nextNodeId": "dr_time",
              "effects": "microStep = 前の案件のファイルを複製して図面名だけ書き換える"
            },
            {
              "label": "寸法や条件が足りない",
              "nextNodeId": "dr_missing"
            },
            {
              "label": "調べもの・資料集めが終わらない",
              "nextNodeId": "dr_prep_over"
            }
          ]
        },
        {
          "id": "dr_prep_over",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_prep_over",
          "text": "",
          "textVariants": [
            {
              "text": "集めるのはそこで終わりだ。足りないかどうかは、描けば分かる。"
            },
            {
              "text": "その資料、あと1個見つけたら描けるのか？ 違うなら今描け。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 調べものの画面を閉じて最初の線を1本引く"
        },
        {
          "id": "dr_zero_docs",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "全部は集めなくていい。この1枚に要る資料を3つだけ、同じ場所に出そう。",
          "actionTitle": "3分：要る資料を3つだけ出す",
          "timerSeconds": 180,
          "successLabel": "✓ 出した",
          "retryLabel": "見つからないものがある",
          "successNodeId": "dr_zero_docs_ok",
          "retryNodeId": "dr_missing"
        },
        {
          "id": "dr_zero_docs_ok",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_zero_docs_ok",
          "text": "",
          "textVariants": [
            {
              "text": "3つあれば描き始められるよ。足りない分は、描きながら分かるから。"
            },
            {
              "text": "資料整理はここまで。続けると、整理だけで一日が終わっちゃう。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 資料を横に置いて最初の線を1本引く"
        },
        {
          "id": "dr_missing",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "足りないのは、どういう情報？",
          "choices": [
            {
              "label": "誰かに聞けば分かる",
              "nextNodeId": "dr_time",
              "effects": "microStep = 足りない条件を1行で聞くメッセージを送る"
            },
            {
              "label": "もう聞いてて、返事待ち",
              "nextNodeId": "dr_time",
              "effects": "microStep = 仮の寸法で描いて、仮の所に印をつける"
            },
            {
              "label": "現場で測らないと分からない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 現場で測る所を3つ書き出す"
            },
            {
              "label": "何が足りないのかも分からない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 分かっている所だけ描いて、空いた所に丸をつける"
            }
          ]
        },
        {
          "id": "dr_base",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_base",
          "text": "",
          "textVariants": [
            {
              "text": "ベースは考える工程じゃなくて、写す工程だよ。迷ったら資料の通りに引こう。"
            },
            {
              "text": "ベースが終われば、図面は半分できたように見える。まずそこまで行こう。"
            }
          ],
          "nextNodeId": "dr_base_pick"
        },
        {
          "id": "dr_base_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "ベースの、どこで止まってる？",
          "choices": [
            {
              "label": "最初の1本が引けない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 通り芯か壁の線を1本だけ引く"
            },
            {
              "label": "元の図面や現場と寸法が合わない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 合わない寸法を1か所だけ書き出して確認先を決める"
            },
            {
              "label": "線やレイヤーをきれいにしたくて進まない",
              "nextNodeId": "dr_perfect"
            },
            {
              "label": "単純作業で気が散る",
              "nextNodeId": "dr_time",
              "effects": "microStep = 壁1面ぶんだけ描く"
            }
          ]
        },
        {
          "id": "dr_core",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_core",
          "text": "",
          "textVariants": [
            {
              "text": "一番頭を使う所だね。画面の中だけで考えると固まるよ。"
            },
            {
              "text": "核心部分で止まるのは普通。決まってないことを、線で決めようとしてるからだよ。"
            },
            {
              "text": "考えてるつもりで、同じ所を拡大したり縮小したりしてない？",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_core_pick"
        },
        {
          "id": "dr_core_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "核心部分の、何が引っかかってる？",
          "choices": [
            {
              "label": "納まりが決まらない",
              "nextNodeId": "dr_core_sketch"
            },
            {
              "label": "どこから描けばいいか分からない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 一番不安な1か所を枠で囲んで、そこだけ描く"
            },
            {
              "label": "上司や先方の判断がないと進めない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 案を2つに絞って、どちらがいいか聞く文を1行書く"
            },
            {
              "label": "同じ所を何度も描き直してる",
              "nextNodeId": "dr_perfect"
            }
          ]
        },
        {
          "id": "dr_core_sketch",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "画面から離れて、紙に手で描こう。5分で1案だけ。汚くていいし、正解じゃなくていい。",
          "actionTitle": "5分：紙に手描きで1案",
          "timerSeconds": 300,
          "successLabel": "✓ 1案描けた",
          "retryLabel": "描けなかった",
          "successNodeId": "dr_core_sketch_ok",
          "retryNodeId": "dr_core_sketch_ng"
        },
        {
          "id": "dr_core_sketch_ok",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_core_sketch_ok",
          "text": "",
          "textVariants": [
            {
              "text": "それでいい。まずその案で図面にしろ。ダメなら直せばいいだけだ。"
            },
            {
              "text": "案が1個あれば、聞くこともできるし直すこともできる。画面に戻れ。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 手描きの案をそのまま線にする"
        },
        {
          "id": "dr_core_sketch_ng",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_core_sketch_ng",
          "text": "",
          "textVariants": [
            {
              "text": "描けなかったなら、一人で決める所じゃないのかも。似た図面を1枚借りよう。"
            },
            {
              "text": "大丈夫。ゼロから考えなくていいよ。前の案件に、似た納まりがあるはず。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 似た納まりの過去図面を1枚開く"
        },
        {
          "id": "dr_text",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_text",
          "text": "",
          "textVariants": [
            {
              "text": "文字入れは軽く見ないで。文字入れと印刷だけで4時間以上かかったこと、あったよね。"
            },
            {
              "text": "単純作業だから、逆に気が散りやすいよ。種類を1つに絞って進めよう。"
            },
            {
              "text": "ここまで来たら終わりは近い。でも時間は多めに見ておこう。"
            }
          ],
          "nextNodeId": "dr_text_pick"
        },
        {
          "id": "dr_text_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "どれか1種類だけやろう。どれにする？",
          "choices": [
            {
              "label": "寸法",
              "nextNodeId": "dr_time",
              "effects": "microStep = 外側の寸法を1列だけ入れる"
            },
            {
              "label": "部屋名・仕上げ・引出し文字",
              "nextNodeId": "dr_time",
              "effects": "microStep = 引出し文字を1か所だけ入れる"
            },
            {
              "label": "凡例・図面名・図枠の文字",
              "nextNodeId": "dr_time",
              "effects": "microStep = 図枠の図面名と縮尺と日付を入れる"
            },
            {
              "label": "文字の位置や大きさが気になって進まない",
              "nextNodeId": "dr_perfect"
            }
          ]
        },
        {
          "id": "dr_fix",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_fix",
          "text": "",
          "textVariants": [
            {
              "text": "赤字がたくさん返ってくると、開くのもしんどいよね。でも赤字は、直せば終わるリストだよ。"
            },
            {
              "text": "チェックバックはダメ出しじゃなくて、あと何をすれば通るかの答えだよ。"
            },
            {
              "text": "全部いっぺんに見なくていいからね。1個ずつ消していこう。"
            }
          ],
          "nextNodeId": "dr_fix_pick"
        },
        {
          "id": "dr_fix_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "修正の、どこで止まってる？",
          "choices": [
            {
              "label": "指摘が多すぎて見たくない",
              "nextNodeId": "dr_fix_number"
            },
            {
              "label": "指摘の意味が分からない",
              "nextNodeId": "dr_time",
              "effects": "microStep = 分からない指摘を1つだけ確認する文を書く"
            },
            {
              "label": "1か所直すと、ほかの図面もずれる",
              "nextNodeId": "dr_time",
              "effects": "microStep = 影響する図面名を書き出して、元の図面から直す"
            },
            {
              "label": "納得いかない・直したくない",
              "nextNodeId": "dr_fix_feel"
            }
          ]
        },
        {
          "id": "dr_fix_number",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "直さなくていいから、指摘に番号だけ振ろう。数が分かれば、終わりが見えるよ。",
          "actionTitle": "2分：指摘に番号を振る",
          "timerSeconds": 120,
          "successLabel": "✓ 振った",
          "retryLabel": "途中まで振った",
          "successNodeId": "dr_fix_numbered",
          "retryNodeId": "dr_fix_numbered"
        },
        {
          "id": "dr_fix_numbered",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_fix_numbered",
          "text": "",
          "textVariants": [
            {
              "text": "数えたら、思ったより少なかっただろ。軽いやつから1個消せ。"
            },
            {
              "text": "番号がついたら、あとは消すだけだ。1個消したら線を引け。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 一番軽い指摘を1個直して番号を消す"
        },
        {
          "id": "dr_fix_feel",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "drawing_fix_feel",
          "text": "",
          "textVariants": [
            {
              "text": "納得いかないまま直すのは、しんどいよね。言いたいことは1行だけメモして、横に置いておこう。"
            },
            {
              "text": "頑張って描いた図面だもんね。気持ちはメモに残して、手は軽い指摘からにしよう。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 言いたいことを1行メモして、軽い指摘を1個直す"
        },
        {
          "id": "dr_check",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "見るのは5つだけ。図面名、縮尺、日付、寸法の抜け、図面どうしの食い違い。画面じゃなくて、できれば紙で。",
          "actionTitle": "5分：5点だけ見直す",
          "timerSeconds": 300,
          "successLabel": "✓ 見た",
          "retryLabel": "見る気力がない",
          "successNodeId": "dr_check_result",
          "retryNodeId": "dr_check_tired"
        },
        {
          "id": "dr_check_tired",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_check_tired",
          "text": "",
          "textVariants": [
            {
              "text": "疲れてると、見てるようで見えてないよ。図面名と日付だけ見て、あとは誰かの目を借りよう。"
            },
            {
              "text": "全部見なくて大丈夫。先方の名前と日付、そこだけ間違えなければいいよ。"
            }
          ],
          "nextNodeId": "dr_check_result"
        },
        {
          "id": "dr_check_result",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "どうだった？",
          "choices": [
            {
              "label": "直す所はない。出せる",
              "nextNodeId": "dr_send"
            },
            {
              "label": "小さい直しがある",
              "nextNodeId": "dr_time",
              "effects": "microStep = 見つけた直しを1か所だけ直す"
            },
            {
              "label": "大きい間違いを見つけた",
              "nextNodeId": "dr_check_big"
            },
            {
              "label": "なんとなく不安で出せない",
              "nextNodeId": "dr_send_fear"
            }
          ]
        },
        {
          "id": "dr_check_big",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_check_big",
          "text": "",
          "textVariants": [
            {
              "text": "出す前に見つかってよかった。慌てて直すとほかもずれるから、影響する図面を先に書き出そう。"
            },
            {
              "text": "見つけたのは手柄だよ。直しで遅れそうなら、先に一報だけ入れておこう。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 間違いの影響が出る図面名を書き出す"
        },
        {
          "id": "dr_send_fear",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_send_fear",
          "text": "",
          "textVariants": [
            {
              "text": "その不安は、見直しても消えない。出して、見てもらって消すもんだ。"
            },
            {
              "text": "完璧な図面を遅れて出すより、8割の図面を今日出せ。",
              "tag": "strong"
            },
            {
              "text": "赤字が返ってくるのは普通だ。抱えてる間は誰も助けられないぞ。"
            }
          ],
          "nextNodeId": "dr_send"
        },
        {
          "id": "dr_send",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "PDFにして、宛先を入れて、送れ。本文は1行でいい。",
          "actionTitle": "5分：PDFにして送る",
          "timerSeconds": 300,
          "successLabel": "✓ 送った",
          "retryLabel": "まだ送れない",
          "successNodeId": "dr_sent",
          "retryNodeId": "dr_send_ng"
        },
        {
          "id": "dr_send_ng",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_send_ng",
          "text": "",
          "textVariants": [
            {
              "text": "じゃあ、送る手前まで作ろう。宛先と件名と添付だけ。押すのはそのあとでいいよ。"
            },
            {
              "text": "どこで止まったかな。まず下書きだけ作ってみよう。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 宛先と件名を入れて図面を添付する"
        },
        {
          "id": "dr_sent",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "送付後：時間帯判定",
          "rules": [
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "dr_sent_night",
              "label": "夜は撤収へ"
            }
          ],
          "fallbackNodeId": "dr_sent_day"
        },
        {
          "id": "dr_sent_night",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "drawing_sent_night",
          "text": "",
          "textVariants": [
            {
              "text": "出したな。今日はもう終わりだ。次の図面は開くな。"
            },
            {
              "text": "よく出した。あとは帰るだけだ。"
            }
          ],
          "nextNodeId": "work_avoidance/sc_pack_up",
          "effects": "reason = 図面を送った"
        },
        {
          "id": "dr_sent_day",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "drawing_sent_day",
          "text": "",
          "textVariants": [
            {
              "text": "出せたね。おつかれさま。今いちばん大変な所を越えたよ。"
            },
            {
              "text": "送れたね。返事が来るまで、その図面のことは忘れていいよ。"
            }
          ],
          "nextNodeId": "dr_sent_end"
        },
        {
          "id": "dr_sent_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "5分だけ席を立って、水を飲もう。戻ったら、次の1枚を選べばいい。",
          "actionTitle": "5分休憩：席を立って水を飲む",
          "timerMinutes": 5,
          "closingText": "1枚出した。それは今日の確かな前進だよ。"
        },
        {
          "id": "dr_perfect",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_perfect",
          "text": "",
          "textVariants": [
            {
              "text": "それは作図じゃない。磨いてるだけだ。"
            },
            {
              "text": "線の見た目を直しても、図面は1枚も進まないぞ。"
            },
            {
              "text": "きれいな未完成より、汚い完成だ。整えるのは最後の30分でいい。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_perfect_pick"
        },
        {
          "id": "dr_perfect_pick",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今気になってる所、どう扱う？",
          "choices": [
            {
              "label": "印だけつけて先へ進む",
              "nextNodeId": "dr_time",
              "effects": "microStep = 気になる所に印をつけて次の線を引く"
            },
            {
              "label": "10分だけ直して終わりにする",
              "nextNodeId": "dr_perfect_limit"
            },
            {
              "label": "ほかの所を描く",
              "nextNodeId": "dr_stage"
            }
          ]
        },
        {
          "id": "dr_perfect_limit",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "10分たったら、途中でも手を止めてね。そこで先へ進もう。",
          "actionTitle": "10分だけ直す（延長なし）",
          "timerSeconds": 600,
          "successLabel": "✓ 止めた",
          "retryLabel": "まだ直したい",
          "successNodeId": "dr_perfect_done",
          "retryNodeId": "dr_perfect_stop"
        },
        {
          "id": "dr_perfect_done",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_perfect_done",
          "text": "",
          "textVariants": [
            {
              "text": "止められたね。それが一番むずかしいんだよ。次の線に行こう。"
            },
            {
              "text": "よし、ここまで。続きは見直しのときに。"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = まだ描いていない所の線を1本引く"
        },
        {
          "id": "dr_perfect_stop",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_perfect_stop",
          "text": "",
          "textVariants": [
            {
              "text": "延長は無しだ。印をつけて次に行け。"
            },
            {
              "text": "その10分を3回やったら、文字入れの時間が消えるぞ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "dr_time",
          "effects": "microStep = 気になる所に印をつけて次の線を引く"
        },
        {
          "id": "dr_drag",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag",
          "text": "",
          "textVariants": [
            {
              "text": "だらだらしてるって気づけたね。気づいた今が、戻るタイミングだよ。"
            },
            {
              "text": "逃げたくなるのは、図面が重いから。だらしないからじゃないよ。"
            },
            {
              "text": "{{hour}}時{{minute}}分。ここまでの分は置いておいて、今から取り返そう。"
            },
            {
              "text": "責めないから、何に流れてたかだけ教えて。離れ方が変わるから。"
            }
          ],
          "nextNodeId": "dr_drag_where"
        },
        {
          "id": "dr_drag_where",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何に流れてた？ いちばん近いのを選んで。",
          "choices": [
            {
              "label": "YouTube",
              "nextNodeId": "dr_esc_yt",
              "effects": "reason = YouTube"
            },
            {
              "label": "SNS",
              "nextNodeId": "dr_esc_sns",
              "effects": "reason = SNS"
            },
            {
              "label": "AI",
              "nextNodeId": "dr_esc_ai",
              "effects": "reason = AI"
            },
            {
              "label": "ゲーム",
              "nextNodeId": "dr_esc_game",
              "effects": "reason = ゲーム"
            },
            {
              "label": "やけ食い",
              "nextNodeId": "dr_esc_eat",
              "effects": "reason = やけ食い"
            },
            {
              "label": "アプリ作り",
              "nextNodeId": "dr_esc_app",
              "effects": "reason = アプリ作り"
            },
            {
              "label": "逃げてはいない。ただ進まない",
              "nextNodeId": "dr_drag_fact",
              "effects": "reason = 作図が進まない"
            }
          ]
        },
        {
          "id": "dr_esc_yt",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_yt",
          "text": "",
          "textVariants": [
            {
              "text": "次の動画が勝手に始まるから、キリのいい所は来ないんだよ。途中で閉じるのが正解。"
            },
            {
              "text": "見たい動画は逃げないよ。「後で見る」に入れて、続きは家で風呂のあとにしよう。"
            },
            {
              "text": "動画を見てる間は、図面のこと考えなくて済むもんね。でも閉じたほうが早く楽になるよ。"
            }
          ],
          "nextNodeId": "dr_esc_yt_go"
        },
        {
          "id": "dr_esc_yt_go",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今の動画を途中で止めて、「後で見る」に入れて閉じよう。スマホは伏せて、手の届かない所へ。",
          "actionTitle": "30秒：動画を止めて、スマホを遠くに置く",
          "timerSeconds": 30,
          "successLabel": "✓ 閉じた",
          "retryLabel": "まだ見てる",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_esc_yt_ng"
        },
        {
          "id": "dr_esc_yt_ng",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "じゃあ、音だけ消して画面を伏せよう。それだけで引っ張られにくくなるよ。",
          "actionTitle": "10秒：音を消して画面を伏せる",
          "timerSeconds": 10,
          "successLabel": "✓ 伏せた",
          "retryLabel": "離れられない",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_drag_tired"
        },
        {
          "id": "dr_esc_sns",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_sns",
          "text": "",
          "textVariants": [
            {
              "text": "ちょっと見るだけのつもりが、終わりが無いんだよね。終わりが無いものは、こっちで終わらせよう。"
            },
            {
              "text": "人の近況を見てると、自分の図面がよけい重く見えるよね。いったん閉じよう。"
            }
          ],
          "nextNodeId": "dr_esc_sns_go"
        },
        {
          "id": "dr_esc_sns_go",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "アプリを閉じて、通知を切ろう。返事が要るものがあったら、相手の名前だけメモ。返すのは図面のあと。",
          "actionTitle": "30秒：SNSを閉じて通知を切る",
          "timerSeconds": 30,
          "successLabel": "✓ 閉じた",
          "retryLabel": "気になって閉じられない",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_esc_sns_ng"
        },
        {
          "id": "dr_esc_sns_ng",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_sns_ng",
          "text": "",
          "textVariants": [
            {
              "text": "じゃあ、スマホを鞄か引き出しに入れるだけ。見えないと、気になる回数が減るよ。"
            },
            {
              "text": "次に見る時間だけ決めよう。25分後に見ていいって決めれば、今は置けるよ。"
            }
          ],
          "nextNodeId": "dr_drag_first"
        },
        {
          "id": "dr_esc_ai",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "AIは図面にも使えるもんね。さっきのは、どっちだった？",
          "choices": [
            {
              "label": "今描いてる図面のことを聞いてた",
              "nextNodeId": "dr_esc_ai_work"
            },
            {
              "label": "図面と関係ない話・調べもの",
              "nextNodeId": "dr_esc_ai_off"
            },
            {
              "label": "段取りや指示書をずっと練ってた",
              "nextNodeId": "dr_esc_ai_plan"
            },
            {
              "label": "アプリ作りの相談をしてた",
              "nextNodeId": "dr_esc_app",
              "effects": "reason = アプリ作り"
            }
          ]
        },
        {
          "id": "dr_esc_ai_work",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_ai_work",
          "text": "",
          "textVariants": [
            {
              "text": "それは作業のうちだね。ただ、聞いたら次は描く番。答えを1個、図面に入れてから次を聞こう。"
            },
            {
              "text": "使い方は合ってるよ。目安は、聞いた回数より線が増えてるかどうか。1個もらったら1か所描こう。"
            }
          ],
          "nextNodeId": "dr_drag_touch",
          "effects": "microStep = 聞いて分かったことを1か所だけ図面に入れる"
        },
        {
          "id": "dr_esc_ai_off",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_ai_off",
          "text": "",
          "textVariants": [
            {
              "text": "話すと気が紛れるよね。続きは図面のあとでも、ちゃんと話せるよ。"
            },
            {
              "text": "気になったことは1行メモして、画面を閉じよう。答えは後でも変わらないから。"
            }
          ],
          "nextNodeId": "dr_esc_ai_go"
        },
        {
          "id": "dr_esc_ai_plan",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_ai_plan",
          "text": "",
          "textVariants": [
            {
              "text": "段取りはもう十分。練るほど安心するけど、図面の線はまだ増えてないよ。"
            },
            {
              "text": "段取りの1番目だけ残して、あとは閉じよう。2番目は1番目が終わってから。"
            }
          ],
          "nextNodeId": "dr_esc_ai_go"
        },
        {
          "id": "dr_esc_ai_go",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今の話を1行だけメモして、AIの画面を閉じよう。開くのは、図面で聞くことができたときだけ。",
          "actionTitle": "30秒：1行メモしてAIを閉じる",
          "timerSeconds": 30,
          "successLabel": "✓ 閉じた",
          "retryLabel": "もう1個だけ聞きたい",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_esc_ai_ng"
        },
        {
          "id": "dr_esc_ai_ng",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_ai_ng",
          "text": "",
          "textVariants": [
            {
              "text": "その1個、図面のことか？ 違うならメモだ。25分後に聞けばいい。"
            },
            {
              "text": "聞きたいことを紙に書いとけ。描いてるうちに、半分は要らなくなる。"
            }
          ],
          "nextNodeId": "dr_drag_first"
        },
        {
          "id": "dr_esc_game",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_game",
          "text": "",
          "textVariants": [
            {
              "text": "ゲームは、やった分だけ進むから気持ちいいんだよな。図面も1か所ずつなら同じだ。"
            },
            {
              "text": "キリのいい所を待つと、次のキリが来る。今の所で保存して閉じよう。"
            },
            {
              "text": "続きは今日の仕事が終わってからのほうが、気楽に遊べるぞ。"
            }
          ],
          "nextNodeId": "dr_esc_game_go"
        },
        {
          "id": "dr_esc_game_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今の所で終わらせて、アプリごと閉じよう。スマホは鞄へ。",
          "actionTitle": "1分：ゲームを閉じて鞄に入れる",
          "timerSeconds": 60,
          "successLabel": "✓ しまった",
          "retryLabel": "あと1回だけやりたい",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_esc_game_ng"
        },
        {
          "id": "dr_esc_game_ng",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_game_ng",
          "text": "",
          "textVariants": [
            {
              "text": "やりたい気持ちはそのままでいいよ。先に30秒だけ図面に触って、それでもやりたかったら考えよう。"
            },
            {
              "text": "あと1回は、図面を1か所描いたあとのごほうびにしよう。"
            }
          ],
          "nextNodeId": "dr_drag_first"
        },
        {
          "id": "dr_esc_eat",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "drawing_esc_eat",
          "text": "",
          "textVariants": [
            {
              "text": "食べて落ち着こうとしたんだね。それだけしんどかったんだと思う。自分を責めなくていいよ。"
            },
            {
              "text": "お腹じゃなくて、気持ちのほうが減ってたのかもね。食べたことは、もう気にしなくて大丈夫。"
            }
          ],
          "nextNodeId": "dr_esc_eat_how"
        },
        {
          "id": "dr_esc_eat_how",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、体はどんな感じ？",
          "choices": [
            {
              "label": "まだ食べたい・手が止まらない",
              "nextNodeId": "dr_esc_eat_go"
            },
            {
              "label": "食べすぎて眠い・だるい",
              "nextNodeId": "dr_drag_tired"
            },
            {
              "label": "落ち着いてきた",
              "nextNodeId": "dr_drag_first"
            },
            {
              "label": "気持ちがしんどい",
              "nextNodeId": "dr_esc_eat_talk"
            }
          ]
        },
        {
          "id": "dr_esc_eat_go",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "無理に我慢しなくていいよ。残りを一回机の外に置いて、水かお茶をゆっくり飲もう。",
          "actionTitle": "2分：残りを机の外へ → 水かお茶",
          "timerSeconds": 120,
          "successLabel": "✓ 飲んだ",
          "retryLabel": "まだ落ち着かない",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_drag_tired"
        },
        {
          "id": "dr_esc_eat_talk",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "drawing_esc_eat_talk",
          "text": "",
          "textVariants": [
            {
              "text": "しんどいね。何が一番重いか、1行だけ紙に書いてみよう。図面はそのあとでいいよ。"
            },
            {
              "text": "一人で抱えなくていいよ。続くようなら、話せる人に話してみて。今は一番軽い所だけ触ろう。"
            }
          ],
          "nextNodeId": "dr_drag_late"
        },
        {
          "id": "dr_esc_app",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_esc_app",
          "text": "またアプリ作ってない？",
          "textVariants": [
            {
              "text": "またアプリ作ってない？"
            }
          ],
          "nextNodeId": "dr_esc_app_why"
        },
        {
          "id": "dr_esc_app_why",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_app_why",
          "text": "",
          "textVariants": [
            {
              "text": "アプリ作りは仕事をしてる気になれるから、逃げてるって気づきにくいんだよね。このアプリをいじるのも同じだよ。"
            },
            {
              "text": "役に立つものを作ってるのは本当。でも今日待たれてるのは、図面のほうだよ。"
            },
            {
              "text": "思いつきは消えないように1行だけ残そう。残せば、安心して閉じられるよ。"
            }
          ],
          "nextNodeId": "dr_esc_app_go"
        },
        {
          "id": "dr_esc_app_go",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "思いつきを1行だけメモして、作りかけの画面を閉じよう。動かなくても、途中のままで大丈夫。",
          "actionTitle": "1分：思いつきを1行メモして閉じる",
          "timerSeconds": 60,
          "successLabel": "✓ メモして閉じた",
          "retryLabel": "キリが悪い",
          "successNodeId": "dr_drag_first",
          "retryNodeId": "dr_esc_app_ng"
        },
        {
          "id": "dr_esc_app_ng",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_esc_app_ng",
          "text": "",
          "textVariants": [
            {
              "text": "「次にやること」を1行書け。それがキリだ。続きは仕事が終わってからな。"
            },
            {
              "text": "直しかけで気持ち悪いのは分かる。でも誰も困らない。図面は待ってる人がいる。"
            }
          ],
          "nextNodeId": "dr_drag_first"
        },
        {
          "id": "dr_drag_first",
          "type": "choice",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "おかえり。図面の一手、どれなら触れそう？",
          "choices": [
            {
              "label": "開いて、最後に描いた所を見る",
              "nextNodeId": "dr_drag_touch",
              "effects": "microStep = 図面を開いて最後に描いた所を見る"
            },
            {
              "label": "線を1本だけ引く",
              "nextNodeId": "dr_drag_touch",
              "effects": "microStep = 線を1本だけ引く"
            },
            {
              "label": "寸法か文字を1個だけ入れる",
              "nextNodeId": "dr_drag_touch",
              "effects": "microStep = 寸法か文字を1個だけ入れる"
            },
            {
              "label": "締切が気になって触れない",
              "nextNodeId": "dr_drag_late"
            }
          ]
        },
        {
          "id": "dr_drag_touch",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "30秒だけ、『{{microStep}}』。続けるかどうかは、そのあと決めればいいよ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ 触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "dr_drag_touched",
          "retryNodeId": "dr_ng"
        },
        {
          "id": "dr_drag_touched",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "drawing_drag_touched",
          "text": "",
          "textVariants": [
            {
              "text": "戻れたね。逃げた先から自分で帰ってこられた。それが一番むずかしい所だよ。"
            },
            {
              "text": "触れたね。もう図面の側にいるよ。この流れで15分だけいこう。"
            }
          ],
          "nextNodeId": "dr_drag_goal"
        },
        {
          "id": "dr_drag_fact",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "責めるためじゃなくて、現在地を知るために1つだけ。この1時間で図面に増えたものを、紙に書いてみて。ゼロならゼロでいいよ。",
          "actionTitle": "1分：この1時間で増えたものを書く",
          "timerSeconds": 60,
          "successLabel": "✓ 書いた",
          "retryLabel": "ほとんど増えてなかった",
          "successNodeId": "dr_drag_late",
          "retryNodeId": "dr_drag_zero"
        },
        {
          "id": "dr_drag_zero",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_zero",
          "text": "",
          "textVariants": [
            {
              "text": "正直に見られたね。それができる人は立て直せるよ。"
            },
            {
              "text": "ゼロでも大丈夫。気づかないまま夜になるより、ずっといいよ。"
            }
          ],
          "nextNodeId": "dr_drag_late"
        },
        {
          "id": "dr_drag_late",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "締切に対しては、今どのくらい？",
          "choices": [
            {
              "label": "締切はまだ先。でも予定より遅れてる",
              "nextNodeId": "dr_drag_why"
            },
            {
              "label": "このペースだと間に合わない",
              "nextNodeId": "dr_drag_cut"
            },
            {
              "label": "もう過ぎてる",
              "nextNodeId": "dr_drag_report"
            },
            {
              "label": "締切をはっきり決めてない",
              "nextNodeId": "dr_drag_noline"
            }
          ]
        },
        {
          "id": "dr_drag_noline",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_drag_noline",
          "text": "",
          "textVariants": [
            {
              "text": "締切が無い仕事は、誰がやっても伸びる。先に線を引こう。"
            },
            {
              "text": "終わりが無いから伸びるんだ。今日どこまでかを決めろ。"
            }
          ],
          "nextNodeId": "dr_drag_cut"
        },
        {
          "id": "dr_drag_cut",
          "type": "choice",
          "characterId": "rei",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "全部やろうとすると、もっと遅れるよ。今日の図面、どこまでできたら合格にする？",
          "choices": [
            {
              "label": "描く範囲を減らす（大事な所だけ）",
              "nextNodeId": "dr_drag_cut_ok",
              "effects": "cutLine = 大事な所だけ描く"
            },
            {
              "label": "細かい納まりは後日に回す",
              "nextNodeId": "dr_drag_cut_ok",
              "effects": "cutLine = 細かい納まりは後日"
            },
            {
              "label": "途中の状態で一回見てもらう",
              "nextNodeId": "dr_drag_cut_ok",
              "effects": "cutLine = 途中で一回見てもらう"
            },
            {
              "label": "減らせない。遅れると連絡する",
              "nextNodeId": "dr_drag_report"
            }
          ]
        },
        {
          "id": "dr_drag_cut_ok",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_cut_ok",
          "text": "",
          "textVariants": [
            {
              "text": "よし、今日の合格は『{{cutLine}}』。それ以外は今日の仕事じゃない。"
            },
            {
              "text": "『{{cutLine}}』だな。紙に書いて画面の横に貼れ。増やすなよ。"
            }
          ],
          "nextNodeId": "dr_drag_why"
        },
        {
          "id": "dr_drag_report",
          "type": "action",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "遅れより、黙ってるほうが信用を減らす。「いつ出せるか」を1行で送れ。言い訳は要らない。",
          "actionTitle": "2分：出せる日時を1行で連絡",
          "timerSeconds": 120,
          "successLabel": "✓ 連絡した",
          "retryLabel": "まだ送れない",
          "successNodeId": "dr_drag_report_ok",
          "retryNodeId": "dr_drag_report_ng"
        },
        {
          "id": "dr_drag_report_ok",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_report_ok",
          "text": "",
          "textVariants": [
            {
              "text": "言えたね。隠してる重さが無くなった分、手が動きやすくなるよ。"
            },
            {
              "text": "えらい。それを言うのが一番しんどかったよね。"
            }
          ],
          "nextNodeId": "dr_drag_why"
        },
        {
          "id": "dr_drag_report_ng",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_report_ng",
          "text": "",
          "textVariants": [
            {
              "text": "じゃあ、先に15分だけ進めよう。進んだ分が見えたら、出せる日時も言いやすくなるよ。"
            },
            {
              "text": "下書きだけ残しておいて。15分描いたあとで、もう一回見よう。"
            }
          ],
          "nextNodeId": "dr_drag_why"
        },
        {
          "id": "dr_drag_why",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "進まない理由、いちばん近いのはどれ？",
          "choices": [
            {
              "label": "やっぱり別のことに流れてる",
              "nextNodeId": "dr_drag_where"
            },
            {
              "label": "ぼんやり画面を見てる・手が遅い",
              "nextNodeId": "dr_drag_slow"
            },
            {
              "label": "同じ所を何度も直してる",
              "nextNodeId": "dr_perfect"
            },
            {
              "label": "時間があると思って伸ばしてる",
              "nextNodeId": "dr_drag_stretch"
            },
            {
              "label": "疲れて頭が回ってない",
              "nextNodeId": "dr_drag_tired"
            },
            {
              "label": "終わらせるのが怖い・次の仕事が嫌",
              "nextNodeId": "dr_drag_fear"
            }
          ]
        },
        {
          "id": "dr_drag_slow",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_slow",
          "text": "",
          "textVariants": [
            {
              "text": "次に描くものが決まってないと、手は遅くなるよ。やることを小さく言い切ろう。"
            },
            {
              "text": "ぼんやりするのは、「図面を進める」が大きすぎるから。15分ぶんに切ろう。"
            }
          ],
          "nextNodeId": "dr_drag_goal"
        },
        {
          "id": "dr_drag_stretch",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "drawing_drag_stretch",
          "text": "",
          "textVariants": [
            {
              "text": "3時間あれば3時間かける。15分しか無ければ15分で描く。人間はそういうもんだ。"
            },
            {
              "text": "余裕は最後の文字入れに取っておこう。あそこが一番時間を食うからな。"
            }
          ],
          "nextNodeId": "dr_drag_goal"
        },
        {
          "id": "dr_drag_tired",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "疲れたまま座ってても、図面は進まないよ。5分だけ席を立って、顔を洗って水を飲もう。スマホは置いていってね。",
          "actionTitle": "5分：席を立つ → 顔を洗う → 水",
          "timerSeconds": 300,
          "successLabel": "✓ 戻ってきた",
          "retryLabel": "まだ回らない",
          "successNodeId": "dr_drag_goal",
          "retryNodeId": "dr_drag_tired_route"
        },
        {
          "id": "dr_drag_tired_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "だらだら：疲労の時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "label": "18〜5時は撤収"
            }
          ],
          "fallbackNodeId": "dr_drag_easy"
        },
        {
          "id": "dr_drag_easy",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_easy",
          "text": "",
          "textVariants": [
            {
              "text": "じゃあ、頭を使わない所だけやろう。考える所は、あとの自分に任せていいよ。"
            },
            {
              "text": "考えなくていい作業を1つだけ。それも立派に前に進んでるよ。"
            }
          ],
          "nextNodeId": "dr_drag_lap",
          "effects": "microStep = 考えなくていい線か文字を1か所ぶん入れる"
        },
        {
          "id": "dr_drag_fear",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "drawing_drag_fear",
          "text": "",
          "textVariants": [
            {
              "text": "終わらせると、見られるし、次も来るもんね。遅らせたくなるのは自然だよ。でも遅らせた分、怖さは大きくなる。"
            },
            {
              "text": "だらだらしてる間は、評価されずに済むんだよね。でもしんどさは減ってないよね。15分だけ進めてみよう。"
            }
          ],
          "nextNodeId": "dr_drag_goal"
        },
        {
          "id": "dr_drag_goal",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今から15分。終わったときに、図面に何が増えてる？ 1つだけ言い切れ。",
          "choices": [
            {
              "label": "線（壁1面・1か所ぶん）",
              "nextNodeId": "dr_drag_lap",
              "effects": "microStep = 1か所ぶんの線を描ききる"
            },
            {
              "label": "寸法か文字（1列ぶん）",
              "nextNodeId": "dr_drag_lap",
              "effects": "microStep = 寸法か文字を1列ぶん入れる"
            },
            {
              "label": "修正（指摘を1個消す）",
              "nextNodeId": "dr_drag_lap",
              "effects": "microStep = 指摘を1個直して消す"
            },
            {
              "label": "決めること（保留を1個決める）",
              "nextNodeId": "dr_drag_lap",
              "effects": "microStep = 保留にしている所を1個決めて描く"
            }
          ]
        },
        {
          "id": "dr_drag_lap",
          "type": "action",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_focus_night",
          "text": "15分、『{{microStep}}』。速く描け、きれいさは無視だ。鳴ったら増えたかどうかだけ見る。",
          "actionTitle": "15分勝負：{{microStep}}",
          "timerSeconds": 900,
          "successLabel": "✓ 増えた",
          "retryLabel": "増えてない・脱線した",
          "successNodeId": "dr_drag_up",
          "retryNodeId": "dr_drag_slip"
        },
        {
          "id": "dr_drag_up",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "drawing_drag_up",
          "text": "",
          "textVariants": [
            {
              "text": "増えたね。だらだらの1時間より、今の15分のほうが進んでるよ。"
            },
            {
              "text": "それが本来の速さだよ。忘れないうちに保存しよう。"
            },
            {
              "text": "ちゃんと増えた。このまま同じ長さでもう1本いけるよ。"
            }
          ],
          "nextNodeId": "dr_drag_route",
          "effects": "dragLap += 1, dragSlip = 0"
        },
        {
          "id": "dr_drag_slip",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_slip",
          "text": "",
          "textVariants": [
            {
              "text": "脱線しても、気づいて戻れば続きだ。気を取られた物だけ、手の届かない所に置こう。"
            },
            {
              "text": "増えてないなら、的が大きかったんだ。半分に切ってもう1回だ。"
            }
          ],
          "nextNodeId": "dr_drag_route",
          "effects": "dragSlip += 1"
        },
        {
          "id": "dr_drag_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "だらだら：15分ごとの判定",
          "rules": [
            {
              "when": "hour >= 23 || hour < 5",
              "nextNodeId": "dr_late",
              "label": "深夜は切り上げ判断"
            },
            {
              "when": "dragSlip >= 2",
              "nextNodeId": "dr_drag_warn",
              "label": "2回続けて進まない"
            },
            {
              "when": "dragLap >= 3",
              "nextNodeId": "dr_drag_break",
              "label": "3本ごとに休憩"
            }
          ],
          "fallbackNodeId": "dr_drag_next"
        },
        {
          "id": "dr_drag_next",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "次、どうする？",
          "choices": [
            {
              "label": "もう15分いく",
              "nextNodeId": "dr_drag_goal"
            },
            {
              "label": "また別のことに流れてた",
              "nextNodeId": "dr_drag_where"
            },
            {
              "label": "勢いがついた。25分で描く",
              "nextNodeId": "dr_time",
              "effects": "microStep = 今の続きを1か所描く"
            },
            {
              "label": "描き終わった。見直しに行く",
              "nextNodeId": "dr_check",
              "effects": "loadLabel = 図面：見直しと送付"
            },
            {
              "label": "ここで区切る",
              "nextNodeId": "dr_drag_end"
            }
          ]
        },
        {
          "id": "dr_drag_warn",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "2回続けて増えてない。気合いの問題じゃない。やり方を変えよう。",
          "choices": [
            {
              "label": "印刷して、紙で進める",
              "nextNodeId": "dr_drag_paper",
              "effects": "dragSlip = 0"
            },
            {
              "label": "誰かに「何時に見せる」と言う",
              "nextNodeId": "dr_drag_tell",
              "effects": "dragSlip = 0"
            },
            {
              "label": "今日の合格ラインを下げる",
              "nextNodeId": "dr_drag_cut",
              "effects": "dragSlip = 0"
            },
            {
              "label": "疲れてる。一回離れる",
              "nextNodeId": "dr_drag_tired",
              "effects": "dragSlip = 0"
            },
            {
              "label": "今日は切り上げて帰る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "dragSlip = 0, reason = だらだらを切り上げ",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "dr_drag_paper",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "紙に出して、赤ペンで描き足す所に丸を3つ。終わったら、その1つ目だけ画面で描こう。",
          "actionTitle": "3分：印刷して丸を3つ",
          "timerSeconds": 180,
          "successLabel": "✓ 丸をつけた",
          "retryLabel": "できなかった",
          "successNodeId": "dr_drag_paper_ok",
          "retryNodeId": "dr_drag_easy"
        },
        {
          "id": "dr_drag_paper_ok",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_paper_ok",
          "text": "",
          "textVariants": [
            {
              "text": "やる所が3つに絞れたね。1つ目だけ見て描こう。"
            },
            {
              "text": "丸が3つ。残りがはっきりしたら、もうだらだらしにくいよ。"
            }
          ],
          "nextNodeId": "dr_drag_lap",
          "effects": "microStep = 1つ目の丸の所だけ描く"
        },
        {
          "id": "dr_drag_tell",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "一人だと伸びる。見せる相手と時刻を、今1行で送れ。途中の図面でいい。",
          "actionTitle": "2分：「何時に見せます」と送る",
          "timerSeconds": 120,
          "successLabel": "✓ 送った",
          "retryLabel": "相手がいない",
          "successNodeId": "dr_drag_told",
          "retryNodeId": "dr_drag_alone"
        },
        {
          "id": "dr_drag_told",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_told",
          "text": "",
          "textVariants": [
            {
              "text": "言ったな。もう自分だけの締切じゃない。その時刻まで走れ。"
            },
            {
              "text": "それでいい。見せる時刻が決まれば、磨いてる暇は無くなる。"
            }
          ],
          "nextNodeId": "dr_drag_goal"
        },
        {
          "id": "dr_drag_alone",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_alone",
          "text": "",
          "textVariants": [
            {
              "text": "じゃあ、終わりの時刻を紙に大きく書いて画面の横に置こう。それが相手の代わりだよ。"
            },
            {
              "text": "相手がいないなら、アラームを相手にしよう。鳴ったら、その時点の図面を保存して見返すこと。"
            }
          ],
          "nextNodeId": "dr_drag_goal"
        },
        {
          "id": "dr_drag_break",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "3本走ったね。5分だけ休もう。席は立つけど、スマホは見ないでね。ここで崩れやすいから。",
          "actionTitle": "5分休憩：立って水を飲む（スマホなし）",
          "timerSeconds": 300,
          "successLabel": "✓ 戻った",
          "retryLabel": "長くなった",
          "successNodeId": "dr_drag_break_ok",
          "retryNodeId": "dr_drag_break_ok"
        },
        {
          "id": "dr_drag_break_ok",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "drawing_drag_break_ok",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。戻ってこられたなら大丈夫。続きを決めよう。"
            },
            {
              "text": "休憩のあとが一番だらけやすいよ。先に次の15分を決めちゃおう。"
            }
          ],
          "nextNodeId": "dr_drag_next",
          "effects": "dragLap = 0"
        },
        {
          "id": "dr_drag_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "保存して、次に描く1か所を図面の端に1行書いておこう。次に開いたとき、そこから始められるよ。",
          "actionTitle": "図面を保存して、次の1か所を1行メモ",
          "timerMinutes": 3,
          "closingText": "だらだらに気づいて、自分で区切れた。それが今日の一番の前進だよ。"
        },
        {
          "id": "dr_time",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何時までの区切りにする？ 時刻だけ決めよう。",
          "inputMode": "time",
          "varName": "nextCheckpoint",
          "presets": "+25分,+1時間,17:00,19:00,21:00,23:00",
          "nextNodeId": "dr_go",
          "confirmLabel": "この時刻で決める",
          "inputLabel": "時刻を入れる（候補はタップ）"
        },
        {
          "id": "dr_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "{{nextCheckpoint}}まで。まず30秒、『{{microStep}}』だけやれ。",
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "dr_praise",
          "retryNodeId": "dr_ng"
        },
        {
          "id": "dr_praise",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "drawing_praise",
          "text": "",
          "textVariants": [
            {
              "text": "動いたね。図面は、線が増えた分だけ軽くなるよ。"
            },
            {
              "text": "その調子。{{nextCheckpoint}}まで、この1か所だけ見ていよう。"
            },
            {
              "text": "ほら、もう白紙じゃない。続けよう。"
            }
          ],
          "nextNodeId": "dr_end"
        },
        {
          "id": "dr_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "ここから25分、この図面だけ。ほかのファイルは閉じておこう。鳴ったら保存して、一回顔を上げてね。",
          "actionTitle": "25分集中・作図：{{microStep}}（{{nextCheckpoint}}まで）",
          "timerMinutes": 25,
          "closingText": "25分たったら、まず保存。続きはそのあと決めればいいよ。"
        },
        {
          "id": "dr_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "止まっちゃったね。もう1段だけ小さくしよう。",
          "choices": [
            {
              "label": "図面を開いて眺めるだけ",
              "nextNodeId": "dr_mini"
            },
            {
              "label": "印刷して、紙で見る",
              "nextNodeId": "dr_paper"
            },
            {
              "label": "3分だけ席を立って戻る",
              "nextNodeId": "dr_walk"
            },
            {
              "label": "別の所から描く",
              "nextNodeId": "dr_stage"
            },
            {
              "label": "今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 作図で限界",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "dr_mini",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "それだけで大丈夫。10秒だけ、図面を開いて眺めよう。",
          "actionTitle": "10秒だけ：図面を開いて眺める",
          "timerSeconds": 10,
          "successLabel": "✓ 開いた",
          "retryLabel": "まだ無理",
          "successNodeId": "dr_praise",
          "retryNodeId": "dr_walk"
        },
        {
          "id": "dr_paper",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "画面で止まったら紙に出そう。赤ペンで、次に描く所に丸を1個つけるだけ。",
          "actionTitle": "3分：印刷して丸を1個つける",
          "timerSeconds": 180,
          "successLabel": "✓ 丸をつけた",
          "retryLabel": "まだ動けない",
          "successNodeId": "dr_praise",
          "retryNodeId": "dr_walk"
        },
        {
          "id": "dr_walk",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "3分だけ席を立て。一周して、水を一口、座ったら図面を開く。",
          "actionTitle": "3分：一周 → 水 → 座って図面を開く",
          "timerSeconds": 180,
          "successLabel": "✓ 戻って開いた",
          "retryLabel": "まだ動けない",
          "successNodeId": "dr_praise",
          "retryNodeId": "dr_walk_route"
        },
        {
          "id": "dr_walk_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "作図復帰未達：時間帯判定",
          "rules": [
            {
              "when": "hour >= 18 || hour < 5",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "label": "18〜5時は撤収"
            }
          ],
          "fallbackNodeId": "dr_mini"
        }
      ]
    },
    {
      "id": "office_break",
      "title": "10分だけ離席",
      "subtitle": "会社で席を離れて、10分以内に戻ってくる気分転換",
      "description": "会社専用。集中できない／回避の気分転換／ストレスの愚痴の3つの入口から、過ごし方・戻る時刻・戻って最初の一手を決めて席を離れ、30秒アクションと25分集中へつなぐシナリオ。",
      "icon": "☕",
      "accentColor": "#3F8A93",
      "defaultBgmId": "bgm_calm",
      "startNodeId": "bk_entry",
      "nodes": [
        {
          "id": "bk_entry",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "入口：離席中の開き直し・時間帯・回数チェック",
          "rules": [
            {
              "when": "lastReason == 10分離席中 && minsSinceLastRun >= 0 && minsSinceLastRun <= 60",
              "nextNodeId": "bk_resume",
              "label": "離席中に開き直した"
            },
            {
              "when": "hour >= 21 || hour < 5",
              "nextNodeId": "bk_night",
              "label": "21〜5時"
            },
            {
              "when": "todayCount >= 4",
              "nextNodeId": "bk_many",
              "label": "今日4回目以降"
            }
          ],
          "fallbackNodeId": "bk_ask"
        },
        {
          "id": "bk_ask",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "会社で10分だけ席を離れて、戻ってこよう。今、どれが近い？",
          "choices": [
            {
              "label": "集中できない？",
              "nextNodeId": "bk_focus",
              "effects": "breakMode = focus, place = desk, placeLabel = 会社, loadLabel = 離席：集中できない"
            },
            {
              "label": "回避の気分転換？",
              "nextNodeId": "bk_avoid",
              "effects": "breakMode = avoid, place = desk, placeLabel = 会社, loadLabel = 離席：回避の気分転換"
            },
            {
              "label": "ストレスの愚痴？",
              "nextNodeId": "bk_vent",
              "effects": "breakMode = vent, place = desk, placeLabel = 会社, loadLabel = 離席：ストレス"
            },
            {
              "label": "今は会社にいない",
              "nextNodeId": "bk_loc"
            }
          ]
        },
        {
          "id": "bk_loc",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "ここは会社の中で使う10分なんだ。今どこにいる？",
          "choices": [
            {
              "label": "家にいる",
              "nextNodeId": "weak_execution/we_home_when",
              "effects": "place = home, placeLabel = 家"
            },
            {
              "label": "外にいる（現場・移動・店・車）",
              "nextNodeId": "weak_execution/we_out_where",
              "effects": "place = outside, placeLabel = 外"
            },
            {
              "label": "やっぱり会社にいる",
              "nextNodeId": "bk_ask",
              "effects": "place = desk, placeLabel = 会社"
            }
          ]
        },
        {
          "id": "bk_night",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_calm_forest",
          "text": "もう{{hour}}時だぞ。10分休む前に聞く。今夜は帰れるのか？",
          "choices": [
            {
              "label": "帰れる。片付けて出る",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "place = desk, placeLabel = 会社, reason = 夜の離席から撤収"
            },
            {
              "label": "今夜中に出さないとまずい",
              "nextNodeId": "work_avoidance/wa_stay_gate_open",
              "effects": "place = desk, placeLabel = 会社, load = stay, loadLabel = 今夜提出"
            },
            {
              "label": "10分だけ頭を冷やしたい",
              "nextNodeId": "bk_ask"
            }
          ]
        },
        {
          "id": "bk_many",
          "type": "choice",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "今日{{todayCount}}回目だね。何度も離れたくなるのは、休みが足りないか、仕事のどこかが詰まってる合図かも。",
          "choices": [
            {
              "label": "疲れてる。もう一度だけ離れる",
              "nextNodeId": "bk_ask"
            },
            {
              "label": "仕事が詰まってる。そっちを見る",
              "nextNodeId": "weak_execution/we_load_check",
              "effects": "place = desk, placeLabel = 会社"
            },
            {
              "label": "同じ仕事から逃げてる",
              "nextNodeId": "bk_avoid",
              "effects": "breakMode = avoid, place = desk, placeLabel = 会社, loadLabel = 離席：回避の気分転換"
            }
          ]
        },
        {
          "id": "bk_resume",
          "type": "choice",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "おかえり。さっき席を離れたところだったね。今どこ？",
          "choices": [
            {
              "label": "席に戻った",
              "nextNodeId": "bk_ret_ok"
            },
            {
              "label": "まだ席を離れてる",
              "nextNodeId": "bk_ext"
            },
            {
              "label": "それは終わった。新しく始める",
              "nextNodeId": "bk_ask"
            }
          ],
          "effects": "back = 1, place = desk, placeLabel = 会社, loadLabel = 離席からの復帰"
        },
        {
          "id": "bk_focus",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_focus",
          "text": "",
          "textVariants": [
            {
              "text": "集中が切れたのは、気合いの問題じゃないよ。何が邪魔してるかを見て、それに合う10分にしよう。"
            },
            {
              "text": "画面を見つめ続けても、集中は戻ってこない。一回離れるほうが早いよ。"
            },
            {
              "text": "{{hour}}時{{minute}}分。切れた集中を、10分で取りに行こう。"
            },
            {
              "text": "集中できないまま座ってる30分より、離れて戻る10分のほうが進む。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "bk_focus_why"
        },
        {
          "id": "bk_focus_why",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "何が集中の邪魔をしてる？",
          "choices": [
            {
              "label": "眠い・頭がぼーっとする",
              "nextNodeId": "bk_f_sleepy"
            },
            {
              "label": "目・肩・腰がつらい",
              "nextNodeId": "bk_f_body"
            },
            {
              "label": "周りの声や音が気になる",
              "nextNodeId": "bk_f_noise"
            },
            {
              "label": "スマホや通知をつい見てしまう",
              "nextNodeId": "bk_f_phone"
            },
            {
              "label": "考えが回らない・同じ所で止まる",
              "nextNodeId": "bk_f_stuck"
            },
            {
              "label": "のどが渇いた・お腹がすいた",
              "nextNodeId": "bk_f_empty"
            }
          ]
        },
        {
          "id": "bk_f_sleepy",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "眠いのは体の合図だね。目を覚ますなら、どっちがいい？",
          "choices": [
            {
              "label": "洗面所で冷たい水。手と顔",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 洗面所, breakDo = 冷たい水で手と顔を洗う"
            },
            {
              "label": "階段を1〜2階ぶん歩く",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 階段, breakDo = 階段をゆっくり1〜2階ぶん歩く"
            },
            {
              "label": "明るい外の空気を吸う",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 建物の外, breakDo = 外の光を浴びて深く息をする"
            },
            {
              "label": "自分で場所を選ぶ",
              "nextNodeId": "bk_place"
            }
          ]
        },
        {
          "id": "bk_f_body",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "同じ姿勢が続いたんだね。画面から目を離して、体をほどこう。",
          "choices": [
            {
              "label": "遠くを見ながら肩を回す",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 窓ぎわ, breakDo = 遠くを見ながら肩を10回まわす"
            },
            {
              "label": "廊下を歩いて腰を伸ばす",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 廊下, breakDo = 廊下をゆっくり歩いて腰を伸ばす"
            },
            {
              "label": "温かい飲み物を取りに行く",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 給湯室・自販機, breakDo = 温かい飲み物を取りに行く"
            },
            {
              "label": "自分で場所を選ぶ",
              "nextNodeId": "bk_place"
            }
          ]
        },
        {
          "id": "bk_f_noise",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "音から離れれば、頭は勝手に静かになるよ。どこなら静かかな。",
          "choices": [
            {
              "label": "空いてる会議室・休憩スペース",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 静かな部屋, breakDo = 何も見ないで座る"
            },
            {
              "label": "人の少ない階段・廊下",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 階段・廊下, breakDo = 人の少ない所をゆっくり歩く"
            },
            {
              "label": "建物の外",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 建物の外, breakDo = 外で何も聞かずに立つ"
            },
            {
              "label": "自分で場所を選ぶ",
              "nextNodeId": "bk_place"
            }
          ]
        },
        {
          "id": "bk_f_phone",
          "type": "choice",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "text": "なら離席中のスマホは敵だ。持って行くなら、時計としてだけ使え。",
          "choices": [
            {
              "label": "画面を伏せて、ポケットから出さない",
              "nextNodeId": "bk_place",
              "effects": "breakRule = スマホは時計だけ"
            },
            {
              "label": "通知を切ってから行く",
              "nextNodeId": "bk_f_mute",
              "effects": "breakRule = スマホは時計だけ"
            },
            {
              "label": "スマホを机に置いて行く。壁の時計を見る",
              "nextNodeId": "bk_place",
              "effects": "breakRule = スマホは机の上"
            }
          ]
        },
        {
          "id": "bk_f_mute",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "今ここで切れ。集中モードでも機内モードでもいい。",
          "actionTitle": "20秒：通知を切る",
          "timerSeconds": 20,
          "successLabel": "✓ 切った",
          "retryLabel": "切れない通知がある",
          "successNodeId": "bk_place",
          "retryNodeId": "bk_place"
        },
        {
          "id": "bk_f_stuck",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "考えが回らないときは、問いを1つだけ持って歩くといい。答えは出なくていいよ。",
          "choices": [
            {
              "label": "問いを1つ持って歩く",
              "nextNodeId": "bk_f_question",
              "effects": "breakPlace = 廊下・階段, breakDo = 問いを1つだけ持って歩く"
            },
            {
              "label": "仕事のことは全部置いていく",
              "nextNodeId": "bk_place"
            },
            {
              "label": "人に聞けば早い気がする",
              "nextNodeId": "bk_f_ask"
            }
          ]
        },
        {
          "id": "bk_f_question",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今止まってる所を、1行の問いにするなら？",
          "inputMode": "text",
          "varName": "breakQuestion",
          "placeholder": "例：どっちの案を先に出す？",
          "presets": "どれを先にやる？,何が決まれば進む？,誰に聞けば早い？",
          "nextNodeId": "bk_len",
          "confirmLabel": "この問いを持って行く",
          "defaultValue": "何が決まれば進む？"
        },
        {
          "id": "bk_f_ask",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_f_ask",
          "text": "",
          "textVariants": [
            {
              "text": "なら10分は聞きに行く時間に使え。1人に1つだけ聞いて戻る。雑談は1分までだ。"
            },
            {
              "text": "抱えて止まるより、聞いて5分で終わらせろ。相手の席まで歩くのも気分転換だ。"
            }
          ],
          "nextNodeId": "bk_len",
          "effects": "breakPlace = 相手の席, breakDo = 1人に1つだけ聞いて戻る, microStep = 聞いた答えを1行メモして手を付ける, stepSet = 1"
        },
        {
          "id": "bk_f_empty",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "それは集中できなくて当たり前だよ。先に体に入れよう。",
          "choices": [
            {
              "label": "水かお茶を飲む",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 給湯室・自販機, breakDo = 水かお茶を1杯飲む"
            },
            {
              "label": "軽くつまむ",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 休憩スペース, breakDo = 軽くひと口だけ食べる"
            },
            {
              "label": "ちゃんと食べてない。食事にする",
              "nextNodeId": "bk_f_meal"
            }
          ]
        },
        {
          "id": "bk_f_meal",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "break_f_meal",
          "text": "",
          "textVariants": [
            {
              "text": "それは10分の気分転換じゃなくて、食事の時間だよ。ちゃんと食べておいで。"
            },
            {
              "text": "抜いたままだと、このあとずっと集中できない。先に食べよう。"
            }
          ],
          "nextNodeId": "bk_meal_end",
          "effects": "reason = 食事"
        },
        {
          "id": "bk_meal_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "食べ終わったら席に戻ろう。戻ったら、最初の1つだけ一緒に決めるよ。",
          "actionTitle": "食事をとって、席に戻る",
          "timerMinutes": 30,
          "closingText": "食べるのも仕事のうち。戻ったら、またここを開いてね。"
        },
        {
          "id": "bk_avoid",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_avoid",
          "text": "",
          "textVariants": [
            {
              "text": "「回避」だって自分で気づいてるんだな。それなら逃げじゃない。戻る時刻を決めれば、ただの休憩だ。"
            },
            {
              "text": "避けたくなる仕事はある。責めない。ただ、何から離れるのかだけ口にしてから行け。"
            },
            {
              "text": "いいぞ、離れろ。ただし手ぶらで戻るな。戻って触る所を小さくしてから行く。"
            },
            {
              "text": "名前のない不安は10分で大きくなる。名前をつけてから席を立て。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "bk_avoid_what"
        },
        {
          "id": "bk_avoid_what",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "今、避けてるものを一言で言うと？",
          "inputMode": "text",
          "varName": "avoidThing",
          "placeholder": "例：あの返信",
          "presets": "返信,電話,図面,見積り,報告,書類,片付かない全部",
          "nextNodeId": "bk_avoid_why",
          "confirmLabel": "これを避けてた",
          "defaultValue": "あの仕事"
        },
        {
          "id": "bk_avoid_why",
          "type": "choice",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "「{{avoidThing}}」だね。何がいちばん嫌？",
          "choices": [
            {
              "label": "大きすぎて、終わる気がしない",
              "nextNodeId": "bk_a_big",
              "effects": "microStep = 1か所だけ選んで5分だけ触る, stepSet = 1"
            },
            {
              "label": "何から手をつけるか分からない",
              "nextNodeId": "bk_a_vague",
              "effects": "microStep = やることを3つだけ紙に書き出す, stepSet = 1"
            },
            {
              "label": "相手の反応が怖い",
              "nextNodeId": "bk_a_people",
              "effects": "microStep = 送らない前提で下書きを1行書く, stepSet = 1"
            },
            {
              "label": "遅れてて、触るのが怖い",
              "nextNodeId": "bk_a_late",
              "effects": "microStep = いつ出せるかを1行だけ書く, stepSet = 1"
            },
            {
              "label": "ただ面倒・つまらない",
              "nextNodeId": "bk_a_dull",
              "effects": "microStep = ファイルを開いて一番簡単な所を1つ埋める, stepSet = 1"
            },
            {
              "label": "失敗しそう・ちゃんとやれる気がしない",
              "nextNodeId": "bk_a_perfect",
              "effects": "microStep = 30点の雑な版を1か所だけ作る, stepSet = 1"
            }
          ]
        },
        {
          "id": "bk_a_big",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_a_big",
          "text": "",
          "textVariants": [
            {
              "text": "全部を見るから大きいんだよ。戻ったら1か所だけ、5分だけにしよう。"
            },
            {
              "text": "「{{avoidThing}}」は今日ぜんぶ終わらせなくていい。1か所減ればいいよ。"
            }
          ],
          "nextNodeId": "bk_a_deal"
        },
        {
          "id": "bk_a_vague",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_a_vague",
          "text": "",
          "textVariants": [
            {
              "text": "分からないのは、まだ頭の中にあるから。戻ったら3つだけ書き出そう。順番は書いてから決めればいい。"
            },
            {
              "text": "手が止まるのは、やる気じゃなくて順番の問題だよ。3つ書けば最初が見える。"
            }
          ],
          "nextNodeId": "bk_a_deal"
        },
        {
          "id": "bk_a_people",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_a_people",
          "text": "",
          "textVariants": [
            {
              "text": "怖いよね。戻ったら下書きを1行だけ。送るかどうかは、書いてから決めていいよ。"
            },
            {
              "text": "相手の反応は、書く前がいちばん大きく見える。まず送らない前提で1行ね。"
            }
          ],
          "nextNodeId": "bk_a_deal"
        },
        {
          "id": "bk_a_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_a_late",
          "text": "",
          "textVariants": [
            {
              "text": "遅れは消えない。でも「いつ出せるか」が書ければ、怖さは半分になる。戻ったらそこだけだ。"
            },
            {
              "text": "怖いのは、遅れの大きさを見てないからだ。戻ったら1行、いつ出せるか書け。"
            }
          ],
          "nextNodeId": "bk_a_deal"
        },
        {
          "id": "bk_a_dull",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_a_dull",
          "text": "",
          "textVariants": [
            {
              "text": "つまらない仕事は、つまらないまま早く終わらせるのが勝ちだ。戻ったら一番簡単な所からな。"
            },
            {
              "text": "面白くなるのを待つな。一番簡単な所を1つ埋めれば、手は動き出す。"
            }
          ],
          "nextNodeId": "bk_a_deal"
        },
        {
          "id": "bk_a_perfect",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_a_perfect",
          "text": "",
          "textVariants": [
            {
              "text": "ちゃんとやろうとしてるから重いんだね。戻ったら30点でいいよ。直すのは、あとの自分に任せよう。"
            },
            {
              "text": "最初から上手くなくて大丈夫。雑な1か所があれば、直すだけで済むよ。"
            }
          ],
          "nextNodeId": "bk_a_deal"
        },
        {
          "id": "bk_a_deal",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "じゃあ約束。10分離れて、戻ったら『{{microStep}}』だけ。どうする？",
          "choices": [
            {
              "label": "それで行く。離れる",
              "nextNodeId": "bk_place"
            },
            {
              "label": "離れる前に、今30秒だけ触る",
              "nextNodeId": "bk_first",
              "effects": "back = 1"
            },
            {
              "label": "別の一手にする",
              "nextNodeId": "bk_step"
            }
          ]
        },
        {
          "id": "bk_vent",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_vent",
          "text": "",
          "textVariants": [
            {
              "text": "うん、聞くよ。解決しなくていい。まず出しちゃおう。"
            },
            {
              "text": "がまんしてたんだね。ここでは、いい人でいなくていいよ。"
            },
            {
              "text": "腹が立つのは、ちゃんと向き合ってた証拠だよ。話して。"
            },
            {
              "text": "アドバイスはしないよ。まず聞かせて。"
            }
          ],
          "nextNodeId": "bk_vent_what"
        },
        {
          "id": "bk_vent_what",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "何のこと？",
          "choices": [
            {
              "label": "上司・先輩",
              "nextNodeId": "bk_v_boss"
            },
            {
              "label": "お客さん・業者",
              "nextNodeId": "bk_v_client"
            },
            {
              "label": "同僚・周りの人",
              "nextNodeId": "bk_v_peer"
            },
            {
              "label": "仕事の量・振られ方",
              "nextNodeId": "bk_v_load"
            },
            {
              "label": "自分に腹が立つ",
              "nextNodeId": "bk_v_self"
            },
            {
              "label": "うまく言えない。ただしんどい",
              "nextNodeId": "bk_v_blur"
            },
            {
              "label": "もう限界に近い",
              "nextNodeId": "bk_v_limit"
            }
          ]
        },
        {
          "id": "bk_v_boss",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_boss",
          "text": "",
          "textVariants": [
            {
              "text": "立場が上の人だと、その場で言い返せないもんね。飲み込んだ分、ここで出していいよ。"
            },
            {
              "text": "言われ方って残るよね。中身が正しくても、嫌なものは嫌でいい。"
            }
          ],
          "nextNodeId": "bk_vent_write"
        },
        {
          "id": "bk_v_client",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_v_client",
          "text": "",
          "textVariants": [
            {
              "text": "間に挟まれる側が一番きつい。今は相手の都合を考えなくていい。全部出せ。"
            },
            {
              "text": "無茶を言われて顔に出さなかったんだろ。それだけで十分やってる。"
            }
          ],
          "nextNodeId": "bk_vent_write"
        },
        {
          "id": "bk_v_peer",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_peer",
          "text": "",
          "textVariants": [
            {
              "text": "毎日顔を合わせる相手だと、逃げ場がないよね。ここに置いていこう。"
            },
            {
              "text": "小さいことの積み重ねって、いちばん疲れるよね。小さいまま話していいよ。"
            }
          ],
          "nextNodeId": "bk_vent_write"
        },
        {
          "id": "bk_v_load",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_v_load",
          "text": "",
          "textVariants": [
            {
              "text": "それは能力の問題じゃない。量の問題だ。まず文句を言え。"
            },
            {
              "text": "断れなかったんじゃない。断れない振られ方をしたんだ。言いたいことを書け。"
            }
          ],
          "nextNodeId": "bk_vent_write"
        },
        {
          "id": "bk_v_self",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_self",
          "text": "",
          "textVariants": [
            {
              "text": "自分に厳しい言葉、いっぱい言ってたんだね。友だちに言うつもりで、もう一回話してみて。"
            },
            {
              "text": "うまくいかなかった日でも、ここまで来てる。まず、何が悔しかったのか聞かせて。"
            }
          ],
          "nextNodeId": "bk_vent_write"
        },
        {
          "id": "bk_v_blur",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_blur",
          "text": "",
          "textVariants": [
            {
              "text": "言葉にならなくていいよ。「しんどい」の4文字だけでも十分。"
            },
            {
              "text": "まとまってなくて大丈夫。思いついた順で、途中で終わってもいいよ。"
            }
          ],
          "nextNodeId": "bk_vent_write"
        },
        {
          "id": "bk_vent_write",
          "type": "input",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "ここに吐き出して。この文字は保存しないし、誰にも送らないよ。",
          "inputMode": "text",
          "varName": "ventText",
          "placeholder": "思ったまま。きれいに書かなくていい",
          "presets": "ふざけるな,もう疲れた,なんで自分ばっかり,言葉にならない",
          "nextNodeId": "bk_vent_heard",
          "confirmLabel": "吐き出した",
          "defaultValue": "言葉にならない"
        },
        {
          "id": "bk_vent_heard",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_vent_heard",
          "text": "",
          "textVariants": [
            {
              "text": "うん。それは嫌だったね。"
            },
            {
              "text": "そっか。それを抱えたまま仕事してたんだ。"
            },
            {
              "text": "聞いたよ。正しいかどうかは、今は決めなくていい。"
            },
            {
              "text": "出してくれてありがとう。一人で飲み込まなくてよかった。"
            }
          ],
          "nextNodeId": "bk_vent_more"
        },
        {
          "id": "bk_vent_more",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、どんな感じ？",
          "choices": [
            {
              "label": "まだ出し足りない",
              "nextNodeId": "bk_vent_again"
            },
            {
              "label": "少し出た。席を離れたい",
              "nextNodeId": "bk_vent_hold"
            },
            {
              "label": "書いたら余計に腹が立った",
              "nextNodeId": "bk_vent_hot"
            },
            {
              "label": "もう戻れそう",
              "nextNodeId": "bk_vent_ready",
              "effects": "back = 1"
            }
          ]
        },
        {
          "id": "bk_vent_again",
          "type": "input",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "いいよ、続けて。いちばん言いたかった一言は？",
          "inputMode": "text",
          "varName": "ventText",
          "placeholder": "本人には言わないやつでいい",
          "presets": "あれはおかしい,ちゃんと見てほしい,もう頼まないでほしい,言葉にならない",
          "nextNodeId": "bk_vent_heard2",
          "confirmLabel": "これも出した",
          "defaultValue": "言葉にならない"
        },
        {
          "id": "bk_vent_heard2",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_vent_heard2",
          "text": "",
          "textVariants": [
            {
              "text": "それが本音だったんだね。言えてよかった。"
            },
            {
              "text": "うん、ちゃんと届いたよ。ここからは体のほうを楽にしよう。"
            }
          ],
          "nextNodeId": "bk_vent_hold"
        },
        {
          "id": "bk_vent_hot",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_vent_hot",
          "text": "",
          "textVariants": [
            {
              "text": "怒りは体に残る。頭で片付けるな、足を使え。階段だ。"
            },
            {
              "text": "今は考えるほど燃える。先に体を動かして、熱を逃がすぞ。"
            }
          ],
          "nextNodeId": "bk_vent_hold",
          "effects": "breakPlace = 階段・廊下, breakDo = 早足で歩いて熱を逃がす"
        },
        {
          "id": "bk_vent_hold",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_calm_forest",
          "text": "席を離れる前に、1つだけ決めておこう。戻るまでの間、やらないことは？",
          "choices": [
            {
              "label": "腹が立ったまま返信しない",
              "nextNodeId": "bk_vent_place",
              "effects": "breakRule = 返信は戻ってから"
            },
            {
              "label": "本人の所に言いに行かない",
              "nextNodeId": "bk_vent_place",
              "effects": "breakRule = 本人の所には行かない"
            },
            {
              "label": "その話を頭の中で繰り返さない",
              "nextNodeId": "bk_vent_place",
              "effects": "breakRule = 思い出したら足の裏を感じる"
            },
            {
              "label": "特にない",
              "nextNodeId": "bk_vent_place"
            }
          ]
        },
        {
          "id": "bk_vent_place",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "愚痴：場所が決まっていれば時間へ",
          "rules": [
            {
              "when": "breakDo ~= 早足",
              "nextNodeId": "bk_len",
              "label": "体で熱を逃がす"
            }
          ],
          "fallbackNodeId": "bk_v_where"
        },
        {
          "id": "bk_v_where",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "どこなら少し息ができそう？",
          "choices": [
            {
              "label": "建物の外で風に当たる",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 建物の外, breakDo = 外の風に当たって長く息を吐く"
            },
            {
              "label": "静かな部屋で一人になる",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 静かな部屋, breakDo = 一人で座って肩の力を抜く"
            },
            {
              "label": "信頼できる人と少し話す",
              "nextNodeId": "bk_v_talk"
            },
            {
              "label": "自分で場所を選ぶ",
              "nextNodeId": "bk_place"
            }
          ]
        },
        {
          "id": "bk_v_talk",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_talk",
          "text": "",
          "textVariants": [
            {
              "text": "いいね。最初に「5分だけ聞いて。答えはいらない」って言っておくと、お互い楽だよ。"
            },
            {
              "text": "話せる人がいるのは強みだよ。周りに聞こえない所を選んでね。"
            }
          ],
          "nextNodeId": "bk_len",
          "effects": "breakPlace = 人に聞こえない所, breakDo = 信頼できる人に5分だけ聞いてもらう"
        },
        {
          "id": "bk_vent_ready",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_vent_ready",
          "text": "",
          "textVariants": [
            {
              "text": "出しただけで軽くなることもあるよね。じゃあ、最初の一手だけ決めよう。"
            },
            {
              "text": "席を立たずに済んだね。それも立派な気分転換だよ。"
            }
          ],
          "nextNodeId": "bk_first_route"
        },
        {
          "id": "bk_v_limit",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "教えてくれてありがとう。今は仕事より、あなたのほうが大事。いちばん近いのはどれ？",
          "choices": [
            {
              "label": "涙が出そう・動悸がする",
              "nextNodeId": "bk_v_breath"
            },
            {
              "label": "ずっとこの状態が続いてる",
              "nextNodeId": "bk_v_long"
            },
            {
              "label": "今日はもう帰りたい",
              "nextNodeId": "bk_v_leave"
            },
            {
              "label": "消えてしまいたいと思うことがある",
              "nextNodeId": "bk_v_crisis"
            },
            {
              "label": "吐き出したら、少し休めそう",
              "nextNodeId": "bk_vent_write"
            }
          ]
        },
        {
          "id": "bk_v_breath",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "人目のない所に移ろう。トイレの個室でいいよ。着いたら、吸うより長く吐くのをくり返そう。",
          "actionTitle": "3分：人目のない所で、長く息を吐く",
          "timerSeconds": 180,
          "successLabel": "✓ 少し落ち着いた",
          "retryLabel": "まだつらい",
          "successNodeId": "bk_v_after",
          "retryNodeId": "bk_v_leave"
        },
        {
          "id": "bk_v_after",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "よくしのいだね。このあと、どうしよう。",
          "choices": [
            {
              "label": "もう少し休んでから戻る",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 静かな部屋, breakDo = 何もしないで座る"
            },
            {
              "label": "今日は早めに帰りたい",
              "nextNodeId": "bk_v_leave"
            },
            {
              "label": "吐き出したい",
              "nextNodeId": "bk_vent_write"
            }
          ]
        },
        {
          "id": "bk_v_long",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_long",
          "text": "",
          "textVariants": [
            {
              "text": "それは気分転換だけで抱える重さじゃないよ。眠れない日や食べられない日が続いてたら、病院や会社の相談窓口に話してほしい。"
            },
            {
              "text": "長く続いてるなら、あなたが弱いんじゃなくて、荷物が重すぎるんだよ。病院や会社の相談窓口を頼っていい。"
            }
          ],
          "nextNodeId": "bk_v_long_end"
        },
        {
          "id": "bk_v_long_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今日は1つだけ。相談できる所を1つ調べて、メモしておこう。電話は明日でもいいよ。",
          "actionTitle": "相談できる所を1つ調べてメモする",
          "timerMinutes": 10,
          "closingText": "一人で何とかしなくていい。頼る先を1つ持っておこう。"
        },
        {
          "id": "bk_v_leave",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_leave",
          "text": "",
          "textVariants": [
            {
              "text": "帰る判断も、ちゃんとした判断だよ。理由は「体調が悪い」だけで十分。"
            },
            {
              "text": "無理して座っていても進まない日はある。伝える言葉は短くていいよ。"
            }
          ],
          "nextNodeId": "bk_v_leave_end"
        },
        {
          "id": "bk_v_leave_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "上司に「体調が悪いので今日は早めに上がります」と一言。急ぎの件だけ、1行で引き継ごう。",
          "actionTitle": "早めに帰ると一言伝える",
          "timerMinutes": 10,
          "closingText": "今日はここまでで大丈夫。続きは、休んだあとの自分に任せよう。"
        },
        {
          "id": "bk_v_crisis",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_v_crisis",
          "text": "",
          "textVariants": [
            {
              "text": "話してくれてありがとう。それは、一人で抱えないでほしいことだよ。10分の気分転換より先に、人の声につながろう。"
            }
          ],
          "nextNodeId": "bk_v_crisis_end"
        },
        {
          "id": "bk_v_crisis_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "今、信頼できる人のそばに行くか、電話をかけよう。よりそいホットラインは 0120-279-338（24時間・無料）。今すぐ危ないと感じたら119番へ。",
          "actionTitle": "一人にならず、人の声につながる",
          "timerMinutes": 10,
          "closingText": "仕事は後でいい。今は、誰かと一緒にいてね。"
        },
        {
          "id": "bk_place",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "会社の中で、どこに行く？",
          "choices": [
            {
              "label": "給湯室・自販機で飲み物",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 給湯室・自販機, breakDo = 飲み物を1杯だけ飲む"
            },
            {
              "label": "階段・廊下を歩く",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 階段・廊下, breakDo = ゆっくり歩く"
            },
            {
              "label": "建物の外の空気を吸う",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 建物の外, breakDo = 外の空気を吸って遠くを見る"
            },
            {
              "label": "洗面所で手と顔を洗う",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 洗面所, breakDo = 冷たい水で手と顔を洗う"
            },
            {
              "label": "空いてる部屋で座る",
              "nextNodeId": "bk_len",
              "effects": "breakPlace = 静かな部屋, breakDo = 何も見ないで座る"
            },
            {
              "label": "喫煙所で1本",
              "nextNodeId": "bk_smoke",
              "effects": "breakPlace = 喫煙所, breakDo = 1本だけ吸う"
            },
            {
              "label": "席を離れられない",
              "nextNodeId": "bk_seat"
            }
          ]
        },
        {
          "id": "bk_smoke",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_smoke",
          "text": "",
          "textVariants": [
            {
              "text": "1本だけだ。火を消したら、そのまま席に向かえ。2本目の話は聞かない。"
            },
            {
              "text": "喫煙所で人につかまるなよ。1本吸ったら「戻ります」で切り上げろ。"
            }
          ],
          "nextNodeId": "bk_len"
        },
        {
          "id": "bk_seat",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "席のままでもできるよ。画面から目を外して、遠くを見て、肩をストンと落とそう。",
          "actionTitle": "2分：画面を見ないで肩を落とす",
          "timerSeconds": 120,
          "successLabel": "✓ できた",
          "retryLabel": "まだ切り替わらない",
          "successNodeId": "bk_ret_ok",
          "retryNodeId": "bk_noreturn",
          "effects": "back = 1"
        },
        {
          "id": "bk_len",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "text": "{{breakPlace}}だね。何分で戻る？",
          "choices": [
            {
              "label": "5分",
              "nextNodeId": "bk_step_route",
              "effects": "breakSec = 300"
            },
            {
              "label": "8分",
              "nextNodeId": "bk_step_route",
              "effects": "breakSec = 480"
            },
            {
              "label": "10分",
              "nextNodeId": "bk_step_route",
              "effects": "breakSec = 600"
            }
          ],
          "effects": "back = 0"
        },
        {
          "id": "bk_step_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "一手が決まっていれば離席へ",
          "rules": [
            {
              "when": "stepSet == 1",
              "nextNodeId": "bk_go",
              "label": "一手は決定済み"
            }
          ],
          "fallbackNodeId": "bk_step"
        },
        {
          "id": "bk_step",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "戻ったら、最初に何をする？ 小さいほどいいよ。",
          "choices": [
            {
              "label": "さっきの続きを1か所だけ",
              "nextNodeId": "bk_step_done",
              "effects": "microStep = さっきの続きを1か所だけ進める"
            },
            {
              "label": "メールを1通だけ返す",
              "nextNodeId": "bk_step_done",
              "effects": "microStep = メールを1通だけ返す"
            },
            {
              "label": "図面の線を1本だけ引く",
              "nextNodeId": "bk_step_done",
              "effects": "microStep = 図面の線を1本だけ引く"
            },
            {
              "label": "電話を1本だけかける",
              "nextNodeId": "bk_step_done",
              "effects": "microStep = 電話を1本だけかける"
            },
            {
              "label": "今日やることを3つ書く",
              "nextNodeId": "bk_step_done",
              "effects": "microStep = 今日やることを3つ書く"
            },
            {
              "label": "自分で書く",
              "nextNodeId": "bk_step_own"
            }
          ]
        },
        {
          "id": "bk_step_own",
          "type": "input",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "30秒で始められる大きさで書いてみて。",
          "inputMode": "text",
          "varName": "microStep",
          "placeholder": "例：見積りのファイルを開く",
          "presets": "ファイルを開く,1行だけ書く,資料を1枚だけ出す",
          "nextNodeId": "bk_step_done",
          "confirmLabel": "これにする",
          "defaultValue": "対象ファイルを開く"
        },
        {
          "id": "bk_step_done",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "一手が決まった：戻ったあとなら着手、まだなら離席へ",
          "rules": [
            {
              "when": "back == 1",
              "nextNodeId": "bk_first",
              "label": "席に戻っている"
            },
            {
              "when": "breakSec > 0",
              "nextNodeId": "bk_go",
              "label": "時間まで決まっている"
            }
          ],
          "fallbackNodeId": "bk_place",
          "effects": "stepSet = 1"
        },
        {
          "id": "bk_go",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "break_go",
          "text": "",
          "textVariants": [
            {
              "text": "{{timerEndTime}}には席だ。{{breakDo}}。それだけやって戻ってこい。"
            },
            {
              "text": "行ってこい。戻るのは{{timerEndTime}}。やるのは「{{breakDo}}」だけだ。"
            },
            {
              "text": "{{timerEndTime}}まで仕事は忘れていい。その代わり、時刻だけは守れ。"
            },
            {
              "text": "開始を押して席を立て。{{timerEndTime}}に戻ったら『{{microStep}}』からだ。"
            }
          ],
          "actionTitle": "{{breakDo}}（{{breakRule}}）→ 戻ったら：{{microStep}}",
          "timerSeconds": 600,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "戻れない",
          "successNodeId": "bk_ret_check",
          "retryNodeId": "bk_noreturn",
          "timerSecondsVar": "breakSec",
          "effects": "reason = 10分離席中"
        },
        {
          "id": "bk_ext",
          "type": "action",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "text": "じゃあ、あと3分だけ。{{timerEndTime}}には席にいよう。今いる場所から、もう歩き始めていいよ。",
          "actionTitle": "あと3分：席に向かう",
          "timerSeconds": 180,
          "successLabel": "✓ 席に戻った",
          "retryLabel": "戻れない",
          "successNodeId": "bk_ret_check",
          "retryNodeId": "bk_noreturn",
          "effects": "extended = 1, reason = 10分離席中"
        },
        {
          "id": "bk_noreturn",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "戻りづらいんだね。何が引っかかってる？",
          "choices": [
            {
              "label": "あと3分だけほしい",
              "nextNodeId": "bk_ext",
              "showIf": "extended != 1"
            },
            {
              "label": "戻ってからの仕事が重い",
              "nextNodeId": "bk_n_heavy"
            },
            {
              "label": "まだ気持ちがおさまらない",
              "nextNodeId": "bk_n_feel"
            },
            {
              "label": "話しかけられた・用事を頼まれた",
              "nextNodeId": "bk_n_caught"
            },
            {
              "label": "体調が悪い",
              "nextNodeId": "bk_n_sick"
            }
          ],
          "effects": "back = 1"
        },
        {
          "id": "bk_n_heavy",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_n_heavy",
          "text": "",
          "textVariants": [
            {
              "text": "仕事をしに戻るな。席に座りに戻れ。座るだけなら軽いだろ。"
            },
            {
              "text": "やる気は席のほうに置いてある。先に体だけ運べ。"
            }
          ],
          "nextNodeId": "bk_n_sit"
        },
        {
          "id": "bk_n_feel",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_n_feel",
          "text": "",
          "textVariants": [
            {
              "text": "おさまらないまま戻っていいよ。気持ちを連れたまま、席に座るだけでいい。"
            },
            {
              "text": "すっきりしなくても大丈夫。今日は、だれにも返信しなくていい仕事から触ろう。"
            }
          ],
          "nextNodeId": "bk_n_sit"
        },
        {
          "id": "bk_n_caught",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_n_caught",
          "text": "",
          "textVariants": [
            {
              "text": "「今急ぎが1つあるので、後で伺います」で大丈夫。頼まれたことは1行メモして戻ろう。"
            },
            {
              "text": "引き受けた分だけメモして、今は席に戻ろう。後で時間を決めればいいよ。"
            }
          ],
          "nextNodeId": "bk_n_sit"
        },
        {
          "id": "bk_n_sit",
          "type": "action",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "席に戻って座るところまで。仕事はまだ始めなくていいよ。",
          "actionTitle": "2分：席に戻って座る",
          "timerSeconds": 120,
          "successLabel": "✓ 座った",
          "retryLabel": "それでも戻れない",
          "successNodeId": "bk_ret_ok",
          "retryNodeId": "bk_n_stuck"
        },
        {
          "id": "bk_n_stuck",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "戻れないくらい、消耗してるんだと思う。どうしようか。",
          "choices": [
            {
              "label": "仕事の状況から一緒に見直す",
              "nextNodeId": "weak_execution/we_load_check"
            },
            {
              "label": "吐き出したいことがある",
              "nextNodeId": "bk_vent_write"
            },
            {
              "label": "今日は早めに上がりたい",
              "nextNodeId": "bk_v_leave"
            },
            {
              "label": "とりあえず席には行く",
              "nextNodeId": "bk_ret_ok"
            }
          ]
        },
        {
          "id": "bk_n_sick",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "それは早く言ってよかったよ。どのくらいつらい？",
          "choices": [
            {
              "label": "座っていれば大丈夫そう",
              "nextNodeId": "bk_n_sit"
            },
            {
              "label": "熱・吐き気・めまいがある",
              "nextNodeId": "bk_v_leave"
            }
          ]
        },
        {
          "id": "bk_ret_check",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "戻り：かかった時間のチェック",
          "rules": [
            {
              "when": "actionAwayMin >= 13",
              "nextNodeId": "bk_late",
              "label": "13分以上たっている"
            }
          ],
          "fallbackNodeId": "bk_ret_ok",
          "effects": "back = 1"
        },
        {
          "id": "bk_ret_ok",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "戻り：入口ごとの声かけ",
          "rules": [
            {
              "when": "breakMode == vent",
              "nextNodeId": "bk_r_vent",
              "label": "愚痴から"
            },
            {
              "when": "breakMode == avoid",
              "nextNodeId": "bk_r_avoid",
              "label": "回避から"
            }
          ],
          "fallbackNodeId": "bk_r_focus",
          "effects": "back = 1, reason = 10分離席から戻った"
        },
        {
          "id": "bk_late",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_late",
          "text": "",
          "textVariants": [
            {
              "text": "{{actionAwayMin}}分たってるぞ。だが戻ってきた。そこは勝ちだ。"
            },
            {
              "text": "ちょっと長かったな。責めない。原因だけ聞く。"
            },
            {
              "text": "10分のつもりが{{actionAwayMin}}分だ。気づいた今が、いちばん早い戻り時だ。",
              "tag": "strong"
            }
          ],
          "nextNodeId": "bk_late_why",
          "effects": "back = 1, reason = 10分離席から戻った"
        },
        {
          "id": "bk_late_why",
          "type": "choice",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_alert_warm",
          "text": "何で延びた？",
          "choices": [
            {
              "label": "スマホを見てた",
              "nextNodeId": "bk_l_phone"
            },
            {
              "label": "話しかけられた・用事が入った",
              "nextNodeId": "bk_l_talk"
            },
            {
              "label": "戻りたくなかった",
              "nextNodeId": "bk_l_avoid"
            },
            {
              "label": "時間を見てなかった",
              "nextNodeId": "bk_l_clock"
            }
          ]
        },
        {
          "id": "bk_l_phone",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "serious",
          "backgroundId": "bg_alert_warm",
          "sceneId": "break_l_phone",
          "text": "",
          "textVariants": [
            {
              "text": "スマホは休憩じゃない。次は机に置いて行け。今は伏せて、手元に戻るぞ。"
            },
            {
              "text": "画面から画面に逃げても、頭は休まらない。次の離席はスマホなしだ。"
            }
          ],
          "nextNodeId": "bk_first_route"
        },
        {
          "id": "bk_l_talk",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_l_talk",
          "text": "",
          "textVariants": [
            {
              "text": "それは仕方ないね。頼まれたことがあれば1行だけメモして、自分の仕事に戻ろう。"
            },
            {
              "text": "人と話すのも気分転換になるよ。ここからは自分の時間にしよう。"
            }
          ],
          "nextNodeId": "bk_first_route"
        },
        {
          "id": "bk_l_avoid",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "sceneId": "break_l_avoid",
          "text": "",
          "textVariants": [
            {
              "text": "それでも戻ってきたんだね。えらいよ。最初の一手は、もっと小さくしていいからね。"
            },
            {
              "text": "戻りたくない日もあるよ。今日は30秒だけできれば合格にしよう。"
            }
          ],
          "nextNodeId": "bk_step"
        },
        {
          "id": "bk_l_clock",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_l_clock",
          "text": "",
          "textVariants": [
            {
              "text": "次は、席を立つ前に壁の時計を1回見ておこう。それだけで変わるよ。"
            },
            {
              "text": "時間を忘れるくらい疲れてたのかもね。ここから取り返そう。"
            }
          ],
          "nextNodeId": "bk_first_route"
        },
        {
          "id": "bk_r_focus",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "break_r_focus",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。戻ってこられたね。集中は、始めてから戻ってくるよ。"
            },
            {
              "text": "おかえり。頭が静かなうちに、1つだけ触ろう。"
            },
            {
              "text": "ちゃんと戻ってきた。この10分は、さぼりじゃなくて手入れだよ。"
            }
          ],
          "nextNodeId": "bk_feel"
        },
        {
          "id": "bk_r_avoid",
          "type": "dialogue",
          "characterId": "kaito",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "break_r_avoid",
          "text": "",
          "textVariants": [
            {
              "text": "戻ったな。逃げた奴は戻ってこない。お前は休憩しただけだ。"
            },
            {
              "text": "よし、約束どおりだ。あとは決めた一手だけでいい。"
            },
            {
              "text": "おかえり。避けてたやつの、いちばん端っこだけ触るぞ。"
            }
          ],
          "nextNodeId": "bk_first_route"
        },
        {
          "id": "bk_r_vent",
          "type": "dialogue",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "break_r_vent",
          "text": "",
          "textVariants": [
            {
              "text": "おかえり。全部すっきりしてなくていいよ。戻ってこられただけで十分。"
            },
            {
              "text": "おかえり。さっきの気持ちは、ここに置いたままでいいからね。"
            },
            {
              "text": "よく戻ってきたね。だれかに返信する仕事は、もう少し後にしよう。"
            }
          ],
          "nextNodeId": "bk_feel"
        },
        {
          "id": "bk_feel",
          "type": "choice",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "text": "席を立つ前と比べて、どう？",
          "choices": [
            {
              "label": "少し軽くなった",
              "nextNodeId": "bk_first_route"
            },
            {
              "label": "あまり変わらない",
              "nextNodeId": "bk_same"
            },
            {
              "label": "かえって重くなった",
              "nextNodeId": "bk_worse"
            }
          ]
        },
        {
          "id": "bk_same",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_same",
          "text": "",
          "textVariants": [
            {
              "text": "変わらなくても大丈夫。気分より先に、手を動かしてみよう。"
            },
            {
              "text": "気分は後からついてくるよ。30秒だけ試そう。"
            }
          ],
          "nextNodeId": "bk_first_route"
        },
        {
          "id": "bk_worse",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_calm_forest",
          "text": "そっか。気分転換じゃ足りない何かがありそうだね。",
          "choices": [
            {
              "label": "仕事が詰まってる",
              "nextNodeId": "weak_execution/we_load_check"
            },
            {
              "label": "気持ちを吐き出したい",
              "nextNodeId": "bk_vent_write"
            },
            {
              "label": "体調が悪い",
              "nextNodeId": "bk_n_sick"
            },
            {
              "label": "とりあえず30秒だけやってみる",
              "nextNodeId": "bk_first_route"
            }
          ]
        },
        {
          "id": "bk_first_route",
          "type": "condition",
          "characterId": "rei",
          "expression": "normal",
          "conditionMode": "rules",
          "text": "着手：一手が決まっていなければ聞く",
          "rules": [
            {
              "when": "stepSet == 1",
              "nextNodeId": "bk_first",
              "label": "一手は決定済み"
            }
          ],
          "fallbackNodeId": "bk_step"
        },
        {
          "id": "bk_first",
          "type": "action",
          "characterId": "kaito",
          "expression": "normal",
          "backgroundId": "bg_focus_night",
          "sceneId": "break_first",
          "text": "",
          "textVariants": [
            {
              "text": "まず30秒。『{{microStep}}』。それ以外は見るな。"
            },
            {
              "text": "座ったら考えるな。『{{microStep}}』、30秒だけだ。"
            }
          ],
          "actionTitle": "30秒だけ：{{microStep}}",
          "timerSeconds": 30,
          "successLabel": "✓ できた・触れた",
          "retryLabel": "まだ動けない",
          "successNodeId": "bk_good",
          "retryNodeId": "bk_ng"
        },
        {
          "id": "bk_good",
          "type": "dialogue",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_reset_dawn",
          "sceneId": "break_good",
          "text": "",
          "textVariants": [
            {
              "text": "動いたね。離れて、戻って、始められた。完璧な流れだよ。"
            },
            {
              "text": "ほら、もう始まってる。この勢いで25分だけ行こう。"
            },
            {
              "text": "戻る力がついてきたね。続けよう。"
            }
          ],
          "nextNodeId": "bk_end"
        },
        {
          "id": "bk_end",
          "type": "ending",
          "characterId": "rei",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "ここから25分、この1つだけ。鳴ったら、また顔を上げよう。",
          "actionTitle": "25分集中：{{microStep}}",
          "timerMinutes": 25,
          "closingText": "離れて戻れたら、もう立て直せてる。あとは手元だけ見ていよう。"
        },
        {
          "id": "bk_ng",
          "type": "choice",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "大丈夫。もう1段だけ小さくしよう。",
          "choices": [
            {
              "label": "開いて眺めるだけにする",
              "nextNodeId": "bk_mini"
            },
            {
              "label": "別の一手に変える",
              "nextNodeId": "bk_step"
            },
            {
              "label": "仕事の状況から見直す",
              "nextNodeId": "weak_execution/we_load_check"
            },
            {
              "label": "今日はもう限界",
              "nextNodeId": "work_avoidance/sc_pack_up",
              "effects": "reason = 離席しても動けない",
              "showIf": "hour >= 18 || hour < 5"
            }
          ]
        },
        {
          "id": "bk_mini",
          "type": "action",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "読まなくていいよ。開いて、10秒眺めるだけ。",
          "actionTitle": "10秒：開いて眺める",
          "timerSeconds": 10,
          "successLabel": "✓ 眺めた",
          "retryLabel": "それも無理",
          "successNodeId": "bk_mini_end",
          "retryNodeId": "bk_n_stuck"
        },
        {
          "id": "bk_mini_end",
          "type": "ending",
          "characterId": "mina",
          "expression": "gentle",
          "backgroundId": "bg_focus_night",
          "text": "開けたなら、もう始まってるよ。5分だけ、このまま触ってみよう。",
          "actionTitle": "5分だけ：開いたものを触る",
          "timerMinutes": 5,
          "closingText": "5分で止めてもいいし、続けてもいい。もうゼロじゃないよ。"
        }
      ]
    }
  ]
};
