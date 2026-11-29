---
specdojo:
  id: prj-0001:pm-orchestrator-playbook
  type: project
  status: ready
  rulebook: none
---

# prj-0001 のオーケストレーター運用メモ

## 1. 目的と適用範囲

本書は、prj-0001（SpecDojo 本体の開発）を扱う対話型オーケストレーター（`specdojo-orchestrator`）が、この環境で作業を進めるときの運用メモである。配布するオーケストレーターの本文（`.agents/specdojo-orchestrator.agent.md`）に入れない、この環境ならではの事情と、実際の運用で分かった手順・落とし穴をまとめる。

- 一般的な進め方（承認の聞き方、close の前の確かめ方など）は配布する本文に従う。本書はその上で、prj-0001 に固有の事柄だけを書く。
- 書いてある内容は 0.4.1 から 0.10.0 までの運用で実際に起きたことに基づき、2026-11-25 に今の運用へ合わせた（PJR-69ZX）。状況が変わったら書き直す。
- どの利用者のオーケストレーターにも効く知見は配布する本文へ移し、本書には残さない。

### 1.1. 本体の checkout での CLI 起動

本体の checkout / worktree では、対象のルートで `npm run build` の後、`npm start -- <コマンドと引数>` を使う（既存 script は `node dist/specdojo.js`）。`src/` の変更・merge・ブランチ切り替え後は再度 build する。導入から起動先の確認までの手順は `CONTRIBUTING.md` の「本体の checkout で CLI を起動する」に従う。

配布する本文の「提示するコマンドは `npx specdojo` で統一する」は、SpecDojo を依存として導入した利用リポジトリ向けである。本体では `npx specdojo` が別 checkout や npx の複製を起動し得るため、提示・実行とも `npm start --` を使う。運用メモを引く最初のコマンドも `npm start -- where playbook --project prj-0001` とする（PJR-37Z0）。

## 2. 登録簿項目の完了条件の書き方（CHANGELOG を個票の申し送りでまとめる）

prj-0001 の CHANGELOG の決まりは、PJR-EPQ3 の決定どおり、配布する本文の「完了条件の書き方」にある推奨の方式（項目では `CHANGELOG.md` を変えず、個票の対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書き、リリースで集める）とする。見出しの形の文字列を完了条件に書かないことも本文に従う。prj-0001 では次を加える。

- 影響がなければ小節に『なし』と書かせる。利用者に影響する変更がある項目は必ずこの節に書いておく。空欄や「_TODO_」のまま `close` しない。
- 個票を道具で直すときは、行頭の見出し（行頭が `###` で始まる行）に合わせる。2026-11-22 の PJR-86BN・PJR-MS7X では、完了条件の中の文字列を見出しと取り違えて記録を差し込んだ。
- 旧方（未公開の版の節へ直接書く）で書かれた行がまだ残っている間は、その行をそのまま残してリリース時に集める。新方に切り替えた項目と旧方の行を混ぜて集めてもよい。

### 2.1. grade の指摘への手直しの範囲と止め方

prj-0001 の手直しでは、起票時に次を完了条件へ書く（[[prj-0001:pjr-0t83-grade-rework-bloats-documents|PJR-0T83]]）。

- **直す範囲**: 対象文書、満たすカタログの `done_criteria`、対応する finding の ID と観点を指定する。その範囲の major と明らかな誤りを直し、その他の minor は言い換え・統合を優先する。完了条件の外の指摘は重大度にかかわらず個票の対応結果へ記録し、本文を足さない。記録には指摘 ID・観点、範囲外とする理由、次に誰が扱いを決めるかを書く。完了条件の判定を覆す誤りが判明した場合は、orchestrator が利用者と範囲を見直してから再実行する。
- **大きさ**: 文書ごとに修正前の値、数値の上限、測り方を書く。バイト数なら `wc -c` のファイル全体、文字数なら本文などの計測範囲と空白・表の区切り行の扱いを固定し、修正後も同じ方法で測る。上限は修正前と sample を参考に、必要な追加・削減量を見込んで決める。上限を超えたら追記を止め、重複を削る・まとめる・正本への参照にする。判断に要る背景・制約・例外・完了条件を削らないと収まらない場合は、理由と必要な量を記録し、利用者が上限を見直すまで再実行しない。
- **読みやすさ**: 結論、理由、例外をどこで読めるかを確認し、同じ判断の言い直しや、表と本文の二重の説明を除く。列・区分・章を増やす前に、既存の記述の置き換えを試す。読みやすさを直す項目では、利用者がその文書で行う判断を一つ指定し、修正後の文書から判断と根拠を読み取れるか確かめてもらう。大きさと grade だけで確認済みにしない。
- **止める条件**: 指定した完了条件、静的検査、大きさ、必要な利用者確認がそろったら、その手直しを終える。範囲外の major だけを理由に再実行しない。「統合後の確認と自分で確かめること」で定めた型の合否（rulebook・sample 両方の `pass`）を求める項目では、その条件も満たす必要がある。範囲外の指摘で満たせないときは記録して利用者の判断へ戻し、条件を満たしたことにしない。

