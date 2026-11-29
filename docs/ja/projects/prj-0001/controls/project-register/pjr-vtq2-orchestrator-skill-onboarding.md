---
specdojo:
  id: prj-0001:pjr-vtq2-orchestrator-skill-onboarding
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
  registered_at: "2026-11-29T05:33:43Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T22:23:08Z"
  conclusion: 導入直後に登録簿の状況から足りない設定を 1 問ずつ聞く手順を、skill specdojo-onboarding にまとめた（9b9b6d01c0）
  derived_from:
    - PJR-R2J1
---

# PJR-VTQ2 onboarding の skill を作る

## 1. 概要

起票の状況から repos・ブランチの流れなどを利用者に順に聞き、specdojo.config.json を整える specdojo-onboarding を作る

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「onboarding で聞く項目と順番」に沿って、`specdojo-onboarding` の skill を作る。本文の「導入直後の進め方」は呼び出しの一文に置き換える。
- プロダクトのリポジトリのブランチの流れ（git flow・GitHub flow など）を聞き、答えから `repos[].integration_branch` を決める（indie の追加、2026-11-29）。ブランチ運用ガイドの「GitHub flow と git flow での `integration_branch` の選び方」を参照する。
- 設定を書く前に差分を示して承認を得る手順と、`config show`・`exec validate` で確かめる手順を書く。
- オーケストレーターの本文・skill・`.claude/`・`.agents/` は保護された設定のため、executor は変えない。executor が流す場合は、変更の全文の案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもと、オーケストレーターが feature ブランチで行う（skill `specdojo-exec-in-session` の手順）。
- 本文の正本と 4 つの環境のラッパーは、`npm run orchestrator:sync` で写し、`npm run lint:orchestrator-sync` を通す。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                | 担当         | 状態 | メモ                                                                                                                                                  |
| --- | ----------------------------------------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | PJR-R2J1 の聞く項目・ブランチワークフローガイド・設定リファレンス・同期の検査を読む | ARC          | done | 対応結果の冒頭                                                                                                                                        |
| 2   | skill `specdojo-onboarding` の正本と Claude Code の入口の全文案を書く               | ARC          | done | 対応結果の「skill の正本の案」「Claude Code の入口の案」                                                                                              |
| 3   | 本文の「導入直後の進め方」を置き換える案を書く                                      | ARC          | done | 対応結果の「本文の差し替えの案」                                                                                                                      |
| 4   | 案を保護された設定へ反映し、写しを作って同期の検査を通す                            | orchestrator | done | オーケストレーターが indie の承認（2026-11-30）のもと feature/prj-0001/orchestrator-skills で反映し、同期の検査と npm pack の init での配布を確かめた |
| 5   | CHANGELOG に書く事項の文案を書く                                                    | ARC          | done | 対応結果の「CHANGELOG に書く事項」                                                                                                                    |

## 5. 対応結果

[[prj-0001:pjr-r2j1-orchestrator-skills-extraction|PJR-R2J1]] の「onboarding で聞く項目と順番」、[[specdojo:branch-workflow-guide|ブランチワークフローガイド]] の「GitHub flow と git flow での `integration_branch` の選び方」、[[specdojo:specdojo-config-reference|設定リファレンス]] の `repos` のキーとローカル設定、既存の skill `specdojo-exec-in-session` の形、`tools/validate-orchestrator-sync.mjs` の検査（配る skill は `specdojo-` で始め、正本と Claude Code の入口を対で持ち、本文の呼び出しの行に正本のパスを書く）を読み、全文の案を作った。保護された設定のため、本文・skill・`templates/` は変えていない。反映は「反映の手順」で行う。

### 5.1. skill の正本の案

置き場は `.agents/skills/specdojo-onboarding/SKILL.md`。

````markdown
---
name: specdojo-onboarding
description: SpecDojo を導入した直後や、登録簿の起票の内容に設定が足りないと分かったときに、登録簿と設定の状況を読み、プロダクトのリポジトリとそのブランチの流れなどを利用者に 1 問ずつ聞いて `.specdojo/specdojo.config.json` を整える手順。`config init` の直後、「何から始めればよいか」と聞かれたとき、コードの変更を含む todo があるのに `repos` が無いときに使う。
---

# SpecDojo の導入と設定を整える

この skill は、導入の直後や設定の不足に気づいたときに、オーケストレーターが利用者に順に聞いて `.specdojo/specdojo.config.json` を整える手順である。設定キーの意味は `docs/ja/specdojo/references/specdojo-config-reference.md` を正とし、ここに再掲しない。

## 最初の起票へ進める

`config init` の直後に使えるのは register である。catalog や schedule は設定キーの追加が要るため、いきなり案内しない。登録簿がまだ無ければ、次の順で進める。

```bash
npx specdojo register scaffold --project <project-id>
npx specdojo register add --project <project-id> --type todo --title "<title>"
npx specdojo register build --project <project-id>
```

利用者が「何から始めればよいか」と尋ねたら、解決したい課題を `issue`、決めたいことを `decision`、やることを `todo` として起票することを勧める。成果物カタログや schedule は、扱う成果物が定まってから広げる。

