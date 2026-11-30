---
specdojo:
  id: prj-0001:pjr-hcyb-orchestrator-skill-exec-recover-close-check
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T05:35:04Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T22:20:18Z"
  conclusion: 止まったときの対処と close の前の確かめ方を、skill specdojo-exec-recover と specdojo-close-check に切り出した
  derived_from:
    - PJR-R2J1
---

# PJR-HCYB run が止まったときと close の前の skill を作る

## 1. 概要

specdojo-exec-recover と specdojo-close-check を作り、本文の止まったときの対処と close の前の確かめ方を置き換える

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「実装の todo の分け方」の 3 に沿って、`specdojo-exec-recover` と `specdojo-close-check` の skill を作り、本文の「止まったときの対処」と「close の前の確かめ方」を呼び出しの一文に置き換える。守らないと事故になる要点（例: 親の検証が通っただけで close しない）は 1 行で本文に残す。
- オーケストレーターの本文・skill・`.claude/`・`.agents/` は保護された設定のため、executor は変えない。executor が流す場合は、変更の全文の案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもと、オーケストレーターが feature ブランチで行う（skill `specdojo-exec-in-session` の手順）。
- 本文の正本と 4 つの環境のラッパーは、`npm run orchestrator:sync` で写し、`npm run lint:orchestrator-sync` を通す。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                | 担当         | 状態 | メモ                                                                                                                |
| --- | ------------------------------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------------------------------- |
| 1   | `specdojo-exec-recover` の正本と Claude Code の入口の全文の案を書く | ARC          | done | 対応結果の「skill specdojo-exec-recover の案」                                                                      |
| 2   | `specdojo-close-check` の正本と Claude Code の入口の全文の案を書く  | ARC          | done | 対応結果の「skill specdojo-close-check の案」                                                                       |
| 3   | 本文の「止まったときの対処」「close の前の確かめ方」の置き換えの案  | ARC          | done | 対応結果の「本文の置き換えの案」                                                                                    |
| 4   | 案を反映し、`orchestrator:sync` と `lint:orchestrator-sync` を通す  | orchestrator | open | skill・本文・`.claude/`・`.agents/` は保護された設定で executor は変えない。PJR-DRD0 の本文の冒頭の文の後に反映する |
| 5   | 配る skill を挙げた設定ガイド・コマンドリファレンスの文を直す       | orchestrator | open | 反映の前に直すと配っていない skill を書くことになるため、4 と同じ feature ブランチで直す。文案は対応結果にある      |

## 5. 対応結果

PJR-R2J1 の対応結果の「実装の todo の分け方」の 3 に沿って、2 つの skill と本文の置き換えの全文の案を作った。skill・本文・`.claude/`・`.agents/` は保護された設定のため、executor は案を書くだけで、ファイルは変えていない。案の内容は、2026-11-29 の本文の「close の前の確かめ方」「止まったときの対処」をそのまま移し、手順の入口（原因の読み方・承認・close のコマンド）を足したものである。

### 5.1. skill specdojo-exec-recover の案

正本 `.agents/skills/specdojo-exec-recover/SKILL.md` の全文。

