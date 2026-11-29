---
specdojo:
  id: prj-0001:pjr-m3g0-dist-hooks-and-ci
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-11-29T22:51:34Z"
  due_on: "2026-12-10"
---

# PJR-M3G0 配る lefthook に認証情報と登録簿の検査と pre-push を足し、GitHub Actions の workflow を選んで生成できるようにする

## 1. 概要

利用者のリポジトリに配る lefthook は pre-commit の一部だけで、実行記録の認証情報の検査・登録簿の専用ブランチの確かめ・pre-push の検査を配っていない。GitHub Actions の workflow も配っていない。これらを配る範囲に入れる

## 2. 入力

- indie の提起（2026-11-30）: git の workflow や lefthook.yaml は配布するものに入っていたか。入れた方がいいのでは
- オーケストレーターの確認（2026-11-30）: 配っているのは pre-commit の git-lock-warning・prettier・markdownlint・register-build（catalog があれば catalog-validate）と入口のスクリプトだけ。evidence-secret-scan・register-branch-guard・pre-push・GitHub Actions は配っていない
- オーケストレーターの推奨と indie の承認: lefthook には足し、main への push の拒否は選べる形にする。GitHub Actions は選んだ人だけに生成する。担当 DEV・期限 2026-12-10 は indie の指定

## 3. 完了条件

- `init --lefthook` と `config scaffold --lefthook` が生成する `lefthook.yml` の pre-commit に、実行記録の認証情報の検査（このリポジトリの `evidence-secret-scan` と同じもの）と、登録簿の専用ブランチに登録簿以外を入れない確かめ（このリポジトリの `register-branch-guard` と同じもの）を足す。
- 同じ `lefthook.yml` に pre-push を足し、実行記録の配置の検査と、登録簿の専用ブランチへの push の検査を流す。main への push を拒む検査は、既定では入れず、選んだときだけ入れる形にする。選び方（オプション名など）は executor が決める。
- 入口は依存なしで動く plain JS とし、配る pre-commit の入口（`specdojo-pre-commit.mjs`）の決まり（主の作業ツリーの道具を使う、判定できないときは流す）に合わせる。`sync` を使わない project では、専用ブランチの検査は何もしない。
- GitHub Actions の workflow は、選んだ人だけに生成する。生成の入口（例: `config scaffold --github-actions`）と中身（実行記録の配置の検査と認証情報の検査）を決めて実装する。登録簿の専用ブランチの push では動かさず、統合ブランチと PR で動かす（2026-11-30 の prj-0001 の判断と同じ）。既にある workflow は `--force` なしでは上書きしない。
- 単体テストまたは統合テストで、生成される `lefthook.yml` と workflow の中身、専用ブランチと通常のブランチでの hook の動き、既存のファイルを上書きしないことを確かめる。
- `npm pack` を空のリポジトリに入れて生成し、hook が動くことを確かめた手順と結果を個票の対応結果に書く。
- 設定ガイドとコマンドリファレンスの `init`・`config scaffold` の記述を直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・このリポジトリの `lefthook.yml`・`.github/workflows/` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
