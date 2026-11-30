---
specdojo:
  id: prj-0001:pjr-eq9j-orchestrator-sync-wording
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-11-29T10:20:23Z"
  due_on: "2026-11-30"
  completed_at: "2026-11-29T10:35:19Z"
  conclusion: オーケストレーターの指示の 2 か所に正規の sync を併記し、正本と 10 個の写しへ反映した
  derived_from:
    - PJR-WVWZ
---

# PJR-EQ9J オーケストレーターの指示が互換の register_sync だけを挙げ、sync に触れていない

## 1. 課題内容

0.10.0 で配ったオーケストレーターの指示は、専用ブランチへの push と develop への取り込みの 2 か所で register_sync だけを挙げ、正規の sync を使う project に当てはまらないと読めるため直す

## 2. 入力

- indie の指摘（2026-11-29）: 0.10.0 で配られたオーケストレーターの指示の 20 行目は、互換の `register_sync` だけを挙げていて、sync に触れていない
- オーケストレーターの確認（2026-11-29）: templates/claude/agents/specdojo-orchestrator.md の 20 行目と 159 行目、正本 .agents/specdojo-orchestrator.agent.md の 13 行目と 152 行目が同じ記述。ガイドは sync.enabled（または `register_sync.enabled`）と書いている
- 担当 DEV・期限 2026-11-30 は indie の指定

## 3. 影響範囲

| 項目         | 内容                                                                                      |
| ------------ | ----------------------------------------------------------------------------------------- |
| スコープ     | `sync` を有効にした project で動くオーケストレーター（0.10.0 で配った 4 つの環境の指示）  |
| スケジュール | なし                                                                                      |
| コスト       | なし                                                                                      |
| 品質         | 専用ブランチへの push を自分で行う、または develop への取り込みの手順を飛ばすおそれがある |
| 関係者       | 0.10.0 で `sync` を有効にした利用者                                                       |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | v0.10.0 で `sync` を正規の設定にしたとき、ガイドは「`sync.enabled`（または `register_sync.enabled`）」に直したが、オーケストレーターの指示の本文は直し漏れた                                                                                                                                                                                                                                                                                                                                |
| 対応策   | 正本 `.agents/specdojo-orchestrator.agent.md` の基本方針の push の項目と、別の project への起票の段落の 2 か所を、「`sync`（または互換の `register_sync`）を有効にした project」に直す文案を作る。ほかの skill・ガイド・テンプレートにも `register_sync` だけを挙げている記述がないかを探し、あれば同じ形の文案を作る                                                                                                                                                                       |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| 完了条件 | 直す箇所の一覧と、各箇所の直した後の全文の文案を、個票の対応結果と報告の `handoff` に書く。指示の本文・ラッパー・配布用の写し・skill は保護された設定のため executor は変えない。反映と `npm run orchestrator:sync`・`npm run lint:orchestrator-sync` は indie の承認のもとオーケストレーターが行う。保護されていない文書で直すものがあれば直し、`npm run -s lint:md` と親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く |

## 5. 対応結果

### 5.1. 直す箇所の一覧

正本と写しは保護された設定のため、executor は変えない。各ファイルで 2 か所（基本方針の push の項目 / 別の project への起票の段落）を直す。

- 正本 `.agents/specdojo-orchestrator.agent.md`: 13 行目 / 152 行目
- 配布の写し `templates/claude/agents/specdojo-orchestrator.md`、`templates/codex/agents/specdojo-orchestrator.toml`: 20 行目 / 159 行目
- 配布の写し `templates/codex/orchestrator.md`、`templates/antigravity/orchestrator.md`: 13 行目 / 152 行目
- 配布の写し `templates/opencode/agents/specdojo-orchestrator.md`: 117 行目 / 256 行目
- 配備の写し `.claude/agents/specdojo-orchestrator.md`、`.codex/agents/specdojo-orchestrator.toml`: 20 行目 / 159 行目
- 配備の写し `.github/agents/specdojo-orchestrator.md`: 21 行目 / 160 行目

skill・ガイド・リファレンス・standards は `sync` を併記済みで直す箇所はない。`pm-orchestrator-playbook.md` の 137 行目は 2026-11-25 時点の経緯の記録、`lefthook.yml` 11 行目はコメントで、いずれも直さない。

### 5.2. 直した後の全文の文案

基本方針の push の項目:

```text
- 破壊的変更や直接の `git push` は行わない。`sync`（または互換の `register_sync`）を有効にした project の登録簿の専用ブランチへの push は、specdojo のコマンド（`register ... --commit`・`exec run`・`register branch-push`）に任せる。
```

別の project への起票の段落（変わるのは次の 1 文だけで、ほかの文は現状のまま）:

```text
`sync`（または互換の `register_sync`）を有効にした project では、記帳が専用ブランチへ commit・push されるため、develop への取り込みは登録簿運用ガイドに従う。
```

### 5.3. 反映の手順

- 正本を直したあと、`npm run orchestrator:sync` で写しへ反映し、`npm run lint:orchestrator-sync` で一致を確かめる。indie の承認のもとオーケストレーターが行う。
- executor は保護された指示・ラッパー・配布用の写し・skill を変えていない。保護されていない文書に直すものはなかった。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 行の文案:

```text
- オーケストレーターの指示が、専用ブランチへの push と develop への取り込みの 2 か所で互換の `register_sync` だけを挙げていたため、正規の `sync` も併記した（PJR-EQ9J）。
```

### 5.5. 再発防止

設定の呼び名を変える変更では、ガイドだけでなく指示の正本と写しも `grep` で探して直す。

## 6. 関連ドキュメント

- 派生元: PJR-WVWZ