```markdown
---
name: specdojo-exec-recover
description: SpecDojo の exec run が waiting や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順。rate limit、親の検証の失敗、負荷による時間切れ、統合での衝突、保護された設定への変更、commit の hook の失敗、統合済みの run、残った claim を扱う。
---

# SpecDojo の run が止まったときに再開する

この skill は、`exec run` が `waiting` や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順である。プロジェクトに固有の事情（agent の癖、夜間の job など）は、`npx specdojo where playbook --project <project-id>` で引く運用メモに従う。

## 原因を読む

1. 個票の `block_reason` と、result の申し送りを読む。
2. 実行のログで、止まった段（executor・親の検証・reporter・統合・commit）を確かめる。
3. 下の表で原因に当たる行を選ぶ。どれにも当たらなければ推測で再開せず、読んだ内容を利用者に示して相談する。

再開は状態を変える操作のため、原因と再開の仕方を示して承認を得てから流す。

## 原因ごとの再開の仕方

| 止まった理由                                   | 対処                                                                                                                                                                                                                                                         |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| agent の rate limit・つながらない              | `--fallback-executor-by` / `--fallback-reporter-by` で代わりの agent を指定して再開する。解除の時刻が分かれば待つ                                                                                                                                            |
| 親の検証の失敗（型・lint・テストの本当の失敗） | `--resume --resume-from executor` で executor からやり直す。失敗した検証の結果が引き継がれる                                                                                                                                                                 |
| 負荷による時間切れ                             | 負荷を下げてから `--resume` で親の検証を流し直す                                                                                                                                                                                                             |
| 統合での衝突（同じファイルの同じ行など）       | 両方の行を残す形に exec ブランチ側をそろえてから `--resume` する。記帳のファイルの衝突は runner に任せ、手で解かない                                                                                                                                         |
| 保護された設定への変更                         | worktree でその変更だけを戻して `--resume` するか、`exec handoff apply` で利用者の承認のもと当てる                                                                                                                                                           |
| commit の hook の失敗                          | 失敗した段（markdownlint など）の出力を読み、記録のファイルを規約に合わせてから commit する                                                                                                                                                                  |
| 既に統合済みで再開できない                     | 新しい run として `--force-restart` で流す                                                                                                                                                                                                                   |
| 別の agent が claim したまま停止               | `exec release --by specdojo-orchestrator --force` を使う。CLI が runner の停止を確認できない場合や実行中の場合は拒否理由を示し、人の `--force` に引き継ぐ。`--by` に人の名前を代用しない。`--reset-worktree` と `--all-blocked` は利用者の承認を得てから使う |

## 再開のときの注意

- 再開の前に追加の指示を入れるときは、plan を直さず `exec run --register <PJR-XXXX> --resume --resume-from executor --resume-note <text>` を使う。worktree の plan を直すと、統合の前に範囲外の変更として止まる。
- executor が個票の完了条件を壊した（完了条件の中に対応の記録を差し込んだなど）ときは、worktree で完了条件を統合先の版に戻し、記録を対応結果へ移してから `--resume` する。
- reporter の result の書式の違反が直らずに `waiting` になったときは、worktree の result の該当行だけを直し、統合だけを流し直す。成果物は変えない。
- schedule のタスクの再開は `exec resume --task <task-id>` を使う。`exec run --register` の `--resume` とは別のコマンドである。

## してはいけないこと

- worktree の plan を直して指示を足す。
- 記帳のファイル（個票・イベント）の衝突を手で解く。
- `exec release` の `--by` に人の名前を代用する。
- 承認なしに再開する、または `--reset-worktree`・`--all-blocked` を使う。
```

Claude Code の入口 `.claude/skills/specdojo-exec-recover/SKILL.md` の全文。frontmatter は正本と同じにする。

