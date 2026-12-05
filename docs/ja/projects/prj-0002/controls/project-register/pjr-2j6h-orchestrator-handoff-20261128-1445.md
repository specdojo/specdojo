---
specdojo:
  id: prj-0002:pjr-2j6h-orchestrator-handoff-20261128-1445
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-11-28T14:45:08Z"
  due_on: null
  completed_at: "2026-12-05T05:06:19Z"
  conclusion: 引き継いだ review・waiting の項目と判断待ちは、2026-11-29 のセッションですべて片付けた
---

# PJR-2J6H オーケストレーターの引き継ぎ（2026-11-28 14:45 UTC）

## 1. 引き継ぎ元と先

- 引き継ぎ元: specdojo-orchestrator（Claude Code、2026-11-28 夜のセッション）。
- 引き継ぎ先: 次に prj-0002 を扱う対話型オーケストレーター。

## 2. 有効な承認の範囲

- indie の「寝ている間に自律的にできるところまで進めて」（2026-11-28）は、そのセッション限りで終わった。次のセッションには引き継がない。
- 有効な承認はない。close・push・保護された設定（`package.json` など）の反映・履歴の記録の直接の修正は、PJR-066M の回答を受けてから行う。

## 3. 進行中

- review の項目:
  - [[prj-0002:pjr-9gb9-lp-comprehension-debt-message|PJR-9GB9]] specdojo-lp を、理解の負債を中心の課題とするメッセージに書き直す
  - [[prj-0002:pjr-mr7s-lp-roadmap-kata-waza-ryu|PJR-MR7S]] LP の「これから」に Kata・Waza・Ryu の役割を追記する
  - [[prj-0002:pjr-p8g7-readme-cse-positioning|PJR-P8G7]] README と package.json の紹介文を Continuous Specification Engineering の位置付けに合わせる
  - [[prj-0002:pjr-pw1y-cse-definition|PJR-PW1Y]] Continuous Specification Engineering の定義の文と略称を決めて正本にまとめる
- waiting の項目:
  - [[prj-0002:pjr-b3w9-exec-defaults|PJR-B3W9]] prj-0002 専用の exec 既定設定を用意する
  - [[prj-0002:pjr-tc7v-history-link-9tsg-plan|PJR-TC7V]] PJR-9TSG の plan のラベル付きリンクを autolink に直す

## 4. 判断待ち

- 開いている question:
  - [[prj-0002:pjr-066m-night-2026-11-28-decisions|PJR-066M]] 2026-11-28 夜の自律の作業の後に判断が要る事項
- waiting の項目:
  - [[prj-0002:pjr-b3w9-exec-defaults|PJR-B3W9]] prj-0002 専用の exec 既定設定を用意する
  - [[prj-0002:pjr-tc7v-history-link-9tsg-plan|PJR-TC7V]] PJR-9TSG の plan のラベル付きリンクを autolink に直す

## 5. 注意点

- 2026-11-28 に v0.10.0 と prj-0001 の develop（`902f741042`）を prj-0002 の develop へ取り込み、origin へ push した。その後の記帳と run の commit は push していない。
- prj-0002 の CLI は `node dist/specdojo.js` で起動した。PATH の `specdojo` は prj-0001 の checkout（`specdojo`）の dist につながっている。
- codex は 2026-12-01 01:00 JST まで使わない（indie の依頼）。夜の run は opus-executor・sonnet-executor と sonnet-reporter で流した。
- specdojo-lp の型検査とビルドは executor の sandbox で流せない。sandbox の外で `ASTRO_TELEMETRY_DISABLED=1 npm run typecheck` と `npm run build` を流して確かめる。
- 起票の `--input` に、違反と同じ記法（外部 URL のラベル付きリンク）を書き写さない。入力は run の plan に写され、plan は runner が守る記録のため executor では直せない。
- prj-0001 の PJR-0GPZ: 旧い置き場（`exec/plans`・`exec/results`）の変更は、統合で黙って外され、run は成功と報告される。直るまでは、こうしたファイルの直しを exec に任せない。
- prj-0001 の同期ブランチの設定は prj-0002 を知らないため、prj-0001 への起票で `--from prj-0002:...` は使えない。由来は入力に書いた。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
