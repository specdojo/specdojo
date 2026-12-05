---
specdojo:
  id: prj-0001:pjr-c67r-merge-exec-scaffold-into-config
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
  registered_at: "2026-12-03T21:45:07Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-03T23:43:24Z"
  conclusion: config scaffold に --viewpoints を足し、provider を省いたときのレビュー観点の雛形の作成を移した。exec scaffold は受け付けたまま、移し先の config scaffold の指定を示す非推奨の警告を出す。--force・--dry-run の違い（exec scaffold の provider 省略時は --dry-run を無視して書き込む従来の動き）は個票に表で残した。ガイド・リファレンス・配る雛形の README の案内を config scaffold に替えた
  derived_from:
    - PJR-DWN5
---

# PJR-C67R exec scaffold の provider の設定を config scaffold にまとめる（DWN5 の C1）

## 1. 概要

`exec scaffold` の働きを `config scaffold` へまとめ、`exec scaffold` を非推奨の互換入口にする。DWN5 の調べで、provider の配置は両入口が同じ処理を呼び、レビュー観点の雛形の作成だけが `config scaffold` に代わりのないことが分かったため。

## 2. 入力

- 利用者の判断（2026-12-04）: DWN5 の整理の案のうち、影響の小さい O1・O2・C1・C3 から 1 件ずつ todo にして流す
- DWN5 の調べ: exec scaffold と config scaffold --provider は同じ runProviderScaffold を呼ぶ。provider を省いたレビュー観点の雛形の作成は config scaffold に今は代わりがない

## 3. 完了条件

- `exec scaffold` の働きを、`config scaffold` で同じ結果になる指定へ移せるようにする。provider を省いたときのレビュー観点の雛形の作成は、`config scaffold` に明示の指定を足して移す。足す指定の名前は既存の `config scaffold` の指定の付け方に合わせ、決めた名前と理由を個票の対応結果に書く。
- `exec scaffold` は受け付けたまま、移し先の `config scaffold` の指定を示す非推奨の警告を出す。`--force`・`--dry-run` の扱いが両者で違う場合は、違いを個票の対応結果に表で書き、同じと思い込んで置き換えない。
- 利用者向けの文書（exec 設定ガイド・コマンドリファレンス・配るオーケストレーターの本文と skill）の案内を `config scaffold` に置き換える。
- 単体テストで、`config scaffold` の新しい指定が `exec scaffold` と同じファイルを作ることと、`exec scaffold` の警告を確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。保護された設定を変える必要があれば、案を個票の対応結果に書く。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                  | 担当         | 状態 | メモ                                                                                                  |
| --- | ----------------------------------------------------- | ------------ | ---- | ----------------------------------------------------------------------------------------------------- |
| 1   | `config scaffold --viewpoints` と互換入口の警告を実装 | DEV          | done | 観点雛形の生成・project 選択を共有し、旧入口の挙動を維持                                              |
| 2   | 利用者向けの案内を更新                                | DEV          | done | ガイド・リファレンス・provider README・関連設計を更新。本文・skill は既に新入口を案内                 |
| 3   | 回帰テストを追加                                      | DEV          | done | ファイル一致・警告・force・dry-run を追加。単体テストの実行は親 runner の担当                         |
| 4   | 整形・補助検査                                        | DEV          | done | 2 回目の run で build・変更ファイルの整形と markdownlint・全体の履歴リンク検査が成功                  |
| 5   | 統合後の PJR-JSEY 動作確認                            | orchestrator | open | 実 agent と統合後の本体が必要なため executor では実行できない。運用メモ第 6.1 節に従い close 前に確認 |

## 5. 対応結果

### 実施内容

