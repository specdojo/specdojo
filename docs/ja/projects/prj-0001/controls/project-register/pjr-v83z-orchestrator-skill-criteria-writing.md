---
specdojo:
  id: prj-0001:pjr-v83z-orchestrator-skill-criteria-writing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T05:36:26Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T22:23:44Z"
  conclusion: 完了条件の書き方を skill specdojo-criteria-writing に切り出した（5d7f861da4）
  derived_from:
    - PJR-R2J1
---

# PJR-V83Z 完了条件の書き方の skill を作る

## 1. 概要

specdojo-criteria-writing を作り、本文の完了条件の書き方と登録簿の使い方の該当の段落を置き換える

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「実装の todo の分け方」の 4 に沿って、`specdojo-criteria-writing` の skill を作り、本文の「完了条件の書き方」と「登録簿の使い方」の該当の段落を呼び出しの一文に置き換える。
- オーケストレーターの本文・skill・`.claude/`・`.agents/` は保護された設定のため、executor は変えない。executor が流す場合は、変更の全文の案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもと、オーケストレーターが feature ブランチで行う（skill `specdojo-exec-in-session` の手順）。
- 本文の正本と 4 つの環境のラッパーは、`npm run orchestrator:sync` で写し、`npm run lint:orchestrator-sync` を通す。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                              | 担当         | 状態 | メモ                                                                                                                                                  |
| --- | ----------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | skill の本文と本文の置き換えの全文の案を書く                      | ARC          | done | 対応結果の「保護された設定の変更の案」                                                                                                                |
| 2   | skill の正本・ラッパーを置き、本文を置き換えて同期・検査を通す    | orchestrator | done | オーケストレーターが indie の承認（2026-11-30）のもと feature/prj-0001/orchestrator-skills で反映し、同期の検査と npm pack の init での配布を確かめた |
| 3   | 運用メモの「登録簿項目の完了条件の書き方」の参照先を skill に直す | orchestrator | done | オーケストレーターが indie の承認（2026-11-30）のもと feature/prj-0001/orchestrator-skills で反映し、同期の検査と npm pack の init での配布を確かめた |

## 5. 対応結果

PJR-R2J1 の対応結果の「実装の todo の分け方」の 4 に沿って、skill `specdojo-criteria-writing` の全文と、本文の「完了条件の書き方」と「登録簿の使い方」の該当の段落の置き換えの案を書いた。skill の置き場（`.agents/skills/`・`.claude/skills/`）と本文（`.agents/specdojo-orchestrator.agent.md`）は保護された設定のため、executor はファイルを変えていない。変えたのはこの個票だけである。

### 5.1. 保護された設定の変更の案

オーケストレーターが indie の承認のもと、feature ブランチで skill `specdojo-exec-in-session` の手順で反映する。反映の後に `npm run orchestrator:sync` で配布原本（`templates/agent-skills/`・`templates/claude/skills/`）と 4 つの環境のラッパーへ写し、`npm run lint:orchestrator-sync` と `npm run -s lint:md` を通す。PJR-DRD0 の走査の仕組みにより、写しの一覧を足す必要はない。

新しく作る `.agents/skills/specdojo-criteria-writing/SKILL.md` の全文:

```markdown
---
name: specdojo-criteria-writing
description: SpecDojo の登録簿の個票の完了条件を書く・直す手順。起票の後に完了条件を埋めるとき、exec run に流す前に完了条件を見直すとき、確かめた結果の直す点を完了条件に足すときに使う。検証できる形、検査と親の検証、CHANGELOG、保護された設定、未決の点、書式の注意を扱う。
---

# SpecDojo の個票の完了条件を書く

この skill は、登録簿の個票（`pjr-<id>-<topic>.md`）の `完了条件` を書く・直すときの手順である。完了条件は `exec plan` の入力になり、executor はこれを作業の基準にする。曖昧なまま実行へ流すと、agent が意図と違う範囲を実装する。

## 手順

1. 個票の `概要` と `入力` を読む。会話で確かめた事実と委任の範囲だけを材料にし、足りない事実は推測で埋めない。利用者に聞くか、`_TODO_` のまま残して何が足りないかを伝える。
2. 下の「書くこと」と「書き方の注意」に沿って案を作り、利用者に示して承認を得る。
3. 承認を得てから、案を `tmp/` などのファイルに書き、`npx specdojo register update --project <project-id> --id <PJR-XXXX> --section 完了条件 --section-file <path> --commit` で記帳する。
4. 実行の前に確かめたいときは、`npx specdojo exec plan --project <project-id> --register <PJR-XXXX>` で plan を作り、完了条件が意図どおりに入るかを見る。

## 書くこと

- 検証できる形で書く。何を変えれば終わりか、どう確かめるかが、文から読み取れるようにする。
- 作業を終える前に流す検査（型検査・lint・単体テストなど）と、通すべき親の検証を書く。
- CHANGELOG の書き方は、プロジェクトの運用メモ（`npx specdojo where playbook --project <project-id>` で引く）の決まりに従うと書く。決まりがなければ、各項目が CHANGELOG の同じ節へ直接書くと並べて流したときに統合で衝突しやすいことを踏まえ、書き方を利用者と決める。公開済みの版の節は変えないと書く。
- 決まりがないときの推奨は、項目では `CHANGELOG.md` を変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作って区分（追加・変更・不具合修正など）と行の文案を書かせ、リリースでその小節を集める方式である。
- 保護された設定に触れる場合は、案を個票の対応結果に書き、pipeline では報告の `handoff` にも書くと指示する。反映は利用者の承認のもとで行うと書く。
- 未決の点は `_UNDECIDED_` で残すか、executor に決めさせて理由を記録させるかを明記する。記録の先は個票の対応結果とし、pipeline では報告の `handoff` にも書かせる。
- 「result に書く」と指示するのは、executor が result を直接書ける実行形式に限る。pipeline では executor は result を編集しない。

## 書き方の注意

- 完了条件の中に、見出しの形の文字列（連番付きの小節の見出しなど）をそのまま書かない。executor が見出しと取り違え、完了条件の文の途中に記録を差し込む。
- 読むだけの文書はパスで書かず、名前で書く。runner は完了条件に書かれたパスを変更の範囲と推定し、同じパスを書いた項目どうしを順番待ちにする。
- Markdown では、`*` や `_` を含む語（glob など）をコードの書式にする。コードの書式の中を空白で始めたり終えたりしない。
- 素の URL は markdownlint の MD034 で commit が止まるため、`<https://...>` と書く。
```

新しく作る `.claude/skills/specdojo-criteria-writing/SKILL.md` の全文（既存の `specdojo-exec-in-session` のラッパーと同じ形）:

```markdown
---
name: specdojo-criteria-writing
description: SpecDojo の登録簿の個票の完了条件を書く・直す手順。起票の後に完了条件を埋めるとき、exec run に流す前に完了条件を見直すとき、確かめた結果の直す点を完了条件に足すときに使う。検証できる形、検査と親の検証、CHANGELOG、保護された設定、未決の点、書式の注意を扱う。
---

