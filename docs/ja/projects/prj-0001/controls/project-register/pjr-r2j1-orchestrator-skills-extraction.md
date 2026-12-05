---
specdojo:
  id: prj-0001:pjr-r2j1-orchestrator-skills-extraction
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  registered_at: "2026-11-29T03:11:49Z"
  completed_at: "2026-11-29T21:24:50Z"
  conclusion: オーケストレーターの本文から skill に切り出す機能を洗い出し、todo に分けた
---

# PJR-R2J1 オーケストレーターの本文から skill に切り出す機能を洗い出す

## 1. 概要

オーケストレーターの本文の肥大化を避けるため、onboarding やリリースの手順など skill に切り出す候補と基準、配り方、実装の todo の分け方をまとめる（調査だけ）

## 2. 入力

- indie の提案（2026-11-29）: onboarding のときに、todo の起票の状況などから repos の設定を促し、specdojo.config.json を利用者に色々聞いて整えるようにしたい。agent.md に書くと肥大化するため、skill にしてオーケストレーターから呼び出したい
- indie の提案（2026-11-29）: リリースの手順などもオーケストレーターの手順にしたい。skill に切り出したほうがよい機能を洗い出してほしい
- 2026-11-29 の時点で、オーケストレーターの本文（.agents/specdojo-orchestrator.agent.md）は 266 行。配っている skill は specdojo-exec-in-session の 1 つ
- 担当・期限は未定
- indie の追加（2026-11-29、調査の後）: onboarding では、プロダクトのリポジトリのブランチの流れ（git flow・GitHub flow など）も聞く。答えから `repos[].integration_branch` を決める（ブランチ運用ガイドの「GitHub flow と git flow での `integration_branch` の選び方」）。onboarding の skill の実装の todo の完了条件に入れる

## 3. 完了条件

- 対話型オーケストレーターの本文（SSOT と 4 つの環境のラッパー）と、prj-0001 のオーケストレーター運用メモを読み、skill に切り出す候補を洗い出す。
- 切り出すかどうかの基準を先に決めて個票の対応結果に書く（例: 特定の場面でだけ使う、手順が長い、利用者に順に聞いていく、毎回のセッションでは要らない）。本文に残すべきもの（どの場面でも守る方針・禁止事項など）の基準も書く。
- 候補ごとに、名前の案・使う場面（呼び出すきっかけ）・今の記述の場所・本文に残す呼び出しの一文・配布するか（全利用者向けか、prj-0001 だけのものか）・使う specdojo のコマンド・本文の行数の減り方の見込みを、個票の対応結果に表で書く。
- 次の候補は必ず検討する。
  - onboarding（登録簿の起票の状況から、`repos` などの設定を利用者に順に聞いて促し、`specdojo.config.json` を整える）
  - リリースの手順（prj-0001 の運用メモのリリースの手順）
  - セッションの始めと終わり（handoff の受け取りと起票）
  - close の前の確かめ方
  - 止まったときの対処
  - 完了条件の書き方
- 既存の skill（`specdojo-exec-in-session`）の配り方（`templates/agent-skills/`・`templates/claude/skills/` と init での導入）を調べ、4 つの環境（Claude Code・Codex・Copilot・Antigravity）で skill を呼び出せるかと、呼び出せない環境での扱いを書く。
- 切り出しの実装を todo に分ける案（順番と、まとまりごとの対象）を個票の対応結果に書く。onboarding の skill は、利用者に聞く項目と順番の案も書く。
- 変えるのはこの個票だけとする。オーケストレーターの本文・skill・templates・運用メモは変えない（保護された設定を含むため）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                    | 担当         | 状態 | メモ                                                                             |
| --- | ------------------------------------------------------- | ------------ | ---- | -------------------------------------------------------------------------------- |
| 1   | 切り出しの基準を決め、候補を表に洗い出す                | ARC          | done | 対応結果の「切り出しの基準」「候補の一覧」                                       |
| 2   | skill の配り方と 4 つの環境での呼び出しを調べる         | ARC          | done | 対応結果の「skill の配り方と 4 つの環境での呼び出し」                            |
| 3   | 実装の todo の分け方と、onboarding で聞く項目の案を書く | ARC          | done | 対応結果の「実装の todo の分け方」「onboarding で聞く項目と順番」                |
| 4   | 結果から実装の todo を起票し、indie に見せる            | orchestrator | open | 起票は登録簿の記帳で executor の範囲の外。オーケストレーターが対応結果を見て行う |

## 5. 対応結果

