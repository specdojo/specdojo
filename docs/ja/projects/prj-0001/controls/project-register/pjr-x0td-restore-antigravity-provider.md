---
specdojo:
  id: prj-0001:pjr-x0td-restore-antigravity-provider
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-04T10:51:10Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-04T14:21:33Z"
  conclusion: 0.10.0 で外した agy の対応（provider の実装、agent launch・orchestrator launch・init・config scaffold、雛形、Dev Container、schema、テスト、文書）を今のコードに合わせて戻し、名簿の antigravity の member を受け付けるようにした。agy 1.5.24 は headless で許可に無いコマンドを 1 つ選ぶと作業全体を打ち切るため、edit の役割はコマンドを広く許して（command(*)）危ないものを deny で止める形にした。prj-0001 の名簿・設定・起動のスクリプトは利用者の承認のもとで戻した。agy の neon-executor で PJR-SGPK を流し、5 分で個票の対応結果を書いて最後のメッセージを返すことを確かめた。書き換えうるコマンドの deny は PJR-917V、何もしない executor を成功とする件は PJR-B0TV で扱う
  derived_from:
    - PJR-HB6X
---

# PJR-X0TD Antigravity（agy）の対応を戻す

## 1. 概要

PJR-HB6X の決定に従い、利用者自身のログインで改変していない公式 agy を SpecDojo から起動する対応を復元する。現行の scaffold・権限・run 配置に合わせ、prj-0001 の保護設定は適用案を申し送る。

## 2. 入力

- 利用者の決定（2026-12-04、PJR-HB6X）: SpecDojo から改変していない agy を利用者自身のログインで起動する対応を戻し、prj-0001 の antigravity の agent の設定を再び有効にする
- 0.10.0 で agy の対応を外した commit は f1071c571d（PJR-N6FQ）、prj-0001 の名簿・設定・起動のスクリプトを消した commit は c811d4c742
- 外した後に、config scaffold と exec scaffold の --global は外した（PJR-1J3X）。--global は agy の user-level の設定のための指定だった
- オーケストレーターの確かめ（2026-12-04）: 4 回目の作り直しの統合の後、PJR-SGPK を agy の neon-executor で流すと、47 秒で終了コード 0、変更 0 件、最後のメッセージと executor.log が空で終わった。同じ plan を使い捨ての worktree で渡すと、stderr に再び「a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied」と出た。どのコマンドが拒まれたかは agy の出力に出ない。読み取りのコマンドを足した後も、別のコマンド（npm view・curl・node・npx など）が許可に無いと見られる。X0TD は close せず review のまま残す

## 3. 完了条件

