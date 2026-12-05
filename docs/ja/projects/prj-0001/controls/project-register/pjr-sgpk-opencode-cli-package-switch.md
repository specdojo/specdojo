---
specdojo:
  id: prj-0001:pjr-sgpk-opencode-cli-package-switch
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-04T10:33:33Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-04T14:27:59Z"
  conclusion: OpenCode は今は切り替えない。@opencode/cli（2.4.4）は同じ製品の 2 系で、公式の導入手順が案内している。opencode-ai（1.19.6）に deprecated の印は無い。2 系は権限を順序付きの配列で書くが、V1 の設定の形も引き続き使える。ローカルの DB の移行は公式の情報で確かめられなかった。切り替えるときは、隔離した環境で 2 系の起動・権限・Ollama への接続を確かめてから、別の項目で Dev Container の雛形・テスト・ガイド・手順書をそろえる
  derived_from:
    - PJR-G6Y7
---

# PJR-SGPK OpenCode の npm のパッケージを @opencode/cli へ切り替えられるか調べる

## 1. 概要

OpenCode の公式手順が案内する npm パッケージ `@opencode/cli`（2 系）と、本リポジトリが使用している `opencode-ai`（1 系）の関係・変更点を調査し、現行の OpenCode 向け agent 設定との互換性と切り替え要否の案を整理する。本項目では調査と案の作成のみを行い、コード・文書・設定の変更は行わない。

## 2. 入力

- G6Y7 の executor の報告（2026-12-04）: OpenCode の公式手順（<https://opencode.ai/docs/>）の npm の導入は npm install -g @opencode/cli を案内している
- オーケストレーターの調べ（2026-12-04）: npm の版は @opencode/cli が 2.4.4、opencode-ai が 1.19.6。このリポジトリは opencode-ai を使っている（src/devcontainer/scaffold.ts の Dev Container の雛形、.devcontainer/post-create.sh、tests/src/devcontainer/scaffold.test.ts、入門ガイドの前提の表、運用の手順書 opr-agent-cli-update）。雛形のコードには、本リポジトリで設定を確かめている opencode の npm パッケージとして opencode-ai を使う、とある
- 利用者の判断（2026-12-04）: 切り替えを調べる todo を起票する。担当 DEV、期限 2026-12-31

## 3. 完了条件

- `@opencode/cli`（2 系）と `opencode-ai`（1 系）の関係（同じ製品の名前の変更か、別のものか）と、2 系で変わった点を、公式の情報（npm のページ・リリースノート・公式手順）で確かめて個票の対応結果に書く。確かめられない点は `_UNDECIDED_` とする。
- 今の opencode の agent の設定（`.specdojo/agent-members.yaml` の opencode の member、`exec-defaults.yaml` の `command_template`、配る `templates/opencode/` の設定）が 2 系の CLI で動くかを、起動のオプション・設定のファイルの形・権限の指定の点で照らし、表にする。実際に CLI を入れて試せる場合は、作業ツリーの外を変えない形で `--version` と最小の起動を試す。
- 切り替えるかの案（切り替える・今は切り替えない）と理由、切り替える場合に一緒に直すファイル（Dev Container の雛形・テスト・入門ガイドの前提の表と英語版・運用の手順書・doctor の案内）を書く。
- この項目ではコード・文書・設定を変えない（調べて案を書くだけ）。切り替えは利用者が案を見て決めた後に別の項目で行う。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業                                                                    | 担当 | 状態 | メモ                                                                                               |
| --- | ----------------------------------------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | `@opencode/cli`（2 系）と `opencode-ai`（1 系）の関係・2 系の変更点調査 | DEV  | done | 公式手順・npm 情報・2 系リリース情報をもとに整理。未確認点は `_UNDECIDED_` として記録              |
| 2   | 現行 OpenCode 設定と 2 系 CLI の互換性照合                              | DEV  | done | `agent-members.yaml`、`exec-defaults.yaml`、`.opencode/agents/`、`templates/opencode/` を照合      |
| 3   | 切り替え案・理由・変更対象ファイルの整理                                | DEV  | done | 「今は切り替えない」案と、切り替え時の変更対象ファイル一覧を作成。実機試行はオフライン制約で未実施 |