```markdown
---
name: specdojo-exec-recover
description: SpecDojo の exec run が waiting や失敗で止まったとき、または別の agent が claim したまま止まったときに、原因を読み分けて再開する手順。rate limit、親の検証の失敗、負荷による時間切れ、統合での衝突、保護された設定への変更、commit の hook の失敗、統合済みの run、残った claim を扱う。
---

# SpecDojo の run が止まったときに再開する

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/specdojo-exec-recover/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

### 5.2. skill specdojo-close-check の案

正本 `.agents/skills/specdojo-close-check/SKILL.md` の全文。

````markdown
---
name: specdojo-close-check
description: SpecDojo の登録簿の review の項目を close する前に、完了条件を差分・個票の対応結果・result の実物で 1 項目ずつ確かめる手順。agent の報告の確かめ方、完了条件にない変更、統合の後の動作確認、確かめられない条件の扱い、直す点が出たときの流し直しと別の問題の起票、close の記帳を扱う。
---

# SpecDojo の項目を close する前に確かめる

この skill は、登録簿の `review` の項目を close する前に、完了条件を満たしたかを実物で確かめる手順である。プロジェクトに固有の確かめ方（統合の後に流す動作確認の項目など）は、`npx specdojo where playbook --project <project-id>` で引く運用メモに従う。

## 確かめること

- 完了条件を 1 項目ずつ、差分（`git show`）と個票の対応結果と result の両方に照らして確かめる。完了条件が求める記録を result だけで未達と判定せず、個票の対応結果にもあるかを確認する。親の検証が通っただけで close しない。
- agent の「直した」「反映済み」という報告は、実物（ファイルの中身、生成物、コマンドの出力）で確かめる。agent は、権限で編集を拒まれたあとでも完了と報告することがある。
- 完了条件にない変更（特に保護された設定や、利用者の環境に関わる設定）が入っていないかを確かめる。
- runner や CLI の動きを変えた項目は、統合の後に実際の `exec run --register` を 1 回流して動作を確かめてから close する。生成物を変えた項目は、空のリポジトリで生成して確かめる。
- result に `requires_human` と書かれた検証は、手元で流せるものは自分で流して確かめる。
- 外部の事実（モデルのタグ名・版・価格など）は、result に確かめ方がなければ一次情報で確かめる。

## close しないとき

- 確かめられない条件（ホストでの確認など）が残る場合は close せず `review` のまま残し、利用者に確かめ方を示す。
- 確かめた結果、または利用者の確認で直す点が出たら、同じ目的・同じ対象のファイルの手直しは新しく起票しない。元の todo の完了条件に「n 回目の実行（日付）」として直す点を足し、`review` のまま `exec run --register` で流し直す。人の確定を待つ decision は、確定するまで開けたままにし、各回の指摘と判断を個票に足していく。目的が変わる、対象の型やファイルが変わる、元の項目を close してから時間がたっている、のどれかに当たるときだけ新しく起票する。
- 見つけた別の問題は、元の項目を `--from` で記録して起票する。完了条件の範囲を勝手に広げない。

## close する

結論と確かめたことを示して承認を得てから、自分が確かめた記録として `specdojo-orchestrator` を `--by` にして close する。

```bash
npx specdojo register close --project <project-id> --id <PJR-XXXX> \
  --conclusion "<結論>" --by specdojo-orchestrator --reason "<対応経路と確かめたこと>" \
  --commit -m "docs(register <PJR-XXXX>): <日本語の subject>"
```

`-m` の本文には「なぜ」と `Refs: <project-id>:<PJR-XXXX>` を書く。
````

Claude Code の入口 `.claude/skills/specdojo-close-check/SKILL.md` の全文。frontmatter は正本と同じにする。

```markdown
---
name: specdojo-close-check
description: SpecDojo の登録簿の review の項目を close する前に、完了条件を差分・個票の対応結果・result の実物で 1 項目ずつ確かめる手順。agent の報告の確かめ方、完了条件にない変更、統合の後の動作確認、確かめられない条件の扱い、直す点が出たときの流し直しと別の問題の起票、close の記帳を扱う。
---

# SpecDojo の項目を close する前に確かめる

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/specdojo-close-check/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

### 5.3. 本文の置き換えの案

本文の正本 `.agents/specdojo-orchestrator.agent.md` の `## close の前の確かめ方` の節（見出しの次の行から `## 止まったときの対処` の前まで、11 行の箇条）を、次の全文に置き換える。2 行目が、守らないと事故になる要点である。

```markdown
項目を close する前は、skill `specdojo-close-check`（`.agents/skills/specdojo-close-check/SKILL.md`）に従う。

親の検証が通っただけ、または agent の報告だけで close しない。完了条件を 1 項目ずつ実物で確かめ、確かめられない条件が残れば `review` のまま残す。
```

同じく `## 止まったときの対処` の節（見出しの次の行から `## 完了条件の書き方` の前まで、表と 4 つの箇条）を、次の全文に置き換える。

```markdown
run が `waiting` や失敗で止まったとき、または claim が残ったときは、skill `specdojo-exec-recover`（`.agents/skills/specdojo-exec-recover/SKILL.md`）に従う。

再開の前に指示を足すときも worktree の plan を直さず、記帳のファイルの衝突は手で解かない。`exec release` の `--by` に人の名前を代用しない。
```