## 手順

### 1. 状況を読む（聞かない）

次を読み、すでに決まっている項目を把握する。ここでは利用者に質問しない。

- `npx specdojo config show` の内容（`current_project`・`projects`・`repos`・`catalog_path`・`external_projects`・`sync`・`register_sync`）
- 登録簿の一覧の起票の数と、開いている `todo` の内容（コードの変更を含むか）
- `.specdojo/specdojo.local.config.json` があるか

### 2. 足りない項目だけを 1 問ずつ聞く

次の順に、答えが決まっていない項目だけを 1 問ずつ聞く。決まっている項目はとばす。1 問に複数の項目をまとめない。

1. 対象の project: `config init` で決めた project の ID と名前で合っているか。複数あるときは `current_project` をどれにするか。
2. プロダクトのリポジトリ: 開いている `todo` にコードの変更が含まれるのに `repos` が無いときに聞く。名前（`project` は予約名で使えない）とパスを聞く。パスにリポジトリがあることを確かめてから次へ進む。無いリポジトリを宣言すると設定の読み込みがエラーになる。
3. ブランチの流れ: 2 のリポジトリごとに聞き、「ブランチの流れから統合先を決める」で `integration_branch` と `integration_strategy` を決める。
4. worktree での準備: 依存の導入（`setup.install`）と生成物の build（`setup.build`）を worktree ごとに行うか。
5. 人ごとのパスの違い: 2 のパスが人によって違うなら、共有の設定には代表のパスを書き、各自の違いは `.specdojo/specdojo.local.config.json` で差し替える。ローカル設定は各自が書くもので、commit しない。
6. 成果物カタログ: 扱う成果物が定まっている場合に限り、`catalog_path` を足して `catalog scaffold` へ進むか聞く。定まっていなければ聞かずに、後で広げられることだけを伝える。
7. 別の project: 別の project の登録簿へ起票するか（`external_projects`）、チームで登録簿を同期するか（`sync`）。
8. agent への委任: `exec run` で agent に任せるか。provider の設定・agent の名簿・`exec-defaults.yaml` は `npx specdojo config scaffold --provider <name>` か `init` の再実行で整えることを案内する。この skill では書かない。

### 3. ブランチの流れから統合先を決める

プロダクトのリポジトリのブランチの流れを、git flow・GitHub flow・そのほかから選んでもらう。分からなければ、`git -C <path> branch --list` の結果を示し、`develop` があるかを手がかりに確かめる。答えから次のように決める。

| ブランチの流れ                             | `integration_branch`                             | `integration_strategy`                                      |
| ------------------------------------------ | ------------------------------------------------ | ----------------------------------------------------------- |
| git flow                                   | `develop`                                        | ローカルで統合するなら `merge`（早送りだけを許すなら `ff`） |
| GitHub flow で `main` への PR を必須にする | `main`                                           | `branch-only`（runner は統合せず、PR は利用者が作る）       |
| GitHub flow でトピックのブランチへ統合する | トピックのブランチ名（例: `feature/<topic>`）    | `merge`                                                     |
| そのほか・決められない                     | 書かない（そのリポジトリの現在のブランチを使う） | 書かない                                                    |

- 根拠は `docs/ja/specdojo/guides/branch-workflow-guide.md` の「GitHub flow と git flow での `integration_branch` の選び方」である。表に当たらない運用は、このガイドを利用者と読んで決める。
- 決めたブランチがそのリポジトリにローカルにあることを、`git -C <path> branch --list <branch>` で確かめる。無ければ書かずに、ブランチを作るかどうかを利用者に聞く。
- トピックを run ごとに変える場合は、設定を書き換えずに `exec run --integration-branch <repo>=<branch>` で指定できることを伝える。
- 書かない場合は、`main` を出したまま run すると `main` へ統合されることを伝え、書くことを勧める。

### 4. 差分を示して承認を得る

書く前に、`.specdojo/specdojo.config.json`（必要なら `.specdojo/specdojo.local.config.json` も）の変更を差分の形で示す。差分には、足すキー・変えるキーと、それぞれを決めた答えを添える。承認を得てから書く。承認の後に内容を変えたら、示し直して承認を取り直す。

### 5. 書いて確かめる

書いた後に、次の 2 つを流す。

```bash
npx specdojo config show --project <project-id>
npx specdojo exec validate --project <project-id>
```

- `config show` で、`repos` の値と、どの値がローカル設定から来たかが答えのとおりかを確かめる。
- `exec validate` で、設定が読み込めて検証が通ることを確かめる。エラーが出たら、出力を示して直し、手順 4 から行う。
- 確かめた結果を利用者に示す。commit は本文の基本方針（現在のブランチを示し、対象ファイルとメッセージの承認を得る）に従う。ローカル設定は commit しない。

## してはいけないこと

- 承認の前に設定を書く。
- 利用者が答えていない項目を推測で書く。
- 一度に複数の項目を聞く。
- 認証情報・秘密鍵・`.env`・`secrets/` を読む。
````