grade の大きさの指標と冗長さの判定は [[specdojo:review-guide|レビューガイド]] の「成果物 grade と review result の責務境界」と [[specdojo:pm-review-viewpoints|共通レビュー観点一覧]] の `vp-arc-conciseness` に従う。手直しの前後の値は個票に残す。旧 grade に指標がなくても、この計測を省略しない。共通の運用の記述を外す境界と参照の形は [[prj-0001:pjr-8s4t-sld-kata-slim-pilot|PJR-8S4T]] の「他の型へ広げるときの一覧」を使う。

## 3. 実行の列の組み方

登録簿の項目は `exec run --register` で流す。夜間や複数件をまとめて流すときは、次の形で「列」を組む。

```bash
npm start -- exec run --project prj-0001 --register <PJR-ID> --worktree \
  --join --if-busy wait --on-rate-limit fallback
```

- executor と reporter は、指定しなければ `.specdojo/exec-defaults.yaml` の `routing` で個票の `difficulty` から決まる（第 4 節）。routing と違う agent を使うときだけ `--executor-by`・`--fallback-executor-by` を足す。reporter は routing の既定（gemma26、代わりは sonnet-reporter）のままでよい。形式のやり直しが尽きると、代わりの reporter で 1 回やり直す（PJR-Q723）。

- 列は 2 本までにする（codex の列と Claude の列など）。`.specdojo/exec-defaults.yaml` の設定（`providers.codex.max_concurrency: 2`、`providers.claude.max_concurrency: 3`）で並べられる本数は決まるが、親の検証（lint-ts・lint-fm・lint-md・typecheck・test-unit・test-integration・validate-schema）は `pipeline.parent_validation_concurrency: 1` により run をまたいで 1 件ずつ流れるため、列を増やしても速くならず、待ちと負荷が増える。エージェントの選定順は `priority` で制御する。
- 文書サイトのビルド（`npm run docs:build`）はメモリを多く使うため、並べた run と重ねず、直列に流す。複数の run や grade、build を順に流す仕組みの整備（回避策: [[prj-0001:pjr-v0fq-exec-sequential-batch|PJR-V0FQ]]）までは、`exec queue` や単独の実行で分離する。
  - 型の schedule では、gate（例: `G-KATA-WAVE-3-first-pass`）の前と release の前に、`exec queue` の 1 段として `npm run docs:build` を 1 回流す。並べた run と重ねない。sample の executor にはタスクごとに流させない。
  - 失敗したら、出力の対象ファイルから原因のタスクを特定し、同じ型の todo か新しい項目で直す。
- grade は一度に 1 本しか流せない。別の grade が流れていると busy で即座に断られるため、終了を待ってから流す（回避策: [[prj-0001:pjr-36pw-grade-run-if-busy-wait|PJR-36PW]]）。型の一覧をまとめて grade したい場合は、`grade run --target kata --kata <name>` を繰り返して 1 回で流せる（[[prj-0001:pjr-sw7t-grade-kata-batch|PJR-SW7T]]）。rate limit の後も続けるのは `--kata` のときだけで、代わりの agent への切り替えはない（PJR-XA6Y）。
- 0:00 の夜間の routine は、別の run が lock を持っていると skip され、流し直されない。夜に手で長い run を流すときは、routine とぶつからないかを先に確かめる（回避策: [[prj-0001:pjr-kvwh-routine-busy-skip-not-retried|PJR-KVWH]]）。
- 新方（PJR-EPQ3）では項目ごとに `CHANGELOG.md` を変えない。実装の範囲が重なる項目は runner が先行項目の統合まで待たせる。個票の入力・完了条件に対象の相対パスを書き、推定できない項目も直列化したい列には `--unknown-scope serialize` を付ける。推定と再開の規則は [[specdojo:exec-operation-guide|exec運用ガイド]] の「変更範囲が重なる項目の順番待ち」に従う。
- 旧方の行（未公開の版の節へ直接書いた `CHANGELOG.md`）が残っている間は、その項目は新方と混ぜて並べる場合、まだ `CHANGELOG.md` を書くため衝突の可能性が残る。リリースまでに旧方の行を集めて `## [Unreleased]` へまとめた後（第 9 節）に列を組むのが安全である。
- 統合の commit のときにも検査が走る。並行の検証と重なると、`tests/src/exec/pipeline-e2e.integration.test.ts` などの E2E が時間切れで落ちることがある。落ちた場合は、負荷が下がってから `--resume` で統合からやり直す。
- 列は本体の checkout のルートから `nohup setsid node dist/specdojo.js exec queue run <queue-id> --project prj-0001` で流す。`npx` で流すと、統合の後の dist の作り直しの間に npx の置き場が作り直され、次の段が `MODULE_NOT_FOUND` で始まらないことがある。
- `exec resume --task`（schedule のタスクの再開）は列の段にできない。列には `exec run` だけを並べ、再開は単独で流す。
- `exec queue status` の出力を `head` で途中で切ると EPIPE で落ちる。状態を読むときは `awk` などで最後まで読む。
- 列の終わりを待って次を流すときは、待機のスクリプトを書かず `exec queue` で予約する（[[specdojo:command-reference|コマンドリファレンス]] の「実行の予約（exec queue）」）。予約ファイル（`execution/queues/<queue-id>.json`）は記帳と同じく commit する。どうしても待機を書く場合も、相手のプロセスを `pgrep -f` のパターンで探さない（`落とし穴` を参照）。