## 5. 対応結果

### 1. `@opencode/cli`（2 系）と `opencode-ai`（1 系）の関係と 2 系の変更点

- **関係**: 同一製品（OpenCode、`anomalyco/opencode`・旧 `sst/opencode`）のメジャーバージョン刷新に伴う npm パッケージ名変更であり、別製品ではない。
  - `opencode-ai`（1.19.x 系統）: 1 系 CLI 向けパッケージ。npm 上で正式な非推奨（deprecated）にはなっておらず、1 系利用者への意図しない破壊的更新を避けるため 1 系の保守系統として維持されている。
  - `@opencode/cli`（2.4.x 系統）: 2 系（OpenCode V2）の公式 CLI パッケージ。1 系からの自動アップグレードは行われず、`npm uninstall -g opencode-ai && npm install -g @opencode/cli`（または `opencode upgrade --major`）による明示的な移行が必要。
- **2 系で変わった主な点**:
  - **クライアント/サーバー構成への刷新**: 共有バックグラウンドサービスへ移行し、TUI・Web UI・Desktop が共通のバックグラウンドプロセスへ接続する。
  - **ローカル DB スキーマの非互換**: `~/.local/share/opencode/opencode.db` のスキーマが 2 系へ移行される。2 系で移行済みの DB を 1 系（`opencode-ai`）で開くと `Database is not empty and has no session table` エラーで失敗するため、同一データディレクトリ（本リポジトリでは named volume `specdojo-opencode-data`）での 1 系・2 系混在や単純な切り戻しは不可。
  - **権限設定の構造とツール名の変更**: 1 系のオブジェクト形式（`permission: { bash: { ... }, task: deny }`）から、2 系では順序付き配列形式（`permissions: [{ action, resource, effect }]`）へ刷新され、`bash` → `shell`、`task` → `subagent`、`write` / `patch` → `edit` 統合などの名称変更が入った。既存設定の自動正規化・互換解釈があると案内されている一方、旧形式のネストや boolean 指定で `Invalid input permission` の検証エラーとなる報告もある。
  - **TUI 設定ファイルの移行**: `tui.json` / `tui.jsonc` から `~/.config/opencode/cli.json` へ統合。
  - **プラグイン / SDK の刷新**: 1 系プラグインは非互換（`Plugin.define` へ変更）。SDK も `@opencode-ai/sdk` から `@opencode/client`・`@opencode/ai` へ移行（本リポジトリでは未使用）。
- **公式情報だけでは確かめられない点（`_UNDECIDED_`）**:
  - `_UNDECIDED_`: 本リポジトリの `.opencode/agents/*.md` が用いる詳細な `permission` 定義（`bash` のコマンド別グロブ許可リスト、`read` の `.env` / `secrets/**` 拒否、`edit` のパス別拒否、`external_directory: deny`、`question: deny`）が 2 系でエラーなく同等の安全境界として機能するか、あるいは `permissions` 配列＋`shell` / `subagent` 形式への書き換えが必須か。
  - `_UNDECIDED_`: `opencode run --agent {agent} --model {model}` へ標準入力（stdin）から plan を流し込む非対話実行時の細かな挙動（終了コード、stdout への進捗混在、`reasoningEffort` frontmatter フィールドの解釈、`OPENCODE_DISABLE_AUTO_UPDATE=1` の効き方）。
  - `_UNDECIDED_`: `opencode.json` のカスタム provider 設定（`npm: "@ai-sdk/openai-compatible"`、`options.baseURL`、`models.*.options.chat_template_kwargs` 等）が 2 系でそのまま Ollama / oMLX へ接続できるか。

### 2. 現行設定と 2 系 CLI の照合結果

対象とした現行設定:

- `.specdojo/agent-members.yaml`（`provider: opencode` の member 群: `gemma-executor` / `gemma-review-executor` / `gemma-reporter` / `gemma26-reporter` / `gemma26-translator` 等）
- `.specdojo/exec-defaults.yaml`（`providers.opencode.command_template`: `opencode run --agent {agent} --model {model}`）
- `.opencode/agents/*.md` および `opencode.json`
- 配布テンプレート `templates/opencode/opencode.json`、`templates/opencode/agents/*.md`（`opencode-executor.md`、`opencode-review-executor.md`、`opencode-reporter.md`、`specdojo-orchestrator.md`）

| 観点               | 現行の設定内容                                                                                                                | 2 系 CLI（`@opencode/cli`）との照合結果                                                                                                   | 判定          |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| 起動のオプション   | `opencode run --agent {agent} --model {model}` で起動し、plan を stdin から渡す（`exec-defaults.yaml`、`agent-members.yaml`） | `opencode run`、`--agent`、`--model <provider/model>`、パイプ経由の stdin 入力は 2 系でも継続。ただし stdin 単独実行の細部は実機未確認    | `_UNDECIDED_` |
| 設定のファイルの形 | `opencode.json`（`provider.ollama-local` に `npm: "@ai-sdk/openai-compatible"`、`options.baseURL`、`models`）と `AGENTS.md`   | `opencode.json`・`.opencode/agents/<name>.md`・`AGENTS.md` の配置は 2 系でも継続。カスタム provider 細部と `reasoningEffort` は実機未確認 | `_UNDECIDED_` |
| 権限の指定         | `.opencode/agents/*.md` と `templates/opencode/agents/*.md` の frontmatter で 1 系形式の `permission:`（`bash` / `task` 等）  | 2 系では `permissions` 配列と `shell` / `subagent` への変更があり、互換解釈で本リポジトリの厳格な拒否境界が維持されるか実機検証が必須     | `_UNDECIDED_` |
| 永続化・更新       | Dev Container で `~/.config/opencode`・`~/.local/share/opencode` を named volume 化し、`OPENCODE_DISABLE_AUTO_UPDATE=1` 設定  | 2 系は `~/.local/share/opencode/opencode.db` を移行するため、既存 volume を共有したまま 1 系へ戻せない点に注意が必要                      | 要注意        |

- **実機での `--version` と最小起動の試行**: 本実行環境はネットワーク遮断サンドボックスであり、さらにコマンド実行用のサンドボックス接続エラー（`connection reset by peer`）のため、`@opencode/cli` の導入および `--version`・最小起動の試行は実施できなかった（実機確認は未実施・`_UNDECIDED_`）。

### 3. 切り替え案と理由

- **案**: **今は切り替えない**（隔離環境での実機検証を済ませてから、別の項目で切り替える）
- **理由**:
  1. `.specdojo/exec-defaults.yaml` の `routing` で `gemma26-reporter`（`provider: opencode`）が現役の reporter として稼働しており、`opencode-ai`（1.19.x）は npm 上で非推奨化されておらず当面は安定稼働が見込める。
  2. 2 系では権限スキーマ（`permission` → `permissions` 配列、`bash` → `shell`、`task` → `subagent`）およびローカル DB（`opencode.db`）に非互換変更がある。実機で安全境界（`edit: deny`、`bash` 許可リスト、`.env` / `secrets/**` 読み取り拒否、`external_directory: deny`）と `opencode run` の stdin 実行・Ollama 接続を確かめる前にパッケージだけ切り替えると、reporter 停止や権限漏れ、DB 移行後の切り戻し不能のリスクが高い。
  3. 既存の `specdojo-opencode-data` volume を触らない隔離環境で `@opencode/cli` 2.4.x の `--version`・最小起動・agent 権限検証・Ollama 疎通を確認し、設定の互換性または書き換え範囲を確定したうえで切り替えるのが安全。

### 4. 切り替える場合に一緒に直すファイル

パッケージ名の切り替えに合わせて更新対象となるファイルは次のとおり。