- 新指定は `--viewpoints` とした。既存の `--workspace`・`--lefthook`・`--github-actions`・`--slidev` と同じく、生成対象を名詞のフラグで明示する方式に合わせた。`--provider` と併用できる。
- `src/shared/viewpoints-scaffold.ts` へ project 選択と生成処理を集約した。`--project`、`SPECDOJO_PROJECT`、`current_project`、先頭 project の順の選択と、`viewpoints_path` 未設定時の共通観点へのフォールバックを維持した。
- `exec scaffold` は標準エラー出力へ非推奨警告と指定に応じた移行先を出す。provider の配置処理は従来と同じ `runProviderScaffold` を使う。
- exec 設定・運用・review ガイド、コマンド・設定リファレンス、CLI 仕様・Codex 設定設計、Claude・OpenCode の README を更新した。
- 配布するオーケストレーター本文と provider ごとの写し、onboarding skill には `exec scaffold` の案内がなく、変更不要だった。保護された設定の変更案はない。
- `src/review/plan.ts` の `commonViewpointsPath`・`buildViewpointsOverlay`・`scaffoldViewpoints`・`COMMON_VIEWPOINTS_ID` は `src/shared/viewpoints-scaffold.ts` へ移し、従来の import 先から再 export した。`src/shared/` は他機能を import できないため、`config scaffold` から使えるように shared へ置いた。

### オプションの対応

| 対象                                      | `--force`（両入口）                                  | `exec scaffold` の `--dry-run`               | 移行先の `config scaffold` の `--dry-run` |
| ----------------------------------------- | ---------------------------------------------------- | -------------------------------------------- | ----------------------------------------- |
| `--provider <name>` → `--provider <name>` | 同名の配布ファイルを上書き。既存の npm script は保持 | 書き込まない                                 | 書き込まない                              |
| provider 省略 → `--viewpoints`            | 設定されたレビュー観点ファイルを差分雛形で上書き     | 従来どおり無視し、書き込む。この差も警告する | ディレクトリもファイルも書き込まない      |

`--force` なしでは両入口とも既存ファイルを保持する。`viewpoints_path` 未設定時にはどちらもファイルを生成しない。

### 検証と申し送り

- `tests/src/shared/viewpoints-scaffold.test.ts` に、新旧入口の生成ファイル一致、4 provider の一致、非推奨警告、既存ファイル保持・上書き・dry-run、`exec scaffold` の dry-run の差の警告、`viewpoints_path` 未設定時に書き込まないこと、不明 project のエラーの検査を追加した。既存の exec 観点テストにも警告の確認を追加した。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・Markdown 全体の lint を含む親検証は executor 内では重複実行せず、親 runner の結果を正とする。executor の整形・補助検査結果は evidence に記録する。
- executor で `npm run build`、変更ファイルの prettier と markdownlint、`npm run validate:history-links`、関連テストファイルの vitest 個別実行が成功した。
- 1 回目の run は、全体の `npm run validate:history-links` が別 run（PJR-G6Y7）の result のリンクで失敗して止まり、実装の変更は worktree に残らなかった。2 回目の run（20261203T233324Z-2618c089）で上記の実装・文書・テストを作り直した。全体の履歴リンク検査は 2 回目の run で成功した。
- 統合後は orchestrator が本体で `npm run build` を行い、運用メモ第 6.1 節の `npm start -- exec smoke --project prj-0001 --register PJR-JSEY --targets PJR-C67R --executor-by claude-executor --reporter-by gemma26-reporter` を実行してから close する。実 agent 起動を伴うため executor の sandbox では実行していない。

### CHANGELOG に書く事項

- 区分: Added。文案: `config scaffold --viewpoints` でレビュー観点のプロジェクト差分を生成できるようにした。`--dry-run` に対応する。
- 区分: Deprecated。文案: `exec scaffold` を非推奨とし、provider 指定時は `config scaffold --provider <name>`、省略時は `config scaffold --viewpoints` への移行を警告する。旧入口の動作は維持する。

## 6. 関連ドキュメント

- 根拠: [[prj-0001:pjr-dwn5-prune-commands-approaches|PJR-DWN5]]
- 影響先: [[specdojo:command-reference|コマンドリファレンス]]、[[specdojo:exec-config-guide|exec設定ガイド]]、[[specdojo:review-guide|レビューガイド]]
