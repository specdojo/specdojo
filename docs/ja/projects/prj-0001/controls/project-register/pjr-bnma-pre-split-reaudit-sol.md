---
specdojo:
  id: prj-0001:pjr-bnma-pre-split-reaudit-sol
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-06T22:38:10Z"
  due_on: "2026-12-08"
  derived_from:
    - PJR-R2R4
    - PJR-6MVW
  depends_on:
    - PJR-AV74
    - PJR-8FC9
    - PJR-AR0N
    - PJR-GYVS
---

# PJR-BNMA 移す前に sol でもう一度監査する

## 1. 概要

specdojo-cli・specdojo-specdojo・specdojo-vscode へ移す直前に、PJR-R2R4 とは別のモデル（sol、codex）でもう一度監査する。R2R4 の後に入った記録の移行・`lib/` への移動・`src/commands` の整理・archive から trash への移動と、B1〜B4（PJR-AV74・PJR-8FC9・PJR-AR0N・PJR-GYVS）の後の最終の形を対象にする。

## 2. 入力

- 利用者が 2026-12-07 に、Fable（PJR-6MVW）と並べて sol でも監査することを承認した（案 A: 別々の todo、担当 DEV・期限 12/8、実行は sol-executor）
- PJR-6MVW の結果は読まずに、独立して監査する。2 件の指摘の突き合わせはオーケストレーターが行う

## 3. 完了条件

1. PJR-R2R4 の対応結果にある 46 件の指摘それぞれについて、今の develop の実物（ファイル・コード・設定）で、直った・移すときの手順に入った・未対応のどれかを判定し、根拠のパスを添えて表にする。
2. 記録の置き場と名前（`execution/runs/`・`exec/events/`・`exec/stops/`・`exec/trials/`・`reports/`・`watch/events/`・`trash/`）が、関係するガイド（実行記録・event の版・文書の構成）の規則に合っているかを、各置き場から抜き出した実物で確かめる。合わないものは件数と例を書く。
3. ソースコード・テスト・文書・設定が、規則にない置き場や名前になっていないかを、ディレクトリの一覧から確かめる（R2R4 の観点に加え、`lib/`・`src/<機能>/`・`tests/repo/` など今回変わった置き場を含める）。
4. 3 つのリポジトリの試し（2026-12-07、オーケストレーターが B1〜B4・PJR-T9ZS の統合の後の develop で手元だけで流したもの）の結果を材料に、分けた後に壊れる箇所が残っていないかを確かめる。結果は次のとおりで、試しを自分で流す必要はない。振り分けは `specdojo-cli` = `docs/ja/projects`・`packages/vscode-specdojo`・`tests/packages/vscode-specdojo` 以外、`specdojo-specdojo` = `docs/ja/projects`・`.specdojo`・`CLAUDE.md`・`AGENTS.md`、`specdojo-vscode` = `packages/vscode-specdojo`。`specdojo-cli` には `tests/fixtures/project-docs/specdojo-cli.config.json`（`projects: {}`）と `locales` だけの `index-config.yaml` を当て、root の `tsconfig.json` から拡張の参照を外した。`specdojo-cli` は npm ci・build・typecheck・lint:ts・test:unit・test:integration・test:docs・validate:schema・npm pack・docs:build がすべて通り、テストの後に残るファイルは 0 件。`specdojo-specdojo` は `exec validate --records-only`・`register build`・`index build` が通り、`exec status` は試しに remote が無いため止まった。`specdojo-vscode` は npm ci・compile・vsce package が通った。照合は元の追跡ファイル 28,974 件に対し 3 つの合計 28,980 件（`.specdojo`・`CLAUDE.md`・`AGENTS.md` の重なり）。
5. R2R4 に無かった新しい観点（例: 公開する package の中身、秘密や個人の情報の混入、リンクの切れ、英語版の構造、CI の前提）で漏れを探す。
6. 指摘ごとに、重さ（高・中・低）と時期（移す前・移すとき・移した後）と対応案を書き、既存の項目（PJR-S3PZ など）で扱われるものはその ID を書く。
7. 結果は個票の対応結果に書く。成果物・コード・設定は変えない（監査だけ）。`npm run lint:md` が通る。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
