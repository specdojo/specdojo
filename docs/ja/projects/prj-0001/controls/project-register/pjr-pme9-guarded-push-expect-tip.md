---
specdojo:
  id: prj-0001:pjr-pme9-guarded-push-expect-tip
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-02T11:56:43Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T21:05:56Z"
  conclusion: guarded-push に --expect を足し、dry-run が先端の sha を出し、確かめた sha をそのまま送るようにした。2026-12-03 の push（636e48077e..68efc49e2e）で --expect を付けて送れることを確かめた
---

# PJR-PME9 guarded-push に送ってよい先端を指定するオプションを足す

## 1. 概要

guarded-push は実行した時点の先端を送るため、dry-run と承認の後に run の統合が commit されると、承認していない commit まで送る。送ってよい先端を指定し、違えば送らずに止まるオプションを足す

## 2. 入力

- 2026-12-02 に、承認した範囲（4dd90bf7bd..074699828c の 43 件）を確かめた直後に EKEJ・ABQ3 の統合が develop に commit され、guarded-push が 636e48077e まで 54 件を送った（確かめる前の 11 件を含む）

## 3. 完了条件

- `src/commands/guarded-push.ts` に、送ってよい先端の commit を指定するオプション（名前は実装で決める。例 `--expect <sha>`）を足す。指定した値と、送る直前のローカルのブランチの先端が一致しないときは、送らずに終了コード 1 で止まり、指定した値と今の先端と、その間の commit の件数を出す。
- 先端の確かめと送信の間に先端が動かないように、確かめは lifecycle の枠（今の guarded-push が取るロック）の中で行い、push には確かめた commit をそのまま渡す（ブランチ名ではなく、確かめた sha を送る）。
- `--dry-run` の出力に、そのまま `--expect` に渡せる先端の sha を出す。
- オプションを付けない場合の動きは今のまま変えない。
- 単体テストまたは統合テストで、一致するときに送ること、一致しないときに送らずに止まること、dry-run が先端の sha を出すことを確かめる。
- コマンドリファレンスの `guarded-push` の説明と、オーケストレーターの指示の push の手順の案（dry-run の sha を `--expect` に渡す）を書く。オーケストレーターの指示（`.agents/` など）は保護された設定のため変えず、案を個票の対応結果に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                         | 担当 | 状態 | メモ                                                                   |
| --- | ---------------------------- | ---- | ---- | ---------------------------------------------------------------------- |
| 1   | 先端の指定・照合と表示を追加 | DEV  | done | `--expect` をロック内で照合し、dry-run にコピー用の `Tip:` を追加      |
| 2   | 単体・統合テストを追加       | DEV  | done | 一致・不一致・待機中の統合・SHA 固定・dry-run・不正入力を検証する      |
| 3   | 利用説明と指示の改訂案を書く | DEV  | done | コマンドリファレンスを更新。保護された指示の改訂案と公開時の文案は下記 |
| 4   | 整形と executor の検査       | DEV  | done | 結果は 5.3 節。指定された親検証と追加テストの実行は runner が担当      |

## 5. 対応結果

### 5.1. 実装と判断

- `src/commands/guarded-push.ts` に `--expect <sha>` を追加した。dry-run の `Tip:` をそのまま使えるよう、完全な小文字 SHA（40 / 64 桁）だけを受け付ける。省略時は従来どおり実行時の先端を送る。
- lifecycle ロックを取得してから対象ブランチの先端と照合する。不一致は指定値・現在値・commit の対称差の件数を示して終了コード 1 となり、remote の検査や push を起動しない。指定 commit がローカルにない場合や commit 以外の object の場合は件数を算出不能と表示して停止する。照合後の送信は既存の SHA 固定を維持する。
- 単体テストに不正な指定値の拒否、統合テストに新規・既存ブランチの一致、dry-run の SHA の再利用、不一致時の未送信、分岐した履歴の件数、ロック待機中の先端変更と CLI の終了コード 1、照合後に先端が変わっても SHA を固定する検証を追加した。

### 5.2. オーケストレーターの指示の改訂案（未反映）

対象は `.agents/specdojo-orchestrator.agent.md` の push 手順と、`AGENTS.md`・`CLAUDE.md`・`.opencode/AGENTS.md`・`.github/copilot-instructions.md` の Safety 相当箇所および配布原本。保護された指示は今回変更していない。利用者の承認後にオーケストレーターが次の文案を反映し、SSOT のラッパーを同期する。

> push の前に `guarded-push --project <id> [--branch <branch>] [--remote <name>] --dry-run` でブランチ・remote・commit の範囲と件数および `Tip:` の SHA を提示する。送るたびに承認を得て、同じ project・branch・remote に `--expect <提示した SHA>` を付けて実行する。不一致で止まった場合は dry-run で範囲を示し直し、再承認を得る。承認なしに `--expect` の値を更新・省略して再実行しない。直接の `git push` と executor・reporter によるこの入口の使用は禁止を維持する。

本体 checkout での起動は運用メモの `npm start -- guarded-push ...`、利用リポジトリでの起動は `npx specdojo guarded-push ...` に合わせる。

### 5.3. 検証結果

- 変更した 5 ファイルの Prettier 整形、2 文書の markdownlint、`npm run validate:history-links`、カタログ検証、register build、変更ファイルの秘密情報スキャン（検出 0 件）、`git diff --check` が成功した。カタログ検証には変更対象外の参照・未作成文書等の警告があるがエラーはない。カタログ検証と register build はプロセス内で `dotenv.config` を無効化し、`.env` を読まずに実行した。YAML の変更はなく、`npm run validate:schema:file` は非適用。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` および統合テスト等の指定済み親検証は runner が実施する。追加したテストも親検証で実行し、その evidence を検証結果の正本とする。

### 5.4. CHANGELOG に書く事項

- 区分: Added
- 行の文案: `guarded-push --expect <sha>` で承認した先端を指定できるようにしました。dry-run の `Tip:` の SHA と実行時の先端が異なる場合は、差分件数を示して送信を停止します。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]
- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]
- [[prj-0001:pjr-gdmb-guarded-push-entry|PJR-GDMB guarded-push の導入]]