| 区分                       | ファイル                                                                                | 修正内容                                                                                                                |
| -------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Dev Container の雛形       | `src/devcontainer/scaffold.ts`                                                          | `sudo npm install -g opencode-ai@latest` を `@opencode/cli@latest` へ変更し、直前のコメントを更新                       |
| 本リポジトリの初期化       | `.devcontainer/post-create.sh`                                                          | `sudo npm install -g opencode-ai@latest` を `@opencode/cli@latest` へ変更（既存コンテナ移行時は `opencode-ai` 削除も）  |
| テスト                     | `tests/src/devcontainer/scaffold.test.ts`                                               | `opencode-ai@latest` のアサーションを `@opencode/cli@latest` へ更新                                                     |
| 入門ガイドの前提の表       | `docs/ja/specdojo/guides/quick-start-guide.md`                                          | 「agent CLI の導入とログイン」表の `npm install -g opencode-ai` を `npm install -g @opencode/cli` へ更新                |
| 入門ガイドの前提の表（英） | `docs/en/specdojo/guides/quick-start-guide.md`                                          | 日本語版と同様に `npm install -g @opencode/cli` へ更新し、`translated_from` を同期                                      |
| 運用の手順書               | `docs/ja/product/090-operations/opr-agent-cli-update.md`                                | `opencode-ai@latest` を `@opencode/cli@latest` へ変更し、1 系→2 系移行時の `opencode-ai` 削除と volume 注意事項を追記   |
| doctor の案内              | `src/commands/doctor.ts`                                                                | 現状 `opencode --version` 検査のみでパッケージ名未記載（`hint` は Claude/Codex のみ例示）。変更不要だが例示追加なら更新 |
| 実機検証次第で見直す対象   | `.opencode/agents/*.md`、`templates/opencode/**`、`opencode.json`、`sysd-opencode-*` 等 | 2 系での `permissions` 配列・`shell` / `subagent` 記法や `reasoningEffort`、Ollama 接続に修正が要る場合のみ併せて更新   |

※ `tools/update-agent-clis.mjs` は `opencode upgrade` を呼び出しており、2 系導入後の挙動（npm global 導入時に自己更新できるか）も切り替え前の実機検証で確認する。

### CHANGELOG に書く事項

なし

### 6. オーケストレーターの確かめ（2026-12-04）

agy（`neon-executor`）が書いた外部の事実を、一次情報と npm で確かめた。

| 事実                  | 確かめた結果                                                                                                                                                               | 根拠                                   |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- |
| npm の版              | `@opencode/cli` は 2.4.4（リポジトリ `anomalyco/opencode`）、`opencode-ai` は 1.19.6 で、npm の deprecated の印は無い                                                      | `npm view`（2026-12-04）               |
| 公式手順の npm の導入 | `npm install -g @opencode/cli`。V2 の導入の経路（`/v2/install`、`opencode-v2` など）も並ぶ                                                                                 | <https://opencode.ai/docs/>            |
| 権限の書き方          | V2 は順序付きの `permissions` 配列で、`bash` は `shell`、`task` は `subagent`、`write`・`patch` は `edit` にまとめられた。ただし **V1 の設定の形は V2 でも引き続き使える** | <https://opencode.ai/docs/migrate-v1/> |
| ローカルの DB の移行  | 公式の移行の案内には `opencode.db` の記述が無く、確かめられなかった（agy の記述は未確認のまま）                                                                            | 同上                                   |

- agy の「2 系では権限の設定を書き換える必要がある」という趣旨の記述は、V1 の形が使えるため言い過ぎである。ただし、V2 の形へ移す場合と、V1 と V2 で同じ設定のファイルを読む点の注意は公式の案内のとおりである。
- 結論の「今は切り替えない（隔離した環境で確かめてから別の項目で切り替える）」は、DB の扱いが未確認で、prj-0001 の reporter（`gemma26-reporter`）が opencode で動いていることから、妥当とする。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[opr-agent-cli-update|運用手順: 外部エージェントCLI更新]]
- [[sysd-opencode-agent-settings|OpenCode エージェント設定（Ollama）]]
- [[tsd-ollama-opencode|Ollama の opencode 接続定義]]
- [[ifx-cmd-ai-provider-cli|AI provider CLI 非対話起動のコマンド連携仕様]]
