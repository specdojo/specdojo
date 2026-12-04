---
specdojo:
  id: prj-0001:xer-pjr-zpt3-20261204t143602z-95439695
  type: exec-result
  task_id: PJR-ZPT3
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-ZPT3/20261204T143602Z-95439695/plan.md
  started_at: "2026-12-04T14:36:20.809Z"
  completed_at: "2026-12-04T14:47:54.975Z"
  agent: sol-executor
  block_reason: "parent validation failed: lint-md; rate limit fallback: sol-executor -> opus-executor at 2026-12-04T14:37:37.978Z"
---

# Edit Result

## 1. 実施内容

- markdownlint の独自ルール `MD062` (`no-trailing-attribute-braces`) を追加しました。
- このルールは、文書サイト（VitePress が既定の設定で組み込む `markdown-it-attrs`）が属性と誤認してビルドを失敗させる可能性がある、コードの書式の外にある行末の `{...}` を検出します。
- `lint:md` および `lint:md:changed` でこのルールが適用されることを確認しました。
- また、以前の個票 `PJR-03EC` で発生していた問題（行末の `{...}` が原因でビルドが止まる現象）を解消するため、該当する個票の記述をコードの書式（バッククォートによる囲み）に修正しました。
- リポジトリ全体で `MD062` によるエラーが検出されないことを確認し、単体テストの追加も完了しています。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/exec-operation-guide.md`: `MD062` ルールに関する記述を追加しました。
- `packages/docs-lint/bin/specdojo-docs-lint.js`: `specdojo-docs-lint` の実行に関連する変更を行いました。
- `src/exec/result-markdownlint.ts`: `result.md` の `markdownlint` 検査に関連するロジックを更新しました。
- `tests/src/exec/result-markdownlint.test.ts`: `result-markdownlint` の動作を検証するためのテストを追加しました。
- `packages/docs-lint/src/markdownlint-rule-no-trailing-attribute-braces.cjs`: `MD062` ルールの本体となる、行末の波括弧を検出するスクリプトを追加しました。
- `tests/packages/docs-lint/markdownlint-rule-no-trailing-attribute-braces.test.ts`: `MD062` ルールの動作を検証するためのテストを追加しました。

## 3. 申し送り

- 03EC の個票（`docs/ja/projects/prj-0001/controls/project-register/pjr-03ec-windows-unit-tests.md`）の表の 3 行を `MD062` に合わせてコードの書式に修正しました。別の項目の個票も変更しているため、統合の段で衝突や許可リストの問題が出ないか確認が必要です。もし統合の際に個票を `exec` ブランチへ `commit` しない運用であれば、この 3 行を登録簿の専用ブランチ側で修正する必要があります。修正しないと、統合後の `lint:md` で `MD062` が検出されます。
- `_ASSUMPTION_:` 登録簿の専用ブランチの `commit` は `--no-verify` を付けずに `pre-commit` の `markdown` hook を通るため、`MD062` によって個票も検査されます。ただし、専用 `worktree` が自身の `checkout` の `packages/docs-lint` を使用するかは未確認です。統合後に `MD062` が発生した場合は、`register branch-refresh` で作り直すことを検討してください。`lefthook.yml` には変更を加えていません。
- 03EC の個票（`docs/ja/projects/prj-0001/controls/project-register/pjr-03ec-windows-unit-tests.md`）の表の 3 行を MD062 に合わせてコードの書式にした。別の項目の個票を変えたため、統合の段で衝突や許可リストの問題が出ないかを確かめる。統合で個票を exec ブランチへ commit しない運用なら、この 3 行を登録簿の専用ブランチ側で直す。直さないと統合のあとの `lint:md` で MD062 が出る。
- `_ASSUMPTION_:` 登録簿の専用ブランチの commit は `--no-verify` を付けず pre-commit の markdown hook を通るため、MD062 で個票も見る。ただし専用 worktree が自分の checkout の `packages/docs-lint` を使うかは確かめていない。統合のあとで MD062 が流れるかを見て、古ければ `register branch-refresh` で作り直す。`lefthook.yml` は変えていない。
- CHANGELOG は変えていない。区分「追加」と行の文案は ZPT3 の個票の対応結果の「CHANGELOG に書く事項」に書いた。
- rate limit後に sol-executor から opus-executor へ切り替え、2026-12-04T14:37:37.978Z に再開

## 4. 進め方

markdownlint の独自ルール `MD062` を作成して導入し、文書サイトのビルドを壊す可能性のある記述（行末の `{...}`）を自動的に検出できるようにしました。あわせて、過去のトラブルの原因となった個票の記述を修正し、テストコードの拡充によってルールの正当性を担保しました。