## 4. agent の使い分けと癖

難しさごとの既定の振り分けは `.specdojo/exec-defaults.yaml` の `routing` にある（hard は opus で代わりは sonnet、medium は sonnet で代わりは opus、easy はローカルの qwen で代わりは sonnet、reporter は gemma26 で代わりは sonnet-reporter）。routing に加えて、次のように選ぶ。

- codex の sol（`sol-executor`）は hard、terra（`terra-executor`）は medium の作業に使える。routing には入れず、使うときは `--executor-by` で指定する（sol は 2026-11-21 に routing から外し、2026-11-24 から再び使えるようにした）。
- SpecDojo から agy（Antigravity）は起動しない（PJR-5V0T・PJR-N6FQ）。consumer plan の FAQ が対象外とするのは他社の agent や application の中に agy を包むこと（wrapping）のため、利用者が agy を直接起動し、対話のオーケストレーターとして使う手順は [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]] に従う（PJR-D5RS）。
- easy でも、ローカルの qwen は、検査やファイルの削除を伴わない文書の作業だけに使う。それ以外は sonnet で流す。

次の癖も踏まえる。

| agent                   | 癖・制約                                                                                                                                                                                                  | 対応                                                                                                                                                                                     |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| codex（sol-executor）   | 使用量の上限に当たると、解除の時刻（例: 「try again at 1:39 AM」）が出る                                                                                                                                  | 実行のログで時刻を確かめ、待つか代わりの opus へ切り替える（sol → opus）。review 段の上限時の代わりは opus-review。解除の後に `--resume --resume-from executor` で途中の変更を引き継げる |
| opencode（qwen・gemma） | executor が編集できるのは docs・src・tests の下だけ。`templates/` や `.devcontainer/` は触れない                                                                                                          | easy でもこれらの下を触る項目は sonnet で流す                                                                                                                                            |
| opencode（qwen・gemma） | パイプ（`\|`）や `&&`・`;` でつないだコマンドは、つないだ部分のどれかが許されていないと全体が拒まれる（PJR-SZCR、2026-11-22）。`git rm` は `docs/`・`src/`・`tests/` の下に限って許されている（PJR-YS9M） | 完了条件では、検証のコマンドを 1 つずつ流すように書く。出力を `head` などで絞る書き方をさせない                                                                                          |
| gemma                   | 実際には変えていないのに「適用済み」と報告することがある                                                                                                                                                  | result と差分を必ず照らす                                                                                                                                                                |
| ローカル LLM（Ollama）  | 母艦の Ollama が止まっていると reporter が「Cannot connect to API」で止まる                                                                                                                               | `--fallback-reporter-by claude-reporter` を付けておく（PJR-DKD8 で切り替わる）                                                                                                           |
| claude（sonnet・opus）  | セッションの上限に当たると、解除の時刻が出る                                                                                                                                                              | JSEY は claude-executor で流すため、上限の時刻を見て順番を決める                                                                                                                         |

## 5. 止まったときの再開の使い分け