# SpecDojo の個票の完了条件を書く

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/specdojo-criteria-writing/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

本文の正本 `.agents/specdojo-orchestrator.agent.md` の「登録簿（register）の使い方」の次の段落（2026-11-29 の時点の 128 行目）を置き換える。

置き換える前:

```markdown
起票後は個票を開き、`概要` / `完了条件` / `作業内容` を埋める。**完了条件は exec plan の入力になる**ため、検証可能な形で書く。曖昧なまま実行へ流すと、agent が意図と違う範囲を実装する。
```

置き換えた後:

```markdown
起票後は個票を開き、`概要` / `完了条件` / `作業内容` を埋める。完了条件は「完了条件の書き方」に従って書く。
```

本文の正本の「完了条件の書き方」の章（見出しの次の行から「agent の選び方」の見出しの前まで、箇条書き 9 行）を、次の全文に置き換える。見出し `## 完了条件の書き方` はそのまま残す。

```markdown
- 個票の完了条件を書く・直すときは、skill `specdojo-criteria-writing`（`.agents/skills/specdojo-criteria-writing/SKILL.md`）に従う。
- 完了条件は `exec plan` の入力になるため、検証できる形で書く。曖昧なまま実行へ流すと、agent が意図と違う範囲を実装する。
```

本文は 12 行の記述（章の 9 行と段落の 1 行のうち 2 文）が 3 行になる見込みで、PJR-R2J1 の見込み（-9 行）と同じ。

### 5.2. 運用メモの変更の案

[[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]] の「登録簿項目の完了条件の書き方（CHANGELOG を個票の申し送りでまとめる）」の最初の段落を、次の全文に置き換える。箇条書きの 3 行は変えない。

```markdown
prj-0001 の CHANGELOG の決まりは、PJR-EPQ3 の決定どおり、skill `specdojo-criteria-writing` にある推奨の方式（項目では `CHANGELOG.md` を変えず、個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書き、リリースで集める）とする。見出しの形の文字列を完了条件に書かないことも同じ skill に従う。prj-0001 では次を加える。
```

### 5.3. 決めた点

- 本文の「完了条件の書き方」の章は消さず、呼び出しの一文と、守らないと事故になる要点（検証できる形で書く）の 1 行を残した。PJR-R2J1 の「切り出しの基準」の「本文に残す」の 4 つ目に合わせ、「登録簿の使い方」の段落は同じ一文を重ねず章の名前で指すようにした。skill を呼ぶ行を 1 か所にすると、`SKILL CALL` の検査の対象も 1 行で済む。
- skill の本文は今の本文の 9 行を言い換えずに移し、手順（案を示す・`register update --section` で記帳・`exec plan` で確かめる）と、「登録簿の使い方」にある素の URL の注意を足した。手順は本文の「登録簿の使い方」の起票後の段落（案を示して承認を得てから書き込む）に合わせた。
- 素の URL の注意は本文の「登録簿の使い方」にも残す。完了条件だけでなく個票の本文全体に効くため。
- 本文の「実行の運び方」にある保護された設定の箇条（完了条件での指示の仕方を含む）は、実行の場面の注意としてこの項目の範囲の外とし、変えない。
- 運用メモは保護された設定ではないが、skill が反映される前に参照先を skill に直すと、無い skill を指す期間ができる。そのため executor は直さず、本文の反映と同じ commit でオーケストレーターが直す案にした。
- `.claude/skills/` のラッパーの `description` は、既存の `specdojo-exec-in-session` と同じく正本と同じ文にした。

### 5.4. 残課題

- 作業内容の 2 と 3 は保護された設定の反映と、それに合わせた運用メモの直しで、`open` のまま残す。上の案で、indie の承認のもとオーケストレーターが反映する。
- 反映の後に `npm run orchestrator:sync`・`npm run lint:orchestrator-sync`・`npm run -s lint:md` を通し、本文の行数が見込みどおり減ったことを確かめる。

### 5.5. CHANGELOG に書く事項

- 区分: Added
- 行の文案: 個票の完了条件の書き方を、オーケストレーターの skill `specdojo-criteria-writing` として配るようにした。オーケストレーターの本文の「完了条件の書き方」は、skill を呼ぶ一文と要点だけになった。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
