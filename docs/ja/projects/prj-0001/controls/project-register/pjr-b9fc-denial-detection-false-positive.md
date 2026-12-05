---
specdojo:
  id: prj-0001:pjr-b9fc-denial-detection-false-positive
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T11:52:20Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T13:37:30Z"
  conclusion: 権限の拒否の検出で、構造化された出力は拒否の項目だけを数え、平文では grep の結果行・コードの書式の中・行番号付きのファイルの中身・引用・diff を除くようにした。Claude Code のパターンのツール名を厳しくした
  derived_from:
    - PJR-WG00
---

# PJR-B9FC executor の出力に引用した文書の行を、ツールの権限の拒否と誤って判定して run を止める

## 1. 課題内容

runner は executor の出力の各行を権限の拒否の文言のパターンと照らすため、executor が grep の結果などで文書の行（拒否の文言の説明を含む行）を出力に貼ると、拒否が起きていなくても run を waiting にする。PJR-WG00 の 1 回目がこれで止まった。provider の実際の拒否だけを数えるよう直す

## 2. 入力

- 利用者の判断（2026-12-05）: WG00 で起きた権限の拒否の誤検知を直す issue を起票する。担当は DEV、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: WG00 の 1 回目は「1 tool permission denial(s) in executor output (first: docs/ja/specdojo/guides/exec-config-guide.md:704:- edit の executor が `complete` と報告しても、…)」で waiting になった。executor が grep の結果として貼ったガイドの行で、実際の拒否ではない
- 検出の実装: src/exec/executor-outcome-checks.ts の toolPermissionDenials が、報告の封筒（`specdojo_executor_evidence`）を除いた出力を行ごとに `PERMISSION_DENIAL_PATTERNS`（opencode の deny、Claude Code の「Permission to use … has been denied」「requested permission … but you haven't granted it」）と照らす。行がどこから来たか（provider の実際のツール結果か、ファイルの中身や grep の結果か）を区別しない
- 似た誤検知の前例: rate limit の検出が成果物の本文の「rate limit」などで誤検知した（オーケストレーターのメモ）。今回は権限の拒否で同じ種類の問題が起きた

## 3. 影響範囲

| 観点         | 影響                                                                                                                  |
| ------------ | --------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `src/exec/executor-outcome-checks.ts` の `toolPermissionDenials`（edit executor 完了後の権限拒否検出）                |
| スケジュール | 影響なし                                                                                                              |
| コスト       | 影響なし                                                                                                              |
| 品質         | grep 結果や文書・コード引用による権限拒否の誤検知で run が不要に `waiting` になる不具合を防ぎ、実拒否の検出を維持する |
| 関係者       | `specdojo exec run` を実行する利用者・オーケストレーター                                                              |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                  |
| -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 権限の拒否の検出が、executor の出力のどの行でもパターンに合えば拒否と数え、ファイルの中身や grep の結果を引用した行と、provider の実際の拒否を区別しない                                                              |
| 対応策   | provider の実際のツール結果に出た拒否だけを数える。構造化された出力（JSON の stream など）がある provider はそこから判定し、無い provider は引用の行（`path:line:` で始まる grep の結果、コードの書式の中など）を除く |
| 依存事項 | なし                                                                                                                                                                                                                  |
| 完了条件 | 下の一覧                                                                                                                                                                                                              |

完了条件:

- provider ごと（claude・codex・opencode・copilot・antigravity）に、executor の出力のどこに実際の権限の拒否が出るかを調べて表にし、個票の対応結果に書く。`exec-defaults.yaml` の command_template が出力の形（`--output-format` など）をどう決めているかも書く。
- `toolPermissionDenials` を、実際の拒否だけを数えるよう直す。構造化された出力から判定できる provider はそれを使い、できない provider では引用の行（`<path>:<行番号>:` で始まる grep の結果、Markdown のコードの書式の中、ファイルの中身として貼った部分など）を除く。実際の拒否を見逃さないことを優先し、除く条件は狭くする。
- 単体テストで次を確かめる。PJR-WG00 の 1 回目と同じ形（grep の結果として貼ったガイドの行）は数えない。PJR-08EK などで観測した実際の opencode・Claude Code の拒否の行は今までどおり数える。
- rate limit の検出にも同じ種類の誤検知の経路が残っていないかを確かめ、残っていれば同じ考え方で直すか、別の項目にする案を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 5.1. provider ごとの権限拒否の出力先と `command_template` の出力形式

`.specdojo/exec-defaults.yaml` および配布原本 `templates/init-exec-defaults.yaml` では、現時点で 5 つすべての provider が `--output-format`・`--json`・`--format` を指定せず既定のテキスト出力を使っている（各 CLI 自体は構造化 JSON / JSONL 出力オプションを備えている）。