| 止まり方                                           | 原因の例                                                   | 再開の仕方                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| -------------------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 親の検証で、executor の実装の誤りで落ちた          | import の抜け、依存の欄の読み違え、lint の違反             | `--resume --resume-from executor`。`--resume-from` は `--resume` と一緒に使う                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 親の検証や統合で、負荷や偶然で落ちた               | E2E の時間切れ、乱数の衝突                                 | 負荷で統合テストが時間切れになったら、手元で同じテストを流し直して偶然かを確かめ、`--resume`（自動見張り・自動復旧の回避策: [[prj-0001:pjr-52ee-exec-watch-auto-recover\|PJR-52EE]]）                                                                                                                                                                                                                                                                                                                                                                                                               |
| 再開のときに統合先と同期できない                   | `CHANGELOG.md` の `## [Unreleased]` を両方で足した（旧方） | 新方（PJR-EPQ3）では項目は `CHANGELOG.md` を変えないため、この衝突は起きない。旧方の行が残っている間は、worktree で記帳のファイルを統合先の内容にし、`CHANGELOG.md` は両方の行を残して手で取り込み、`exec(register <ID>): merge project/prj-0001/develop ...` で commit してから `--resume`                                                                                                                                                                                                                                                                                                         |
| executor の段が failed で再開できない              | 使えないモデルを指していた、途中で止めた                   | `--force-restart` で最初から流す                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| 起動の直後に dist が古いと止まる                   | 統合で `src/` が変わった                                   | 本体で `npm run build` してから流し直す                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 夜間の job の中で止まった子の run を日中に再開する | job の worktree の中で wait になった                       | 夜間の job の中で作られた子の run は、日中の `--resume` で plan が見つからないことがある（PJR-50CF が直るまでの回避策: [[prj-0001:pjr-50cf-exec-resume-no-sync\|PJR-50CF]]、[[prj-0001:pjr-97ke-night-child-run-resume\|PJR-97KE]]）。本体から `exec run --register <ID> --worktree --resume` で再開できる。再開の前に job の branch から wait の記録を取り込むため、同じ夜にその前に job へ統合された他の項目の成果も、job 全体の review より先に本体へ入る。job 全体の review を待つべき夜は、job を先に統合してから再開する。統合先の新しい commit が同期されない場合は手動で merge して解決する |
| 統合で `CONFLICT`                                  | 並行の項目が同じ行を変えた                                 | 対象ファイルの両方の行を残して worktree で手で解き、`--resume`（旧方では `CHANGELOG.md`、新方では該当の個票・実装ファイル。個別の `CHANGELOG.md` の衝突は新方で起きない）                                                                                                                                                                                                                                                                                                                                                                                                                           |

- 追加の指示（`--resume-note`）、executor が完了条件を壊したとき、reporter の result の書式で waiting になったときの再開は、配布する本文の「止まったときの対処」に従う（reporter の書式の検査は PJR-WB78、`--resume-note` は [[prj-0001:pjr-5f1y-exec-resume-instruction-option|PJR-5F1Y]]）。
- review の項目は `register reopen` できない（すでに有効な状態のため）。完了条件を補って流し直すときは、個票を直して commit し、そのまま `exec run` を流す。
- 実行中の項目を止めたいときは、見張りのスクリプトだけでなく runner のプロセスが残っていないかを確かめる。commit の途中で止めると後始末が増えるため、終わり際なら最後まで流す。

## 6. 統合後の確認と自分で確かめること

### 6.1. JSEY（runner の動作確認）

runner・register・exec のコードを変えた項目は、統合の後に PJR-JSEY を 1 回流して確かめてから close する。

統合後に本体で `npm run build` を実行し、新しいプロセスで次を流す。先に `--dry-run` を付けると、書き込みや agent 起動をせず手順を確認できる。

```bash
npm start -- exec smoke --project prj-0001 --register PJR-JSEY \
  --targets PJR-8NB8 --executor-by claude-executor --reporter-by gemma26-reporter
```

コマンドは対象一覧への重複しない ID 追記と commit、done の JSEY の reopen と commit、`exec run --register --worktree`、今回の start → review と実体 actor の照合を順に行う。対象は実行時点で review または done を要求する。複数項目は `--targets PJR-XXXX,PJR-YYYY` でまとめて確かめる。

成功後に JSEY と対象の項目の完了条件を確認し、既存の `register close --commit` で close する。失敗時は出力の `[smoke:<段>]` と run の記録を調べる。waiting / in-progress の JSEY は先に既存の再開手順で解決する。オプションと他 project の確認用個票の書式は [[specdojo:command-reference|コマンドリファレンス]] の「統合後の runner 動作確認」を参照する。

docs だけの項目や、runner の通らないコード（kata、docs-site など）の項目では JSEY は要らない。

### 6.2. executor の報告に頼らないこと

`requires_human` の検証と外部の事実の確かめ方は、配布する本文の「close の前の確かめ方」に従う（例: PJR-98P8 では sandbox で通せない `docs:build` を手元で流し、PJR-2ASZ ではモデルのタグ名を Ollama の公式の一覧で確かめた）。prj-0001 では次を加える。