オーケストレーターの本文の正本（`.agents/specdojo-orchestrator.agent.md`、266 行）と 4 つの環境のラッパー（Claude Code・Copilot・Codex のラッパーと agy 用の `templates/antigravity/orchestrator.md`。本文はどれも正本とバイト一致）、[[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]、既存の skill `specdojo-exec-in-session` とその配布の実装（`src/shared/provider-scaffold.ts`・`tools/validate-orchestrator-sync.mjs`）を読み、skill に切り出す候補をまとめた。調査だけで、本文・skill・templates・運用メモは変えていない。行数は 2026-11-29 の本文の行番号から数えた見込みである。

### 5.1. 切り出しの基準

次のうち 2 つ以上に当たる記述を skill に切り出す。

- 特定の場面（導入の直後、run が止まったとき、close の前、リリースなど）でだけ使い、毎回のセッションでは要らない。
- 手順が長い（おおむね 10 行以上）か、表や分岐が多い。
- 利用者に順に聞いて決めていく対話の手順である。
- 版や CLI の機能に合わせて書き換えが多い（止まり方と再開の仕方など）。

次は本文に残す。

- どの場面でも守る方針と禁止事項（承認の聞き方、commit とブランチの方針、push の範囲、秘密を読まない、事実を捏造しない、`--by` の扱い）。
- 毎回のセッションで使う短い手順（10 行に満たないもの）と、どの場面でも引くコマンド地図・プロジェクトの解決順序。
- skill を呼ぶ一文。きっかけの場面と skill の名前・パスを書く（既存の `specdojo-exec-in-session` の一文と同じ形）。
- 切り出した手順のうち、守らないと事故になる要点（例: 親の検証が通っただけで close しない）は 1 行で本文にも残す。

### 5.2. 候補の一覧

| 候補                     | 名前の案                    | 使う場面（きっかけ）                                                                         | 今の記述の場所                                                                                                                  | 本文に残す呼び出しの一文                                                                                                         | 配布                                     | 使う specdojo のコマンド                                                                                                             | 本文の行数の見込み     |
| ------------------------ | --------------------------- | -------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------------- |
| onboarding               | `specdojo-onboarding`       | `config init` の直後、「何から始めればよいか」と聞かれたとき、起票の内容に設定が足りないとき | 本文「導入直後の進め方」（14 行）。`repos` などを聞く手順は今は無い（新規）                                                     | 導入の直後や設定が足りないと分かったときは、skill `specdojo-onboarding`（`.agents/skills/specdojo-onboarding/SKILL.md`）に従う。 | 全利用者                                 | `config init`・`config show`・`register scaffold`・`register add`・`register build`・`catalog scaffold`・`where`                     | 14 行 → 2 行（-12）    |
| リリースの手順           | `prj-0001-release`          | リリースの todo を起票・実行するとき                                                         | 運用メモ「リリースの手順」（WSL の導入確認・文書サイトの 2 つの版を含め約 37 行）。本文には無い                                 | 本文には書かない。運用メモの「リリースの手順」を skill の呼び出しの一文に置き換える                                              | prj-0001 だけ（`templates/` に入れない） | `register add`・`register close`・`git`（lock 付き）・`guarded-push --dry-run`                                                       | 本文 0（運用メモ -35） |
| セッションの始めと終わり | （切り出さない）            | セッションの始めと終わり                                                                     | 本文「セッションの始めと終わり」（7 行）                                                                                        | -                                                                                                                                | -                                        | `orchestrator handoff`・`register close`・`register update --section`                                                                | 0                      |
| close の前の確かめ方     | `specdojo-close-check`      | review の項目を close する前                                                                 | 本文「close の前の確かめ方」（11 行）                                                                                           | 項目を close する前は skill `specdojo-close-check` に従う。親の検証が通っただけで close しない。                                 | 全利用者                                 | `register close`・`exec validate`・`exec run --register`（流し直し）                                                                 | 11 行 → 3 行（-8）     |
| 止まったときの対処       | `specdojo-exec-recover`     | run が `waiting`・失敗で止まったとき、claim が残ったとき                                     | 本文「止まったときの対処」（表と箇条書きで 17 行）、運用メモ「止まったときの再開の使い分け」（prj-0001 の事情は運用メモに残す） | run が止まったときは skill `specdojo-exec-recover` に従う。                                                                      | 全利用者                                 | `exec run --resume`・`--resume-from`・`--resume-note`・`--force-restart`・`exec resume --task`・`exec release`・`exec handoff apply` | 17 行 → 2 行（-15）    |
| 完了条件の書き方         | `specdojo-criteria-writing` | 個票の完了条件を書く・直すとき（起票の後）                                                   | 本文「完了条件の書き方」（11 行）と「登録簿の使い方」の完了条件の 1 段落                                                        | 個票の完了条件を書くときは skill `specdojo-criteria-writing` に従う。完了条件は検証できる形で書く。                              | 全利用者                                 | `register update --section`・`exec plan`                                                                                             | 12 行 → 3 行（-9）     |
| 実行の運び方（後回し）   | `specdojo-exec-queue`（案） | 複数の run・grade・build を順に流すとき                                                      | 本文「実行の運び方」（12 行）                                                                                                   | 複数の run を順に流すときは skill `specdojo-exec-queue` に従う。                                                                 | 全利用者                                 | `exec queue add`・`exec queue run`・`exec queue status`                                                                              | 12 行 → 5 行（-7）     |

- 切り出す 5 つ（後回しを除く）で、本文は約 266 行から約 222 行になる見込み（-44 行）。後回しの 1 つを足すと約 215 行。
- セッションの始めと終わりは、毎回のセッションで使い 7 行と短いため、本文に残す（基準の「本文に残す」の 2 つ目）。
- 登録簿の type ごとの扱い（`epic`・`depends_on`・`note`・別の project、約 9 行）と kata の扱い（14 行）も場面が限られるが、1 つずつは短く、本文の「登録簿の使い方」と一体で読む方が誤りが少ないため、今回は残す。本文が再び 300 行に近づいたら見直す。

### 5.3. skill の配り方と 4 つの環境での呼び出し

今の配り方は次のとおり。

- 正本は `.agents/skills/<name>/SKILL.md`。Claude Code の入口は `.claude/skills/<name>/SKILL.md` で、本文を持たず正本を Read で読ませるだけのラッパーである。
- 配布原本は `templates/agent-skills/<name>/` と `templates/claude/skills/<name>/`。`npm run orchestrator:sync` が正本から写し、`npm run lint:orchestrator-sync` が写し漏れを検出する。写す対象は `tools/validate-orchestrator-sync.mjs` の `SKILL_COPIES` に 1 つずつ書いてあり、skill を足すたびにこの一覧を足す必要がある。
- `init`・`config scaffold --provider <name>` は、`SKILL_PROVIDERS`（`claude`・`codex`・`copilot`・`opencode`）のどれかを選ぶと `templates/agent-skills/**` を `.agents/skills/**` へ写す。`claude` では加えて `templates/claude/skills/**` を `.claude/skills/**` へ写す（`src/shared/provider-scaffold.ts`）。更新の差分の検出は `src/update/scaffold-drift.ts` が `.agents/skills/` を扱う。
- `.agents/skills/` と `.claude/` は保護された設定で、executor は書けない。

環境ごとの呼び出しは次のとおり。

| 環境        | skill の読み込み                                                                          | 呼び出せるか                                                                                                                                     | 呼び出せない場合の扱い                                                   |
| ----------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------ |
| Claude Code | `.claude/skills/` だけを読む。ラッパーが正本を Read させる                                | 呼び出せる（`claude --agent specdojo-orchestrator` の会話から）                                                                                  | -                                                                        |
| Codex       | `.agents/skills/` をそのまま読む（`provider-scaffold.ts` の説明）                         | 呼び出せる                                                                                                                                       | -                                                                        |
| Copilot     | `.agents/skills/` をそのまま読む（同上）                                                  | 呼び出せる                                                                                                                                       | -                                                                        |
| Antigravity | 公式の文書では、ワークスペースの `.agents/skills/` を読む（旧の `.agent/skills/` も読む） | `.agents/skills/` があれば呼び出せる。ただし agy は `init` の provider でないため、他の provider を選ばなかったリポジトリには skill が配られない | 本文の一文に置き場のパスを書き、無ければ利用者に伝えて本文の要点で進める |

- どの環境でも確実に動くよう、本文の呼び出しの一文には skill の名前と正本のパスの両方を書く。native の仕組みで出てこなくても、そのパスを Read すれば同じ手順を読める。パスに無いときは、skill が無いことを利用者に伝え、`npx specdojo config scaffold --provider <name>` での導入を案内する。
- 本文の冒頭の「同じ名前の Skill（`SKILL.md`）や agent の定義のファイルを別に探して読まない」は、オーケストレーター自身の定義を重ねて読まないための文である。skill を増やすときに「本文が名前を挙げた skill は読む」と読める書き方へ直す。
- Antigravity の調べは公式の文書の検索結果の要約によるもので、agy の実物では確かめていない（下の申し送り）。

### 5.4. 実装の todo の分け方

本文（正本と 4 つのラッパー）と `SKILL_COPIES` はどの todo も触るため、並べずに次の順で 1 件ずつ流す。どれも保護された設定を変えるため、skill `specdojo-exec-in-session` の手順で、利用者の承認のもと feature ブランチで行う。

1. 土台: skill を足す仕組みを整える。対象は `tools/validate-orchestrator-sync.mjs`（`SKILL_COPIES` をディレクトリの走査に変えるか、一覧を足す）、本文の冒頭の文、[[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] の「設定ファイルの構成」（skill の一覧と agy での扱い）、`tests/` の同期の検査。
2. onboarding: `specdojo-onboarding` を新しく作り、本文の「導入直後の進め方」を呼び出しの一文に置き換える。対象は `.agents/skills/specdojo-onboarding/`・`.claude/skills/specdojo-onboarding/`・写し・本文。空のリポジトリで `npm pack` を入れて `init` で配られることを確かめる。
3. exec の場面: `specdojo-exec-recover` と `specdojo-close-check` を作り、本文の「止まったときの対処」「close の前の確かめ方」を置き換える。運用メモの「止まったときの再開の使い分け」の参照先も直す。
4. 完了条件: `specdojo-criteria-writing` を作り、本文の「完了条件の書き方」と「登録簿の使い方」の該当の段落を置き換える。運用メモの「登録簿項目の完了条件の書き方」の参照先も直す。
5. リリース: `prj-0001-release` を `.agents/skills/` に作り（`templates/` には写さない、`SKILL_COPIES` にも入れない）、運用メモの「リリースの手順」を呼び出しの一文と prj-0001 の事情だけにする。1 の後なら 2〜4 と並べてよい（本文を触らない）。

後回しの `specdojo-exec-queue` は、1〜4 の後に本文の行数を見て起票するかを決める。

### 5.5. onboarding で聞く項目と順番

聞く前に、次を読み取って状況を把握する（質問しない）。`npx specdojo config show` の内容（`current_project`・`projects`・`repos`・`catalog_path`・`external_projects`・`register_sync`）、登録簿の一覧の起票の数と開いている `todo` の内容、`.specdojo/specdojo.local.config.json` の有無。足りない設定だけを、次の順に 1 問ずつ聞く。答えが決まった項目はとばす。

1. 対象の project: `config init` で決めた project の ID と名前で合っているか。複数あるときは `current_project` をどれにするか。
2. プロダクトのリポジトリ: 登録簿の `todo` にコードの変更が含まれるのに `repos` が無い場合に聞く。名前（`project` は予約名）・パス・統合先のブランチ（`integration_branch`）・PR を必須にするか（`integration_strategy` を `branch-only` にするか）・worktree での準備（`setup.install`・`setup.build`）。
3. 人ごとのパスの違い: 2 のパスが人によって違うなら、`specdojo.local.config.json` で差し替える。
4. 成果物カタログ: 扱う成果物が定まった場合に限り、`catalog_path` を足して `catalog scaffold` へ進むか。定まっていなければ聞かずに後回しを伝える。
5. 別の project: 別の project の登録簿へ起票するか（`external_projects`）、チームで登録簿を同期するか（`register_sync`）。
6. agent への委任: `exec run` で agent に任せるか。provider と agent の名簿・`exec-defaults.yaml` は init の再実行か `config scaffold` で整えることを案内する。

最後に、変える設定の差分を示して承認を得てから `.specdojo/specdojo.config.json` に書き、`config show` と `exec validate` で確かめ、feature ブランチへ commit する。設定キーの意味は [[specdojo:specdojo-config-reference|設定リファレンス]] を正とし、skill に再掲しない。

### 5.6. 決めた点と申し送り

- セッションの始めと終わりは切り出さない。毎回のセッションで使い、7 行と短いため。
- リリースは prj-0001 専用の skill にし、配らない。npm の公開・2FA・文書サイトの 2 つの版など、パッケージ `specdojo` 自身の事情だけでできているため。利用者向けの一般のリリース手順は、要望が出てから別に起票する。
- close の前の確かめ方は、毎回の close で使うが close の場面に限られ、チェックリストの形なので切り出す。事故に直結する 1 行は本文に残す。
- 名前は配る skill を `specdojo-`、prj-0001 専用を `prj-0001-` で始める。配る skill と利用者の skill の名前の衝突を避けるため。
- Antigravity が `.agents/skills/` を読むことは公式の文書の検索結果で確かめただけで、agy の実物では確かめていない。土台の todo で agy から呼べるかを確かめる。
- 作業内容の 4（実装の todo の起票と indie への提示）は登録簿の記帳で executor の範囲の外のため、`open` のまま残す。オーケストレーターが本対応結果の「実装の todo の分け方」の順で起票する。

### 5.7. CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]: 本文の正本とラッパー、skill の写しの同期の決まり
- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]: リリースの手順などを読んだ元
- [[specdojo:specdojo-config-reference|設定リファレンス]]: onboarding で整える `repos` などの設定キー
- `sysd-orchestrator-agent-settings`: オーケストレーターの agent 設定の設計