### 5.2. Claude Code の入口の案

置き場は `.claude/skills/specdojo-onboarding/SKILL.md`。既存の `specdojo-exec-in-session` の入口と同じ形にする。

```markdown
---
name: specdojo-onboarding
description: SpecDojo を導入した直後や、登録簿の起票の内容に設定が足りないと分かったときに、登録簿と設定の状況を読み、プロダクトのリポジトリとそのブランチの流れなどを利用者に 1 問ずつ聞いて `.specdojo/specdojo.config.json` を整える手順。`config init` の直後、「何から始めればよいか」と聞かれたとき、コードの変更を含む todo があるのに `repos` が無いときに使う。
---

# SpecDojo の導入と設定を整える

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/specdojo-onboarding/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

### 5.3. 本文の差し替えの案

`.agents/specdojo-orchestrator.agent.md` の「導入直後の進め方」の見出しの下（説明の 1 文、コードブロック、「何から始めればよいか」の段落、catalog の段落）を、次の 2 段落に置き換える。見出しは残す。

```markdown
導入の直後、「何から始めればよいか」と聞かれたとき、起票の内容に設定が足りないと分かったときは、skill `specdojo-onboarding`（`.agents/skills/specdojo-onboarding/SKILL.md`）があればその手順に従う。

`config init` の直後に使えるのは register である。catalog や schedule は設定キーの追加が要るため、いきなり案内しない。
```

- 1 段落目は `findSkillCallProblems` の決まり（名前と正本のパスを同じ行に書く）に合わせ、既存の `specdojo-exec-in-session` の一文と同じ「あれば」の形にした。
- 2 段落目は、守らないと利用者を詰まらせる要点のため、PJR-R2J1 の基準（事故になる要点は 1 行で本文にも残す）に従って残す。

### 5.4. 反映の手順

indie の承認のもと、オーケストレーターが skill `specdojo-exec-in-session` の手順で feature ブランチ（例: `feature/prj-0001/orchestrator-skill-onboarding`）で行う。

1. 「skill の正本の案」と「Claude Code の入口の案」を、外側の囲み（4 つのバッククォート）を除いて、それぞれの置き場に書く。
2. 「本文の差し替えの案」を `.agents/specdojo-orchestrator.agent.md` に反映する。
3. `npm run orchestrator:sync` で 4 つの環境のラッパーと `templates/agent-skills/specdojo-onboarding/`・`templates/claude/skills/specdojo-onboarding/` へ写し、`npm run lint:orchestrator-sync` を通す。
4. `npm run -s lint:md` と親の検証を通す。
5. 空のリポジトリで `npm pack` を入れて `init` を流し、`.agents/skills/specdojo-onboarding/` と `.claude/skills/specdojo-onboarding/` が配られることを確かめる（PJR-R2J1 の「実装の todo の分け方」）。

### 5.5. 決めた点と申し送り

- 完了条件の本文が文字化けしていたため、PJR-R2J1 とブランチワークフローガイドの見出しから元の文を復元した。意味は変えていない。
- 同期の設定は、PJR-R2J1 の案の `register_sync` に加え、新しく有効にするときの形である `sync` を入れた。設定リファレンスが新しい project には `sync` を勧めるため。
- PJR-R2J1 の 6 問を 8 問に分けた。ブランチの流れ（indie の追加）と worktree での準備を独立させ、1 問に複数の項目をまとめないため。
- ブランチの流れの表は、ガイドの表（GitHub flow はトピックのブランチ、git flow は `develop`）に、設定リファレンスの PR 必須の例（`main` と `branch-only`）を GitHub flow の 1 行として足した。GitHub flow では `main` への PR を必須にする運用が多いため。
- 決められないときは `integration_branch` を書かず、省略時の動き（現在のブランチ）と `main` に統合される恐れを伝えて書くことを勧める。推測で書かないため。
- 設定キーの意味は skill に再掲せず、設定リファレンスを正とした（`vp-arc-conciseness`）。
- 「最初の起票へ進める」は、本文から移した register の順と起票の勧め方である。`config init` は済んだ前提のため、コードブロックから外した。
- agent の名簿と `exec-defaults.yaml` は provider の雛形で作るものなので、skill では書かず `config scaffold --provider <name>` を案内するだけにした。

### 5.6. CHANGELOG に書く事項

区分は「追加」と「変更」。

- 追加: オーケストレーターの skill `specdojo-onboarding` を足しました。導入の直後や設定の不足に気づいたときに、登録簿と設定の状況を読み、プロダクトのリポジトリとそのブランチの流れ（git flow・GitHub flow）などを 1 問ずつ聞いて、差分の承認の後に `.specdojo/specdojo.config.json` を整えます。`init` と `config scaffold --provider <name>` で配られます（PJR-VTQ2）。
- 変更: オーケストレーターの本文の「導入直後の進め方」を、skill `specdojo-onboarding` を呼ぶ一文に置き換えました（PJR-VTQ2）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