- 利用者のリポジトリでの動きは、tarball（`npm pack`）を空のリポジトリに入れて確かめる。PJR-7H7N は統合まで通ったが、空のリポジトリでは最初の commit が markdownlint の既定の規則で止まることが分かり、完了条件を補って流し直した。

### 6.3. 型（kata）の整備と評価での注意点

- 型を整える schedule では、review の段とは別に、型そのもの（rulebook と sample の組）を grade して確かめる。review の段が代表の文書だけを grade し、型一式を評価しない場合があるため、orchestrator が手動で grade を流して品質を確認する（回避策: [[prj-0001:pjr-zzve-kata-review-grades-deliverable|PJR-ZZVE]]）。
- strategy generate の improve-kata や bootstrap-kata-set で型を整備する際、recipe や template の手直しの段が自動生成されない場合は手作業で段を補う（回避策: [[prj-0001:pjr-j0vs-strategy-kata-phases-missing|PJR-J0VS]]）。
- strategy の YAML を道具（スクリプトやパーサー）で書き直したときは、`task_suffix` などの文字列（例: `090`）が引用符落ちによって数値に変わっていないかを schema のテスト（`validate:schema:file` など）で確かめる（回避策: [[prj-0001:pjr-5qj5-schema-validate-yaml-version-mismatch|PJR-5QJ5]]）。
- 型の手直しの合否は、rulebook と sample の grade（`--target kata`）の verdict がどちらも `pass` であることで判定する（indie の判断、2026-11-22）。kata の機械的な検査は `_TODO_` だけを major にし、前回の指摘のうち機械的なものは引き継がない（PJR-7C9X）。sample の `_TODO_` は残さず、`_ASSUMPTION_` は `sample-authoring-standard` どおり残してよい。
- 手直しで合格した型の 090 は `exec reopen` してから流し直す。`exec reopen` は人の actor だけが使えるため、オーケストレーターはスクリプト（`tmp/orchestrator/` に置く）を用意して利用者に流してもらう。持ち主以外の claim の release（`--force`）も同じ（扱いは PJR-E189）。
- 個票の完了条件や作業内容などの章の本文を差し替えるときは、`register update --section <章の名前> --section-file <path>` を使う（[[prj-0001:pjr-7kxw-register-update-section-body|PJR-7KXW]]）。`--section-file` は見出しを含むファイルを受け付けないため、対応結果に小節（「CHANGELOG に書く事項」など）を書くときは個票を直接直して commit する。統合中の run がないこと（`.git/index.lock` がないこと）を確かめ、commit は対象のファイルだけに限る（`commit -- <path>`）。

### 6.4. guide・philosophy・standard・reference の評価

- guide・philosophy・standard・reference は、kata と同じく評価 → 改善の todo → 手直しの周期で回す。評価は `grade run --target deliverable --path <document.md>` で流す。自動探索では選ばれないため、`--path` を繰り返して対象を明示する。plan は文書の `type` に対応する `<type>-authoring-standard` を物差しとして参考資料に載せる（PJR-100S）。
- 評価者は `--by` と `--fallback-by` で明示する。省くと名簿の既定の評価者になり、使わないと決めた agent が選ばれることがある。
- 定期の見直しでは、`grade list --target deliverable --path ... --changed-only` と `--ungraded` で、本文が変わった文書と未評価の文書を選ぶ。書き方の標準を直したときは `--changed-only` で拾えないため、その種類の文書を `--path` で明示して流し直す。
- 指摘は文書ごとに改善の todo を起票し、完了条件に「`grade` の verdict が `pass`」と手直しの範囲（「grade の指摘への手直しの範囲と止め方」）を書く。標準そのものの問題が原因の指摘は、標準の手直しの todo に分ける。
- 手直しの合否は、手直し後の `grade run --target deliverable --path <document.md>` の verdict が `pass` であることで判定する。

## 7. 落とし穴