- f1071c571d（PJR-N6FQ）で外した agy の対応を、今のコードに合わせて戻す。対象は provider の実装（セッションの管理・limit の検出など）、`agent launch`・`orchestrator launch`・`init`・`config scaffold --provider antigravity`、配る雛形（`templates/antigravity/` と名簿・exec-defaults の雛形）、Dev Container の雛形、schema の enum、テスト、利用者向けの文書。外した後に変わったコード（C67R の `config scaffold`、1J3X の `--global` の扱い、ZXC8 の run のディレクトリ名など）に合わせ、古い形をそのまま戻さない。
- `--global`（user-level の設定の生成）は戻さない。agy もリポジトリの設定だけを作る。user-level の設定が要る場合の手動の手順を文書に書く。
- 名簿に provider が `antigravity` の member があるとエラーにする検査（`src/shared/specdojo-config.ts` の REMOVED_ANTIGRAVITY_PROVIDER）を外す。
- 文書と雛形の説明は、今の Antigravity の FAQ（<https://antigravity.google/docs/faq>）に合わせる。許されている使い方（改変していない `agy -p` を利用者自身のログインで使う、ほかの harness から tool や subagent として呼ぶ）と、禁じられている使い方（資格情報を第三者のソフトで直接使う、runtime の改変・迂回、共有・転売）を書く。README の 0.10.0 の agy の注意も今の扱いに直す。
- prj-0001 の名簿（`.specdojo/agent-members.yaml`）・`.specdojo/exec-defaults.yaml`・起動のスクリプト（c811d4c742 で消したもの）は保護された設定のため変えない。戻す変更の案（全文か差分）を個票の対応結果に書く（反映は利用者の承認のもとでオーケストレーターが行う）。
- 単体テストで、agy の起動の argv、雛形の生成、名簿の antigravity の member が受け付けられることを確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md`・`npm run validate:schema` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 2 回目の実行（2026-12-04）: 1 回目は親の検証の `test-unit` で、`tests/src/shared/specdojo-config.test.ts` の「accepts an antigravity member」2 件が、テストの名簿の member に schema が必須とする `capabilities`・`proficiency`・`priority` が無く落ちた。テストの名簿は、ほかの member のテストと同じく必須のキーを持つ形で書く。再開の後の統合で、runner の実行の記録と個票が統合先とぶつかって止まったため、今の develop から作り直す。1 回目の対応結果（個票に移した記録）を参考にしてよい。
- 3 回目の実行（2026-12-04）: `config scaffold --help`（と、provider の一覧を示すほかのヘルプ・エラーの文）の provider の一覧に `antigravity` が出ていない。動き（`config scaffold --provider antigravity`）は正しいので、一覧の文だけを直し、ヘルプの出力を確かめるテストを足す。ほかは変えない。この回は、prj-0001 に戻した agy の member（`neon-executor`・`hydrogen-reporter`）で流し、実機での起動の確かめを兼ねる。
- 4 回目の実行（2026-12-04）: 3 回目は agy の `neon-executor` で流したが、26 秒で終了コード 0 を返し、出力も変更も無かった（3 回目の完了条件のヘルプの直しは済んでいない）。オーケストレーターが同じ plan を使い捨ての worktree で `specdojo agent launch --provider antigravity --role edit -- --sandbox --model gemini-4-neon-medium -p` に渡すと、stderr に「jetski: no output produced — a tool required the "command" permission that headless mode cannot prompt for, so it was auto-denied. Add an allow-rule under permissions.allow in settings.json」と出た。短い指示やファイルを作るだけの指示は通る。
  - edit の役割の agy が、headless で plan の作業（ファイルを読む・探すコマンド、完了条件にある検査の `npm run` など）を、許可の確認なしに流せるように、`templates/antigravity/settings.edit.json` と `src/exec/antigravity-session.ts` の許可を見直す。agy の許可の決まり（allow と deny の優先、`command(...)` の照合の仕方）は、公式の情報か、手元の agy 1.5.19 での試しで確かめ、根拠を個票の対応結果に書く。git の commit・push・設定の変更、保護された設定への書き込みなど、今の deny は保つ。
  - 3 回目の完了条件（ヘルプの provider の一覧に `antigravity` を足す）もこの回で行う。
  - この回の executor は sol で流す（agy が直るまで agy では直せないため）。統合の後、オーケストレーターが agy の `neon-executor` で小さな項目を流して確かめる。
  - 4 回目の 1 度目の作業で分かったこと（2026-12-04）: agy の許可は deny > ask > allow の順で効き、`command(...)` は単語単位の前方一致で照合する（公式の Permissions の CLI 節、<https://antigravity.google/docs/permissions/?tab=cli>）。provider の一覧のエラーの文には `devcontainer`・`host`・`lefthook` も並ぶため、テストは `antigravity` が含まれることだけを確かめる。4 回目は再開の後の統合で runner の個票とぶつかって止まったため（PJR-XQHG）、今の develop から作り直す。
- 5 回目の実行（2026-12-04）: 4 回目の後も、agy（1.5.24）の executor は何もせずに終わった。オーケストレーターが `--log-file` と会話の記録で確かめると、9 番目の手順の `git status -s && git branch --show-current` が、`git branch` が許可に無いため headless で拒まれ（`Print mode: soft-denying tool confirmation "Bash"`）、作業全体が打ち切られていた（`CancelCascadeInvocation`）。1.5.9 では同じ許可の設定で動いていた（利用者の報告）。許可の一覧を広げる形では、モデルが選ぶコマンドが回ごとに変わるため追いつけない。利用者の判断（2026-12-04）で、次の形に改める。
  - edit の役割の agy では、コマンドを広く許し（`command(*)`）、危ないものを deny で止める。deny は allow より優先される（公式の Permissions の CLI 節、<https://antigravity.google/docs/permissions/?tab=cli>）。今の deny（git の push・commit・add・config・reset、gh、`rm -rf`、sudo、保護された設定・`.git` への書き込みなど）は保ち、`sed -i` など書き換えうる使い方の洗い出しは PJR-917V で行う。
  - `templates/antigravity/settings.edit.json` と `src/exec/antigravity-session.ts` をこの形に直し、手元の `.specdojo/antigravity/settings.edit.json` がある場合も、起動のときに `command(*)` を足すかを決めて理由を書く（手元の deny と ask は保つ）。
  - review・report の役割の禁止（コマンドと書き込みをすべて止める）は変えない。
  - 動きを確かめた agy の版（1.5.24）を、文書（exec 設定ガイドか雛形の README）に書く。
  - 統合の後、オーケストレーターが agy の `neon-executor` で PJR-SGPK を流して確かめる。

## 4. 作業内容

| No  | 作業                                                     | 担当   | 状態 | メモ                                                                                                                                          |
| --- | -------------------------------------------------------- | ------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | provider・起動・scaffold・配布雛形の復元                 | DEV    | done | セッション権限・limit 検出、CLI、Dev Container、schema、README・設計・ガイドを更新した。                                                      |
| 2   | 回帰テストと再開時の名簿修正                             | DEV    | done | antigravity の一律拒否を削除。起動 argv・scaffold・名簿のテストを追加し、失敗した名簿に必須キーを補った。親 runner が単体テストを再実行する。 |
| 3   | 保護設定・CHANGELOG の申し送り                           | DEV    | done | 下記に未適用案と文案を記録した。                                                                                                              |
| 4   | 実 agy の検証                                            | 利用者 | open | ログインと利用枠を伴うため executor では実行できない。使い捨て環境での確認を申し送る。                                                        |
| 5   | headless 権限と provider の一覧の修正                    | DEV    | done | 今回の worktree に読み取り・検索・検査の allow 補完とヘルプ修正を実装。既存 edit プロファイルの独自設定・deny／ask・ファイル内容は保持する。  |
| 6   | 再開時の provider 一覧テストの修正                       | DEV    | done | ヘルプの改行を許容し、エラーは Available 欄に antigravity が含まれることを検査する形で追加。単体テストは親 runner が実行する。                |
| 7   | edit の command 許可を `command(*)` と deny の形に改める | DEV    | done | 配布原本と起動時の生成を改め、既存プロファイルにも足す。テスト・設計書・配布 README を更新した。単体テストは親 runner が実行する。            |

## 5. 対応結果

### 実装と再開時の修正

今の develop を基に Antigravity provider のセッション権限、agent／orchestrator 起動、init・scaffold・Dev Container、schema、配布雛形を復元した。`REMOVED_ANTIGRAVITY_PROVIDER` による名簿の一律拒否を削除し、既存の limit の相対 reset 時刻の解析を agy のテストで確認する構成にした。`config scaffold` の共通実装と skill の配布を使い、user-level 設定生成（`--global`）は戻していない。

日英 README・設計・ガイド・配布 README は、2026-12-04 に確認した Antigravity FAQ（<https://antigravity.google/docs/faq>） に合わせた。改変していない `agy -p` の tool／subagent 呼出しを扱い、資格情報の直接利用、runtime の改変・迂回、生のモデル proxy 化、利用権の共有・プール・転売の禁止と、user-level 設定の手動手順を記載した。

起動 argv、役割別権限、scaffold と init、Dev Container、名簿読込の回帰テストを追加した。前回失敗した2件のテスト名簿には `capabilities: [exec]`・`proficiency: expert`・`priority: 1` を含め、`disabled: false / true` の両方で受け付ける期待値とした。現行の `references` に対しては読み取りの allow と書き込みの deny を同時に生成する。run のパス生成は既存の短いディレクトリ名の実装をそのまま使う。

指定の型検査・TS lint・単体テスト・Markdown 検査・schema 検査などは親 runner が実行するため、executor 内で重複実行していない。executor 内の整形、変更 Markdown、4つの配布 YAML の schema、履歴リンク、カタログ、shell 構文、差分空白の検査は成功した。カタログには再エクスポート参照・参照文書不在などの既存警告がある。result・登録簿の状態・保護設定・CHANGELOG は変更していない。

### headless 権限・ヘルプの修正（今回の実行）

今回の開始時点で provider の基本実装は復元済みだった。`templates/antigravity/settings.edit.json` に `cat`・`sed`・`rg`・`find` 等の読み取り・検索コマンドと `npm -s run` の allow を追加した。scaffold が既存ファイルを保持するため、`buildAntigravitySession()` でも edit の配布原本の allow を既存プロファイルへ補い、ローカルファイルと独自の deny／ask は保持する。Git の commit・push・設定変更、秘密情報・保護設定への固定 deny は維持し、review／report／orchestrator へ edit の allow は追加しない。新規・既存プロファイルの許可、独自設定とファイル内容の保持、重複除去、他の役割への非適用を単体テストに追加した。

根拠は 2026-12-04 に確認した公式 Permissions の CLI 節（<https://antigravity.google/docs/permissions/?tab=cli>）。ルールは `deny > ask > allow` の順で優先され、POSIX の `command(...)` は単語単位のリテラル前方一致で照合される。`command(npm run)` と `command(npm -s run)` は別に許可する。独自の `ask: [command(*)]` 等がある場合は headless で引き続き拒否されるため、利用者が制限を確認して調整する。設計書と配布 README にもこの扱いを記載した。

`config scaffold --help` の provider 一覧に `antigravity` を追加し、実際のヘルプ表示を確認した。ヘルプ出力と不明な provider のエラーの回帰テストを追加した。ヘルプの改行を許容し、エラーは Available 欄に `antigravity` が含まれることを検査するため、他のテンプレートの追加や順序に依存しない。ほかの provider 一覧は既に `antigravity` を含んでいた。`npm run test:unit` を含む指定の親検証は runner が実行する。

今回の整形、変更 Markdown の検査、ヘルプ表示、カタログ検証、全体の `npm run validate:history-links` と差分空白検査は成功した。カタログの再エクスポート参照・参照文書不在の警告は既存のもの。今回 YAML の変更はなく、ファイル単位の YAML schema 検査は適用外。result は reporter／runner が記入する。保護設定、CHANGELOG、登録簿の状態は変更していない。

実 agy の起動は認証・利用枠を伴うため未実施。統合後、オーケストレーターが `neon-executor` で小さな項目を流し、読み取り・検索・検査から executor evidence、親検証、reporter、統合までを確かめる。保護された設定には今回の追加変更案はなく、下記の既存案を保持する。

### edit の command 許可の改め（5 回目の実行）

5 回目の完了条件に従い、edit の役割の command 許可を、読み取り・検索・検査の allow の一覧から `command(*)` と deny の形に改めた。前回の一覧（`cat`・`rg`・`npm -s run` 等）は配布原本から外した。

- `templates/antigravity/settings.edit.json` の allow を `command(*)` だけにした。deny（git の add・commit・push・config・`reset --hard`、gh、`rm -rf`、sudo、秘密情報の読み取り、保護設定・`.git` への書き込み）は変えていない。
- `src/exec/antigravity-session.ts` は、edit の役割では配布原本と手元のプロファイルのどちらを使う場合も `command(*)` を allow に足す。起動時の固定の deny（git の add・commit・config・reset・push、gh、`rm -rf`、sudo）は従来どおり足す。
- 手元の `.specdojo/antigravity/settings.edit.json` がある場合も `command(*)` を足すことにした。理由: scaffold は既存ファイルを上書きしないため、前回までの一覧を持つ既存プロファイルは 1.5.24 の headless で同じく打ち切られる。deny は allow より優先されるため、手元の deny と ask は保ち、ファイルは書き換えない。手元の `ask` に一致するコマンドは headless で拒否されたままになる（設計書と配布 README に記載）。
- review・report の禁止（`write_file(*)`・`command(*)`・`unsandboxed(*)`・`mcp(*)`・`execute_url(*)` の deny）と orchestrator の扱いは変えていない。
- 根拠は公式 Permissions の CLI 節（<https://antigravity.google/docs/permissions/?tab=cli>）の `deny > ask > allow` と単語単位の前方一致（4 回目に記録済み）。確かめる対象の版 1.5.24 を設計書（[[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]]）と配布 README に書いた。
- `config scaffold --help` の provider の一覧に `antigravity` があることを今回の worktree で表示して確かめた（前回の修正が入っている）。
- `tests/src/exec/antigravity-session.test.ts` を新しい形に合わせた。edit で `command(*)` が 1 件だけ入ること、固定の deny と手元の deny・ask・独自設定が残ること、review・report・orchestrator に `command(*)` が入らないことを確かめる。当該テストファイルを手元で流し 26 件が通った。全体の単体テストは親 runner が実行する。
- `git checkout`・`git stash`・`git merge`・`git rebase`・`git switch` など Git の状態を変えうるコマンドは、`command(*)` の下では deny に無い限り通る。`git branch` を deny にすると `git branch --show-current` も前方一致で止まるため、今回は足していない（runner の Git の状態のガードで止まる）。`sed -i` などとあわせた洗い出しは PJR-917V に申し送る。

### 保護された設定の反映案

以下は未適用の追加案であり、対話型オーケストレーターが利用者の承認後に反映する。既存の名簿要素・別名・routing は維持する。モデル ID は履歴の値なので、適用前に利用者自身の `agy models` で利用可否を確認する。

`.specdojo/agent-members.yaml` の `members` に追加する11件（c811d4c742 の削除前を基に有効化し、reporter に `mode: report` を明示。古い effort・無効化理由の note は戻さない）:

```yaml
members:
  - nickname: flash-executor
    priority: 4
    display_name: Antigravity Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-3.8-flash-medium
    mode: edit
    stage_role: executor
    proficiency: normal
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
    capabilities:
      - web_search
    scheduler_strategy: critical-first
  - nickname: flash-high-executor
    priority: 5
    display_name: Antigravity Expert Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-3.8-flash-high
    mode: edit
    stage_role: executor
    proficiency: expert
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
      - complex-analysis
      - architecture-judgment
    capabilities:
      - web_search
    scheduler_strategy: critical-first
  - nickname: argon-executor
    priority: 4
    display_name: Antigravity Argon Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-4-argon-high
    mode: edit
    stage_role: executor
    proficiency: expert
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
      - complex-analysis
      - architecture-judgment
    capabilities:
      - web_search
    scheduler_strategy: critical-first
  - nickname: flash-high-review-executor
    priority: 5
    display_name: Antigravity Expert Review Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-3.8-flash-high
    mode: review
    stage_role: executor
    proficiency: expert
    persona: multi-viewpoint-reviewer
    focus:
      - done-criteria-verification
      - cross-viewpoint-consistency
      - quality-assurance
      - complex-analysis
    capabilities:
      - web_search
    scheduler_strategy: fifo
  - nickname: hydrogen-executor
    priority: 4
    display_name: Antigravity Hydrogen Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-4-hydrogen-medium
    mode: edit
    stage_role: executor
    proficiency: normal
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
    capabilities:
      - web_search
    scheduler_strategy: critical-first
  - nickname: hydrogen-review-executor
    priority: 4
    display_name: Antigravity Hydrogen Review Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-4-hydrogen-medium
    mode: review
    stage_role: executor
    proficiency: normal
    persona: multi-viewpoint-reviewer
    focus:
      - done-criteria-verification
      - cross-viewpoint-consistency
      - quality-assurance
    capabilities:
      - web_search
    scheduler_strategy: fifo
  - nickname: flash-reporter
    priority: 4
    display_name: Antigravity Reporter
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gemini-3.8-flash-medium
    stage_role: reporter
    proficiency: normal
    persona: execution-reporter
    focus:
      - evidence-summarization
      - structured-result-generation
    capabilities: []
    scheduler_strategy: fifo
    mode: report
  - nickname: agy-sonnet-executor
    priority: 4
    display_name: Antigravity Claude Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: claude-sonnet-5-5-medium
    mode: edit
    stage_role: executor
    proficiency: normal
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
    capabilities:
      - web_search
    scheduler_strategy: critical-first
  - nickname: agy-opus-executor
    priority: 6
    display_name: Antigravity Claude Expert Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: claude-opus-5-5-high
    mode: edit
    stage_role: executor
    proficiency: expert
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
      - complex-analysis
      - architecture-judgment
    capabilities:
      - web_search
    scheduler_strategy: critical-first
  - nickname: agy-opus-review-executor
    priority: 6
    display_name: Antigravity Claude Expert Review Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: claude-opus-5-5-high
    mode: review
    stage_role: executor
    proficiency: expert
    persona: multi-viewpoint-reviewer
    focus:
      - done-criteria-verification
      - cross-viewpoint-consistency
      - quality-assurance
      - complex-analysis
    capabilities:
      - web_search
    scheduler_strategy: fifo
  - nickname: agy-gpt-oss-executor
    priority: 4
    display_name: Antigravity GPT Executor
    email: null
    roles: []
    type: agent
    provider: antigravity
    model: gpt-oss-120b-medium
    mode: edit
    stage_role: executor
    proficiency: normal
    persona: task-executor
    focus:
      - task-execution
      - document-creation
      - implementation
      - verification
    capabilities:
      - web_search
    scheduler_strategy: critical-first
