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

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                                                                                                                   |
| --- | --------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------- |
| 1   | 関連設計・削除差分・現行 FAQ の確認           | DEV  | done | f1071c571d、c811d4c742 と削除前の起動実装を比較した                                                                    |
| 2   | provider・起動・scaffold・雛形・schema の復元 | DEV  | done | shared skill 配布、参照先の読み取り制御を現行に合わせた。旧 run 配置と user-level 設定生成は戻さない                   |
| 3   | テストと利用者向け文書の更新                  | DEV  | done | argv・権限・名簿・init・scaffold・Dev Container・limit を対象にした                                                    |
| 4   | 保護設定の反映案とリリース記載案              | DEV  | done | 以下に記録。保護設定と CHANGELOG.md は未変更                                                                           |
| 5   | 整形・追加検査                                | DEV  | done | 結果は executor evidence に記録。指定された型・lint・単体／統合テスト・schema の全件検査は親 runner が終了後に実行する |

## 5. 対応結果

### 実施内容

- `antigravity-session.ts` を復元し、役割別権限を一つの JSON で渡す。宣言済み task worktree だけを追加し、秘密情報・保護設定・Git 操作の拒否を保つ。現在の `references` へは読み取り許可と書き込み拒否を渡す。
- `agent launch`・`orchestrator launch`・`init`・`config scaffold`・Dev Container・CLI 更新に agy を戻した。名簿の一律拒否を外し、schema の enum、配布用の名簿・exec-defaults・役割別設定を復元した。shared skill と難易度別 routing は現行コードを利用し、run 配置は変更していない。
- README（日英）、設定・起動ガイド、コマンド／設定リファレンス、provider 設計と雛形説明を更新した。現行 FAQ（<https://antigravity.google/docs/faq>）（2026-12-04 確認）に合わせ、改変していない `agy -p` の tool／subagent 起動の許可と、資格情報の直接流用・runtime 改変／迂回・raw model proxy 化・共有／プール／転売の禁止を反映した。
- `--global` と `settings.global.json` は復元しない。必要な user-level 設定のバックアップ・手動追加・拒否動作確認を `templates/antigravity/README.md` に記載した。

### 保護された設定の反映案（未適用）

以下は利用者の承認後に対話型オーケストレーターが反映する。executor は `.specdojo/agent-members.yaml`・`.specdojo/exec-defaults.yaml`・`package.json`・agent 指示を変更していない。既存 routing は維持する。モデル ID は削除前の値なので、適用前に利用者自身の `agy models` で利用可能性を確認する。

`.specdojo/agent-members.yaml` の既存 `members` へ以下を追記する。`disabled` は省略して有効にし、reporter に `mode: report` を明示する。古い note の effort 指定や削除理由は戻さない。

```yaml
members:
  - {
      "nickname": "flash-executor",
      "display_name": "Antigravity Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-3.8-flash-medium",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "normal",
      "priority": 4,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
  - {
      "nickname": "flash-high-executor",
      "display_name": "Antigravity Expert Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-3.8-flash-high",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "expert",
      "priority": 5,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
  - {
      "nickname": "argon-executor",
      "display_name": "Antigravity Argon Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-4-argon-high",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "expert",
      "priority": 4,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
  - {
      "nickname": "flash-high-review-executor",
      "display_name": "Antigravity Expert Review Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-3.8-flash-high",
      "mode": "review",
      "stage_role": "executor",
      "proficiency": "expert",
      "priority": 5,
      "capabilities": ["web_search"],
      "scheduler_strategy": "fifo",
      "persona": "multi-viewpoint-reviewer",
    }
  - {
      "nickname": "hydrogen-executor",
      "display_name": "Antigravity Hydrogen Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-4-hydrogen-medium",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "normal",
      "priority": 4,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
  - {
      "nickname": "hydrogen-review-executor",
      "display_name": "Antigravity Hydrogen Review Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-4-hydrogen-medium",
      "mode": "review",
      "stage_role": "executor",
      "proficiency": "normal",
      "priority": 4,
      "capabilities": ["web_search"],
      "scheduler_strategy": "fifo",
      "persona": "multi-viewpoint-reviewer",
    }
  - {
      "nickname": "flash-reporter",
      "display_name": "Antigravity Reporter",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gemini-3.8-flash-medium",
      "mode": "report",
      "stage_role": "reporter",
      "proficiency": "normal",
      "priority": 4,
      "capabilities": [],
      "scheduler_strategy": "fifo",
      "persona": "execution-reporter",
    }
  - {
      "nickname": "agy-sonnet-executor",
      "display_name": "Antigravity Claude Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "claude-sonnet-5-5-medium",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "normal",
      "priority": 4,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
  - {
      "nickname": "agy-opus-executor",
      "display_name": "Antigravity Claude Expert Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "claude-opus-5-5-high",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "expert",
      "priority": 6,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
  - {
      "nickname": "agy-opus-review-executor",
      "display_name": "Antigravity Claude Expert Review Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "claude-opus-5-5-high",
      "mode": "review",
      "stage_role": "executor",
      "proficiency": "expert",
      "priority": 6,
      "capabilities": ["web_search"],
      "scheduler_strategy": "fifo",
      "persona": "multi-viewpoint-reviewer",
    }
  - {
      "nickname": "agy-gpt-oss-executor",
      "display_name": "Antigravity GPT Executor",
      "email": null,
      "roles": [],
      "type": "agent",
      "provider": "antigravity",
      "model": "gpt-oss-120b-medium",
      "mode": "edit",
      "stage_role": "executor",
      "proficiency": "normal",
      "priority": 4,
      "capabilities": ["web_search"],
      "scheduler_strategy": "critical-first",
      "persona": "task-executor",
    }
```

`.specdojo/exec-defaults.yaml` の既存 `providers` に以下を追加する。並列度は 1 から再開し、旧 permission bypass は使わない。

```yaml
providers:
  antigravity:
    max_concurrency: 1
    command_template: 'specdojo agent launch --provider antigravity --role {mode} -- --sandbox --model {model} -p "$(cat)"'
    rate_limit_detection:
      stderr_patterns: [rate limit, "429", quota, RESOURCE_EXHAUSTED]
```

`package.json` の既存 `scripts` に以下を追加する。現存する固定 worktree の起動ツールと SSOT を参照する。ローカルプロファイルがなければ配布原本へフォールバックする。配置する場合は承認後に scaffold の差分を確認して追加する。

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

### CHANGELOG に書く事項

- 区分: Added
- 文案: Antigravity（agy）provider のセッション別権限、agent／orchestrator 起動、init・scaffold・Dev Container と配布雛形を復元。利用者自身のログインで改変していない公式 CLI を使い、user-level 設定生成（`--global`）は復元しない。

### 検証と申し送り

- 整形・履歴リンク・カタログ・配布データの個別 schema 検査は executor evidence に記録する。親 runner は指定された型・lint・単体／統合テスト・schema 検査を実行し、実績を result に追記する。executor は result を編集しない。
- 実 agy は認証と利用枠を伴うため起動していない。承認後に秘密情報のない使い捨て project／product worktree で、CLI の argv 受け入れ、設定の優先順位、edit の書き込み、review／report の書き込み・command・MCP 拒否、参照先・未宣言ルート・秘密情報・保護設定の拒否を確認する。
- 実機検証後に agy を指定した register pipeline の executor・親検証・reporter・統合までの証跡を記録する。利用可能なモデルと制限文言もこの時点で確認する。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