- 待機が自分自身を数える: `while pgrep -f "register PJR-XXXX"` のような待機は、待機のコマンドの文字列にも同じ語が含まれるため、自分自身に一致して終わらない。結果の行の有無か、プロセスの番号（`kill -0 <pid>`）で待つ。
- commit メッセージの本文は 1 行 100 文字以内（commitlint の `body-max-line-length`）。長い文は折り返す。
- orchestrator の commit・merge・add・checkout などは `npm start -- git --project prj-0001 -- <Git の引数>` で実行し、runner の統合と同じ `exec-lifecycle` ロックに並べる。例: `npm start -- git --project prj-0001 -- commit -m "docs: update playbook"`。`status`・`log`・`diff` はロックを待たない。ロックなしの commit を検知する pre-commit 警告の設定案は [[prj-0001:pjr-30sa-specdojo-git-serialized|PJR-30SA]] にある。
- YAML の成果物を変えた項目は、close の前に `specdojo build --only yaml-pages` で表示のページを作り直し、`npx markdownlint-cli2 docs/**/generated/<name>.md` を流す（PJR-TF6F が入るまでの回避策）。
- skill `specdojo-exec-in-session` の手順で自分の worktree を作ったら、commit の前に `npx tsx src/specdojo.ts build` で生成物（登録簿の一覧など）を作る。作らないと commit の hook の `index-build` が止まる。
- skill `specdojo-exec-in-session` の手順で `src/` を変えた項目を develop へ merge したら、本体で `npm run build` を流して dist を作り直す。dist が `src/` より古いと、次の run は始まる前に止まる。このリポジトリはパッケージ `specdojo` 自身のため、配る skill の正本には書かず、ここに置く（PJR-09HA）。
- 別の本体 checkout（`../specdojo-prj-0002` など）でも、そのルートで build し `npm start --` を使う。`npx specdojo` はその作業ツリー自身の `dist/` を使う保証がない（第 1.1 節）。
- 保護された設定（`.specdojo/`・`package.json`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`CLAUDE.md`・`AGENTS.md`・`lefthook.yml` など）は agent が書けない。変更が要る登録簿項目は、executor に変更案を個票の対応結果と報告の `handoff` に書かせ（result へ直接書ける実行形態だけ result にも）、オーケストレーターが利用者の承認を得て feature ブランチで反映する（PJR-SAZC・PJR-EPQ3）。
- devcontainer では、exec の worktree（`../worktrees`）と各 `node_modules` が named volume にある（PJR-TATP）。ホストからは container の worktree が見えないため、ホストで `git worktree prune` を流さない（`gc.worktreePruneExpire=never` で `git gc` には消させない）。同じ項目の run を、ホストと container で同時に流さない（worktree が環境ごとに別になる）。ホストで直接動かすときは、ホストで一度 `npm ci` を流す。

## 8. 別の project との分担

- prj-0002（LP と assets）は `../specdojo-prj-0002` の作業ツリーで、そちらのオーケストレーターが進める。prj-0001 のオーケストレーターは、prj-0002 の作業を代わりに流さない。
- 別の project の登録簿へ起票するときは、`register add --project <project-id> --commit` を使う。起票の元は `--from <project-id>:PJR-XXXX` で指す。close などの状態遷移は、その project の作業ツリーで行う。
- 2026-11-25 から、prj-0001 と prj-0002 で登録簿の同期（`register_sync`）を使う（PJR-T2X5 と同じ日の利用者の判断）。`register ... --commit` と `exec run` は、個票とイベントを専用ブランチ（`project/<project-id>/register`）へ commit して push する。この push と、専用ブランチの初回の作成・止まった同期の復旧（`specdojo register branch-push --project <project-id>`、PJR-M120）は、specdojo のコマンドに任せる。自分で `git push` は打たない。
  - prj-0001 から prj-0002 への起票は、設定の `external_projects` の `prj-0002`（`../specdojo-prj-0002`）を通る。prj-0002 から prj-0001 への起票は、prj-0002 の設定の prj-0001 の同期で、`project/prj-0001/register` へ直接記帳される。
  - develop の作業の前に `specdojo register branch-merge --project prj-0001` で専用ブランチを取り込む。develop で個票とイベントを直接変えない（pre-commit の `register-branch-guard` が止める）。
  - 専用ブランチの worktree（`../worktrees/register-prj-0001`）には `node_modules` のリンクを置き、commit の hook が動くようにしてある。
- prj-0002 の作業ツリーを新しい版に合わせるときは、prj-0002 の develop に main を取り込み、その作業ツリーで `npm ci` と `npm run build` をしてから使う。

## 9. リリースの手順

0.4.1 と 0.4.2 で行った手順である。PJR-EPQ3 以降は、各項目が `CHANGELOG.md` を書かず個票の申し送りから集めるため、下記の手順で集めて書く。旧来の行は `## [Unreleased]` に書かれたまま残り、リリースでそのまま版の節へ移す。