| provider    | `exec-defaults.yaml` の `command_template` と出力形式の指定                                                                                      | 現行（テキスト出力）で実際の権限拒否が出る場所                                                                                                                                                                      | 構造化出力オプションを指定した場合の出力先                                                                                                |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| claude      | `claude -p --verbose --agent {agent} --model {model} --settings .specdojo/claude/settings.{mode}.json`（`--output-format` 未指定 → 既定 `text`） | `stdout` の応答・詳細出力に `Permission to use <Tool> ... has been denied` / `requested permissions to ... but you haven't granted it` が出る                                                                       | `--output-format json` / `stream-json`: `result` の `permission_denials` 配列、および `type: "user"` の `tool_result`（`is_error: true`） |
| codex       | `codex exec --ephemeral --sandbox workspace-write -c approval_policy="never" ...`（`--json` 未指定 → 既定テキスト）                              | `stderr` にセッション情報・`user` プロンプト全文・シェル実行ログが流れ、sandbox / rule の拒否は `stderr` のツール結果や応答に出る。`grep` 出力もそのまま `stderr` に混ざる（PJR-WG00 の原因）                       | `--json`（JSONL）: `type: "item.completed"` のエラー項目（`item.type: "error"` / `status: "failed"`）や `type: "error"`                   |
| opencode    | `opencode run --agent {agent} --model {model}`（`--format` 未指定 → 既定 `default` の整形テキスト）                                              | `stdout` / `stderr` のツールエラー行に `Error: The user has specified a rule which prevents you from using this specific tool call.` や `{"permission":"...","action":"deny",...}` が出る（PJR-08EK で観測）        | `--format json`（JSONL）: `type: "tool_use"` の `part.state.status === "error"`（`part.state.error`）や `type: "error"`                   |
| copilot     | `copilot -p "$(cat)" --no-color --no-ask-user --model auto ... --allow-tool ... --deny-tool ...`（`--output-format` 未指定 → 既定 `text`）       | `--no-ask-user` と `--allow-tool` / `--deny-tool` による拒否がツール結果としてモデルへ返り、テキスト出力（`stdout` / `stderr`）に現れる                                                                             | `--output-format json`（JSONL）: ツール失敗や `type: "error"` イベント                                                                    |
| antigravity | `specdojo agent launch --provider antigravity --role {mode} -- --sandbox --model {model} -p "$(cat)"`（`--output-format` 未指定 → 既定 `text`）  | headless で確認不能な権限が自動拒否されて無出力終了すると、`stderr` に `jetski: no output produced — a tool required the "..." permission ... auto-denied` が出る（PJR-B0TV で `emptyExecutorRunFailure` でも検出） | `--output-format json` / `stream-json`（`agent launch` が透過対応）: `tool_result`（`is_error: true`）や `type: "error"`                  |

### 5.2. 解決内容

`src/exec/executor-outcome-checks.ts` の `toolPermissionDenials` を次のように修正した。実際の拒否を見逃さないことを優先し、除外条件は狭い範囲に限定している。

1. 構造化出力（JSON / JSONL）の判定:
   - 行（または出力全体）が `type` 文字列または `permission_denials` 配列を持つ JSON オブジェクトのとき、provider の構造化イベントとして扱う。
   - 検出対象を `permission_denials` 配列、`type: "user"` の `tool_result`（`is_error: true` のみ）、`type: "tool_use"`（`part.state.status === "error"` の `part.state.error` のみ）、`type: "item.completed"` のエラー項目、`type: "error"` に限定した。`assistant` の通常本文や `is_error: false` / `status: "completed"` のツール出力（grep 結果など）は走査しない。
   - opencode の平文出力に現れる素の JSON（`{"permission":"external_directory","action":"deny","pattern":"*"}`）は `type` も `permission_denials` も持たないため、従来どおり平文判定へ流して検出する。