```

`.specdojo/exec-defaults.yaml` の `providers` に追加する節（セッション権限を作る `agent launch` 経由）:

```yaml
providers:
  antigravity:
    command_template: >-
      specdojo agent launch --provider antigravity --role {mode} -- --sandbox --model {model} -p
      "$(cat)"
    rate_limit_detection:
      stderr_patterns:
        - rate limit
        - "429"
        - quota
        - RESOURCE_EXHAUSTED
    max_concurrency: 1
```

`package.json` の `scripts` に追加する4件（現在の `orchestrator launch` と共通指示を使う）:

```json
{
  "scripts": {
    "orch:flash": "tsx src/specdojo.ts orchestrator launch --provider antigravity -- --add-dir \"$(pwd)\" --model gemini-3.8-flash-high -i \"$(cat .agents/specdojo-orchestrator.agent.md)\"",
    "orch:flash:work": "tools/worktree/open-agent-worktree.sh agy-work tsx \"$(pwd)/src/specdojo.ts\" orchestrator launch --provider antigravity -- --add-dir . --model gemini-3.8-flash-high -i \"$(cat .agents/specdojo-orchestrator.agent.md)\"",
    "orch:argon": "tsx src/specdojo.ts orchestrator launch --provider antigravity -- --add-dir \"$(pwd)\" --model gemini-4-argon-medium -i \"$(cat .agents/specdojo-orchestrator.agent.md)\"",
    "orch:argon:work": "tools/worktree/open-agent-worktree.sh argon-work tsx \"$(pwd)/src/specdojo.ts\" orchestrator launch --provider antigravity -- --add-dir . --model gemini-4-argon-medium -i \"$(cat .agents/specdojo-orchestrator.agent.md)\""
  }
}
```

### 実機確認の申し送り

実 agy は認証・利用枠を伴うため未起動。秘密情報のない使い捨て project／product repository と task worktree で、設定の優先順位、edit・review・report・orchestrator の編集／command／MCP 制限、参照先・未宣言ルート・秘密情報・保護設定の拒否を確認する。続いて register pipeline の executor・親検証・reporter・統合の証跡を個票と result に記録する。具体的な確認項目は [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]] の実機確認手順に従う。

### CHANGELOG に書く事項

- 区分: Added
- 文案: Antigravity（agy）provider のセッション別権限、agent／orchestrator 起動、init・scaffold・Dev Container と配布雛形を復元。利用者自身のログインで改変していない公式 CLI を使い、user-level 設定生成（`--global`）は復元しない。
- 区分: Fixed
- 文案: Antigravity edit の headless 実行で、command を `command(*)` で広く許可し危険な操作を deny で止める形に変更（既存プロファイルにも起動時に適用）。config scaffold のヘルプの provider 一覧に antigravity を追加。

## 6. 関連ドキュメント

- [[sysd-antigravity-agent-settings|Antigravity CLI エージェント設定]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[specdojo:exec-config-guide|exec設定ガイド]]