1. 範囲の項目がすべて close されていることを確かめ、リリースの todo を起票する。
2. 集める範囲をきめる。前のリリースの `## [<直近の版>] - <日付>` の日時から、このリリースの todo が `close` される直前までに `close`（register event で `close` / `complete` が記録）された項目をすべて対象とする。登録簿の一覧または register event を日時の順で読み、close の記録から項目を引く。
3. 各対象の個票の対応結果から、見出しの文言「CHANGELOG に書く事項」（Markdown の連番ルールにより `### <n>.<m>. CHANGELOG に書く事項` のように書かれている）を探して集め、区分（追加・変更・不具合修正など）と行の文案を、CHANGELOG の `## [<版>] - <日付>` の節へまとめる。影響が『なし』と残った項目は対象から外す。個別に `## [Unreleased]` へ書かれていた行（旧方）もここへ取り込み、取り込んだ分は `## [Unreleased]` から消す。
4. 漏れを確かめる。手順 2 で決めた範囲の close 済み項目の個票について、register event の `close` 件数と集めた個票の件数を照合し、未確認の項目が残っていないかを確かめる。また、「なし」以外の文案が書かれた項目がすべて手順 3 の節に漏れなく取り込まれていることを確かめてから、手順 5 の feature ブランチへの commit に進む。
5. feature ブランチ（`feature/prj-0001/release-v<版>`）で `npm version <版> --no-git-tag-version --ignore-scripts` と、手順 3 でまとめた `## [<版>] - <日付>` の節を commit する。docs-lint に変更があれば、その版も上げる。
6. そのブランチで `npm ci`（`packages/*` も）をしてから `npm run check:release` を流す。`npm run check` と同じ検査を、静的な検査 10 段は並べて、`npm test` は並列 4（`VITEST_MAX_WORKERS=4`）で流す（PJR-5RAY。2026-11-21 の named volume の上で `npm run check` 281 秒に対し 141 秒）。`npm run test:integration` は `npm test` が unit と integration の両方を流すため重ねて流さない。`npm audit --omit=dev --audit-level=high` も流し、公開の workflow の関門で止まらないことを先に確かめる（「依存とコードのセキュリティ検査」）。ドキュメントの公開前確認が必要な場合は `npm run docs:build` を流す。
7. `npm pack` した tarball を空のリポジトリに入れ、`init` と、その版で変えた機能（lefthook、名簿の雛形など）、`register add` と `exec run --register` を確かめる。
8. feature ブランチを develop へ `--no-ff` で取り込み、PR の本文を作って、push と PR 作成のコマンドを利用者に渡す。
9. 利用者が PR を merge commit でマージし、タグを付けて push し、`npm stage` で公開を承認する。stage の ID は公開の workflow のログ（`staged with id`）にある。承認は 2FA を通した経路で行う（npmjs.com、または手元の端末で `npx -y npm@^11.15.0 login` の後に `npx -y npm@^11.15.0 stage approve <stage-id>`）。npm 11.15 より前には `npm stage` が無く、2FA を迂回する token では 401 になる。
10. npm の `latest`、タグで起動した workflow の結果、npm から入れた版での導入を確かめ、リリースの todo を close する。

### 9.1. WSL の導入確認

リリース手順 7 で、WSL2 の Linux 側のホーム配下に空の Git リポジトリを 2 つ作り、その版の `npm pack` の tarball をそれぞれ `npm install --save-dev` で導入する。Node.js 22.17 以上、Git の名前・メールと agent CLI を用意する。Dev Container も試す場合は Docker Desktop の WSL 連携を有効にする。実際の agent の認証情報は記録に残さない。

- [ ] 手元: `npx specdojo doctor`、`npx specdojo init --yes --provider claude --no-tmux`、`npx specdojo register add --project prj-0001 --type todo --title "WSL check"` を実行する。
- [ ] tmux: 別の空リポジトリで `npx specdojo doctor --tmux`、`npx specdojo init --yes --provider claude --tmux`、同じ `register add` を実行する。`tmux new -s specdojo-check` で入り、`Ctrl-b`、`d` で離脱し、`tmux attach -t specdojo-check` で再接続できることを確認する。
- [ ] 両方で各コマンドが成功し、生成された個票に指定したタイトルがあることを確認する。WSL の版、package の版、実施日と結果をリリースの個票に記録し、失敗時は修正して再実行する。

### 9.2. 文書サイトの 2 つの版

文書サイトは、本番（`/specdojo/`）と開発中の版（`/specdojo/next/`）を並べて公開する（PJR-98HS）。

- 本番は、`main` に入っている最新のリリースタグの文書を公開する。リリースのタグを push すると、`.github/workflows/deploy.yml` が本番と開発中の版の両方をビルドして公開する。
- 開発中の版は、公開用のブランチ `site/next` の文書を公開する。開発中の機能の文書を見せたいときに、develop から fast-forward して push する（develop の commit のたびには更新しない）。

```bash
git push origin project/prj-0001/develop:site/next
```