2. 平文出力での狭い引用除外:
   - `<path>:<行番号>:`（`<path>:<行番号>:<列番号>:`・`<path>:<行番号>-` を含む）で始まる grep / rg / git grep の結果行を除外する。
   - 開始と終了が対になっている Markdown のフェンスコードブロック（` ``` ` / `~~~`）の中を除外する。閉じられていないフェンスは後続の実拒否を見逃さないよう除外しない。
   - Markdown のインラインコード（`` `...` ``）の内部だけで一致した語句を除外する。バッククォート外の文言を含む実拒否（例: ``Permission to use Bash with command `git push` has been denied.``）はそのまま検出する。
   - 行番号付きのファイル内容（`704→`、`704 |`、`704\t`、`704:`。ただし `12:34:56` のような時刻接頭辞は除外しない）、Markdown 引用行（`> ...`）、unified diff の hunk 内（`@@ -... +... @@` に続く `+`/`-`/` ` 行）、および Codex が `stderr` へエコーする `OpenAI Codex v...` 配下の `user` プロンプト節を除外する。
3. パターンの厳密化:
   - Claude Code 向けパターンのツール名部分を `\S+` から `[A-Za-z_][A-Za-z0-9_.:-]*` に絞り、文書中の省略記法（`Permission to use ... has been denied`）をツール名として誤認しないようにした。

### 5.3. 確認結果

- 単体テスト（`tests/src/exec/executor-outcome-checks.test.ts`）を追加し、次の 21 件すべてが通ることを確認した（`npx vitest run --config vitest.unit.config.ts tests/src/exec/executor-outcome-checks.test.ts`）。
  - PJR-WG00 の 1 回目と同じ形（`docs/ja/specdojo/guides/exec-config-guide.md:704:...` の grep 結果行、列番号・コンテキスト行を含む）は数えない。
  - フェンスコードブロック、インラインコード、行番号付きファイル内容、引用行、diff hunk、Codex がエコーした `user` プロンプト内の拒否文言は数えない。
  - PJR-08EK などで観測した opencode の拒否行（エラー行および素の JSON 行）、Claude Code の拒否行（時刻付き・コマンドのバッククォート付きを含む）、閉じられていないフェンスの後ろにある実拒否は従来どおり数える。
  - Claude Code・opencode・Codex の JSONL 構造化イベントで、エラー項目・`permission_denials` だけを数え、通常メッセージや成功した grep ツール結果は数えない。
- 変更 TS ファイルの `npx eslint` と `npx tsc -p tsconfig.build.json --noEmit`、変更ファイルの Prettier・markdownlint・`npm run validate:history-links` を通した。`npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` などの親検証は runner に委ねて確認する。

### 5.4. rate limit 検出の確認結果と別項目案

- 調査結果:
  - `src/exec/run/shared.ts` の `isRateLimitError` / `isConnectionError`（内部の `isConfiguredAgentError`）は、`stderr_requires_nonzero_exit` が既定 `true` のため、終了コード 0 の成功実行で本文・grep 結果に `"rate limit"` 等が含まれていても誤検知しない（`BUILT_IN_SESSION_LIMIT_PATTERN` も `exitCode !== 0` を条件にしている）。
  - `src/exec/watch-scan-classify.ts` の `usage_limit` 規則も `messageOnly: true` となっており、生ログ本文の誤検知は防がれている。
  - 一方、**終了コードが非ゼロ（`exitCode !== 0`）で失敗した実行**では、`executeAgent`（`src/exec/run/agent.ts`）が `stdout + "\n" + stderr` の全文を `isRateLimitError` へ渡し、`isConfiguredAgentError` が `output.toLowerCase().includes(pattern)` で部分一致させる経路が残っている。たとえば `codex exec` や `opencode` が別原因（通常エラーや保護ブロック）で exit 1 になった際、エコーされたプロンプト・grep 結果・行番号に `"429"`・`"rate limit"`・`"timeout"`・`"ECONNREFUSED"` 等が含まれると、通常の失敗を `rate_limit` または `connection_error` と誤分類して不要なリトライ・クールダウン・フォールバックに入る可能性がある。`src/exec/limit.ts` の `limitKind` も `output` 全文への部分一致を使う。
- 対応方針（別項目として起票する案）:
  - `toolPermissionDenials` は終了コード 0 の正常完了を止めるのに対し、`isRateLimitError` / `isConnectionError` の残存経路は非ゼロ終了時の分類精度の問題であり、失敗時ログの末尾走査や `stderr` 優先・単語境界の扱いなど別個の検証（全 provider の失敗ログに対する回帰確認）が要るため、本項目では変更せず別項目として起票する案を申し送る。
  - 起票案: タイトル「非ゼロ終了時の rate limit / 接続エラー検出が、出力に引用した文言や行番号（`429`・`timeout` 等）で通常失敗を誤分類する」（type: `issue`、owner: `DEV`、対象: `src/exec/run/shared.ts` の `isConfiguredAgentError` と `src/exec/limit.ts` の `limitKind`）。

### 5.5. 再発防止策

- `toolPermissionDenials` に構造化イベント解析と狭い引用除外を組み込み、PJR-WG00 型の grep 出力やコード引用と、PJR-08EK 型の実拒否の両方を単体テストで固定した。

### 5.6. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `exec run` のツール権限拒否の検出（`toolPermissionDenials`）が、executor の出力に引用された grep 結果やコード・文書内の説明行を誤検知して run を `waiting` にしていた問題を修正。JSON / JSONL の構造化出力ではエラー項目・`permission_denials` のみを判定し、平文出力では grep 結果行・コードブロック・インラインコード・行番号付き引用・diff hunk・Codex のエコーされたプロンプトを除いて実際の拒否だけを検出するようにした（PJR-B9FC）

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide]]
- [[ifx-cmd-ai-provider-cli]]
- [[prj-0001:pjr-qqrh-runner-false-success]]
- [[prj-0001:pjr-08ek-opencode-extra-roots]]
- [[prj-0001:pjr-b0tv-empty-executor-run-success]]
- [[prj-0001:pjr-wg00-migrate-run-records-script]]