- 2 つの節の見出しは残す。運用メモ（[[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]）と運用メモの rulebook・template・sample が節の名前で参照しているため。
- 本文は約 266 行から約 245 行になる見込み（close の前の確かめ方は 11 行から 3 行、止まったときの対処は 17 行から 3 行）。
- 反映の後に `npm run orchestrator:sync` と `npm run lint:orchestrator-sync` を通す。`lint:orchestrator-sync` は、呼び出しの行に正本のパスがあることと、正本とラッパーが対であることを検査する。

### 5.4. 配る skill を挙げた文書の文案

反映と同じ feature ブランチで直す（作業内容の 5）。

- [[specdojo:exec-config-guide|exec 設定ガイド]] の「4 つの provider には、skill `specdojo-exec-in-session`…」の段落を、次にする: 「4 つの provider には、オーケストレーターが場面ごとに読む skill（`specdojo-exec-in-session`: 会話の中で登録簿の項目を実装する、`specdojo-exec-recover`: 止まった run を再開する、`specdojo-close-check`: close の前に確かめる）も配ります。正本 `templates/agent-skills/<name>/SKILL.md` を `.agents/skills/<name>/SKILL.md` へ置きます。Codex・OpenCode・Copilot は `.agents/skills` を読むため、正本だけを置きます。Claude Code は `.claude/skills` だけを読むため、正本を読ませるラッパー `templates/claude/skills/<name>/SKILL.md` を `.claude/skills/<name>/SKILL.md` へ併せて置きます。どちらも、既にあるファイルは `--force` なしでは上書きしません。」
- [[specdojo:command-reference|コマンドリファレンス]] の `config scaffold` の「どの provider でも、skill `specdojo-exec-in-session` の正本を…」の文を、次にする: 「どの provider でも、配る skill（`specdojo-exec-in-session`・`specdojo-exec-recover`・`specdojo-close-check`）の正本を `.agents/skills/<name>/SKILL.md` へ置きます。`.agents/skills` を読まない Claude Code には、正本を読ませるラッパーを `.claude/skills/<name>/SKILL.md` へ置きます。」

### 5.5. 決めた点と申し送り

- 2 つの skill の中身は、本文の今の記述を言い換えずに移した。内容の正しさは PJR-C50G・PJR-69ZX・PJR-BFW0 で確かめ済みのため、この項目では置き場だけを変え、足したのは入口の手順（原因の読み方、承認、close のコマンド）だけにした。
- 本文の「タスク実行」にある「失敗して `waiting` になった場合は、個票の `block_reason` と result の申し送りを読み…」の 1 段落は残した。毎回の実行で使う短い案内で、完了条件の置き換えの対象（2 つの節）の外のため。
- 運用メモの「止まったときの再開の使い分け」と「executor の報告に頼らないこと」は直さない。どちらも本文の節の名前で参照しており、節の見出しを残すため参照は切れない。skill を直接指すように直すのは反映の後でよく、反映の前に直すと、まだ無い skill を指すことになる。
- 設定ガイドとコマンドリファレンスは保護された設定ではないが、反映の前に直すと配っていない skill を書くことになるため、文案だけにした。
- 反映は PJR-DRD0 の本文の冒頭の文（「同じ名前の Skill を別に探して読まない」を、本文が名前とパスを挙げた skill は読むと直す案）の後、または同じ feature ブランチで行う。冒頭の文が今のままだと、新しい 2 つの呼び出しと食い違う。
- skill の本文の `##` には番号を付けていない。既存の skill `specdojo-exec-in-session` の書き方に合わせた。

### 5.6. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: 配るオーケストレーターの本文から、run が止まったときの対処と close の前の確かめ方を skill `specdojo-exec-recover`・`specdojo-close-check` に切り出しました。本文には呼び出しの一文と守る要点だけを残し、2 つの skill は `init`・`config scaffold` で `.agents/skills/` と `.claude/skills/` へ配ります。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2j1-orchestrator-skills-extraction|PJR-R2J1 オーケストレーターの本文から skill に切り出す機能を洗い出す]]: 実装の todo の分け方の元
- [[prj-0001:pjr-drd0-orchestrator-skills-foundation|PJR-DRD0 オーケストレーターの skill を足す仕組みを整える]]: 本文の冒頭の文の案と、skill の写しの検査
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]: skill の写しと呼び出しの一文の決まり
- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]: 本文の節の名前で参照している先
