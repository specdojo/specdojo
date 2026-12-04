---
specdojo:
  id: prj-0001:pjr-x0td-restore-antigravity-provider
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-04T10:51:10Z"
  due_on: "2026-12-17"
  block_reason: "integrate failed: project: Concurrent register ticket edits conflict: docs/ja/projects/prj-0001/controls/project-register/pjr-x0td-restore-antigravity-provider.md; resolve and resume No register bookk…"
  derived_from:
    - PJR-HB6X
---

# PJR-X0TD Antigravity（agy）の対応を戻す

## 1. 概要

_TODO_: 実施すべき作業と、その作業が必要になった理由を 1〜3 文で記載する。

## 2. 入力

- 利用者の決定（2026-12-04、PJR-HB6X）: SpecDojo から改変していない agy を利用者自身のログインで起動する対応を戻し、prj-0001 の antigravity の agent の設定を再び有効にする
- 0.10.0 で agy の対応を外した commit は f1071c571d（PJR-N6FQ）、prj-0001 の名簿・設定・起動のスクリプトを消した commit は c811d4c742
- 外した後に、config scaffold と exec scaffold の --global は外した（PJR-1J3X）。--global は agy の user-level の設定のための指定だった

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

## 4. 作業内容

| No  | 作業                                     | 担当   | 状態 | メモ                                                                                                                                          |
| --- | ---------------------------------------- | ------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | provider・起動・scaffold・配布雛形の復元 | DEV    | done | セッション権限・limit 検出、CLI、Dev Container、schema、README・設計・ガイドを更新した。                                                      |
| 2   | 回帰テストと再開時の名簿修正             | DEV    | done | antigravity の一律拒否を削除。起動 argv・scaffold・名簿のテストを追加し、失敗した名簿に必須キーを補った。親 runner が単体テストを再実行する。 |
| 3   | 保護設定・CHANGELOG の申し送り           | DEV    | done | 下記に未適用案と文案を記録した。                                                                                                              |
| 4   | 実 agy の検証                            | 利用者 | open | ログインと利用枠を伴うため executor では実行できない。使い捨て環境での確認を申し送る。                                                        |

## 5. 対応結果

### 実装と再開時の修正

Antigravity provider のセッション権限、agent／orchestrator 起動、init・scaffold・Dev Container、schema、配布雛形を復元した。user-level 設定生成と `--global` は復元せず、手動移行手順を配布 README に記載した。日英 README・設計・ガイドを更新し、起動 argv、権限、scaffold、名簿読込の回帰テストを追加した。

2026-12-04 の親検証で失敗した `tests/src/shared/specdojo-config.test.ts` の2件は、テスト名簿の必須キー不足だった。`capabilities: [exec]`・`proficiency: expert`・`priority: 1` を既存 member と同じ形で補い、`disabled: false / true` の双方で antigravity member を受け付ける期待値は維持した。

前回の evidence では親 runner の型検査・TS lint・変更 Markdown/frontmatter lint・図検査・docs/integration テスト・schema 検査は成功し、単体テストの上記2件が失敗した。修正後の `npm run test:unit` は pipeline の指定に従い親 runner が実行する。result・登録簿の状態・保護設定は executor では変更していない。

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

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
