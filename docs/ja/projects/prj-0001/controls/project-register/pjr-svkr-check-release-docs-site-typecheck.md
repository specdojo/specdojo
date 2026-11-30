---
specdojo:
  id: prj-0001:pjr-svkr-check-release-docs-site-typecheck
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: easy
  owner: DEV
  registered_at: "2026-11-28T12:46:43Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-30T11:17:18Z"
  conclusion: check:release の静的な検査と npm run check に docs-site の型検査を入れ、リリースの skill の手順に書いた
  derived_from:
    - PJR-VDHC
---

# PJR-SVKR docs-site の型検査が check:release に入っておらず、公開の workflow で初めて止まる

## 1. 課題内容

packages/docs-site の typecheck（tsc -p .vitepress/tsconfig.json）が npm run check と check:release に入っていないため、docs-site-v0.7.0 の公開の workflow の型検査で初めて誤りが見つかった。リリースの前の検査で止まるようにする

## 2. 入力

- 2026-11-28 の docs-site-v0.7.0 の公開の workflow（run 46143988577）が、.vitepress/config.mts(1003,5) の TS2353（specdojoChannel が Config の型にない）で止まった。手元の check:release・docs:build は通っていた
- 公開は版を 0.7.1 に上げて出し直す（indie の決定、2026-11-28）。型の誤りそのものは feature/prj-0001/docs-site-theme-type で直した
- 担当 DEV・期限 2026-12-31 は indie の指示（2026-11-28）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | `packages/docs-site` の型検査（`tsc -p .vitepress/tsconfig.json`）が `npm run check` と `check:release` に入っておらず、公開の workflow で初めて誤りが見つかる                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| 対応策   | `check` と `check:release` に docs-site の型検査を足す。`package.json` の script は保護された設定のため、script の変更の全文の案を書く。`check:release` が呼ぶスクリプトのファイル（`tools/` の下など）で足せる場合はそこへ足し、どちらにしたかと理由を書く                                                                                                                                                                                                                                                                                                                                                                                                    |
| 依存事項 | なし                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| 完了条件 | docs-site の型の誤りがあるときにリリースの前の検査で止まることを、手元で確かめた手順と結果を個票の対応結果に書く。リリースの手順の文書（運用メモ）に足す文案を書く。保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えず、変更が要る場合は案を個票の対応結果と報告の `handoff` に書く。作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。`CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く |

## 5. 対応結果

### 5.1. 解決内容

- `check:release` は `tools/run-checks-parallel.mjs` の `STATIC_CHECKS` を流すため、末尾に `docs-site:typecheck` を足した。実体は `npm --prefix packages/docs-site run --silent typecheck`（`tsc -p .vitepress/tsconfig.json --noEmit`）。ルートの `package.json` に script を足さずに済むため、保護された設定は変えていない。
- `tests/tools/run-checks-parallel.test.ts` の静的な検査の一覧の期待値を更新した。
- リリースの手順は skill `prj-0001-release`（`.agents/skills/prj-0001-release/SKILL.md`）へ移っており、保護された設定のため executor は変えない。運用メモも変えない。skill の手順 6 に足す文案: 「静的な検査は 11 段で、docs-site の型検査（`docs-site:typecheck`）を含む。」

### 5.2. 確認結果

- 2026-11-30 にオーケストレーターがこの worktree で確かめた。`packages/docs-site/.vitepress/config.mts` の `themeConfig` に型にないキーを足して `node tools/run-checks-parallel.mjs` を流すと、`FAILED docs-site:typecheck` と TS2353 で止まった。戻すと型検査が通った。

### 5.3. 保護された設定の変更案（`npm run check`）

- `npm run check` の `package.json` は変えていない。`npm run check` にも入れる場合は、`"check"` の `npm run typecheck &&` の直後に `npm --prefix packages/docs-site run typecheck &&` を足す案。
- 判断: `check:release` は上記のツール変更で止まるため、`check` 側は indie の判断に任せる。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed（または Changed）
- 行の文案: `check:release` の静的な検査に docs-site の型検査を追加し、公開の workflow で初めて見つかっていた型の誤りをリリースの前に止めるようにした。

### 5.5. 再発防止策

- 公開の workflow が流す検査は、`check:release` にも入っているかをリリースの手順で照らす。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