- push は利用者が行う。`site/next` を fast-forward できないとき（develop の履歴が書き換わったなど）は、利用者に確かめてから扱いを決める。
- 開発中の版は全ページに帯を出し、`noindex` で検索エンジンに載せない。docs-site の環境変数 `SPECDOJO_DOCS_CHANNEL=next`・`SPECDOJO_DOCS_BASE=/specdojo/next/` でビルドする。
- GitHub Pages の環境 `github-pages` の公開を許すブランチに、`site/next` を足してある（`main` と `v*` のタグに加えて）。

## 10. 依存とコードのセキュリティ検査

PJR-P318 で入れた定期の検査と、その扱いである。workflow の定義（`security-audit.yml`・`codeql.yml`）は保護された設定のため、変えるときは利用者の承認のもと feature ブランチで行う。

### 10.1. 検査の一覧

| 検査                      | 設定                                   | いつ流れるか                      | 止めるか                                                   |
| ------------------------- | -------------------------------------- | --------------------------------- | ---------------------------------------------------------- |
| 依存の版の更新            | `.github/dependabot.yml`               | 毎週月曜 9:00（Asia/Tokyo）       | 止めない。PR が届く                                        |
| 脆弱性の修正              | リポジトリの設定（security updates）   | advisory が出たとき               | 止めない。依存ごとの PR が届く                             |
| 配る依存の audit          | `.github/workflows/security-audit.yml` | PR と `publish-specdojo.yml` の前 | ルートの `npm audit --omit=dev` に high 以上があれば止める |
| 開発用・packages の audit | 同上                                   | 同上                              | 止めない。結果を workflow の summary に出す                |
| CodeQL                    | `.github/workflows/codeql.yml`         | PR、`main` への push、毎週月曜    | 止めない。結果は Security タブの code scanning に出る      |

### 10.2. Dependabot の PR の扱い

- PR は既定のブランチ（`main`）へ届く。中身を確かめたら、PR を merge せず、同じ変更を develop 系の feature ブランチで取り込んでから通常の昇格に乗せる。取り込んだ PR は閉じる。
- 開発用の依存はディレクトリごとに 1 本の PR、GitHub Actions は 1 本の PR にまとまる。配る依存（`dependencies`）の版の更新と脆弱性の修正は依存ごとに届く。
- `package.json`・`package-lock.json` は保護された設定のため、取り込みは agent の run ではなく orchestrator が行う。取り込んだ後に `npm run check` と `npm audit --omit=dev --audit-level=high` を流す。

### 10.3. audit の関門の例外

上流が直すまで関門が止まり続ける場合だけ、期限付きの例外を足す。

1. 該当の advisory を扱う登録簿項目を起票する（上流の追跡先と、期限までにすることを書く）。
2. `security-audit.yml` の `AUDIT_EXCEPTIONS` に 1 行足す。書式は `<GHSA-id> <YYYY-MM-DD> <PJR-ID>` で、期限は長くても 30 日とする。
3. 期限を過ぎると関門は再び止まる。延ばすときは登録簿項目に理由を書き、期限を書き換える。直ったら行を消す。

### 10.4. GitHub の設定（利用者が行う）

リポジトリの Settings の Advanced Security（Code security）で、次を有効にする。

- Dependabot alerts と Dependabot security updates（脆弱性の修正の PR）。grouped security updates は無効のままにし、修正を依存ごとに届かせる。
- Secret scanning と push protection。push protection で止まった push は、秘密を消してから push し直す。誤検知の場合だけ理由を選んで通す。
- Private vulnerability reporting（外から脆弱性を知らせてもらう窓口）。
- CodeQL の default setup は有効にしない。`codeql.yml`（advanced setup）と並べて使えない。

### 10.5. npm publish の provenance

- 公開の workflow は Trusted Publishing（`id-token: write`）を使う。公開リポジトリから Trusted Publishing で公開すると、provenance は自動で付く。
- staged publishing（`npm stage publish`）でも provenance は付く（0.9.0 で確かめた。公開の workflow のログに `Signed provenance statement` が出る）。公開の後は `npm view <package> dist.attestations.provenance.predicateType` で確かめる。

## 11. セッションの引き継ぎ

配布するオーケストレーターの指示の「セッションの始めと終わり」の手順に従う。prj-0001 の事情は次のとおり。

- 夜の間の承認の範囲（close してよい条件・使わない agent など）は、`handoff` の「有効な承認の範囲」に書く。長く効くものは、この運用メモの該当する章へ移す。
- `handoff` の起票と close は、登録簿の記帳として `develop` へ `--commit` で直接 commit してよい。
- これまでの `tmp/orchestrator/handoff-*.md` は、最初の `orchestrator handoff` の起票で置き換え、以後は使わない。
- 利用者の返事を待っていることは、会話の中に残さず `question` として起票する（PJR-5RY7、2026-11-23 から）。
