---
specdojo:
  id: prj-0001:pjr-268c-update-review-hooks-workflows-devcontainer
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T11:35:43Z"
  due_on: "2026-12-10"
---

# PJR-268C specdojo update が lefthook・workflow・devcontainer の配布物も見るようにする

## 1. 概要

update は agent の定義と skill しか新しい版と比べないため、配った lefthook.yml・GitHub の workflow・devcontainer のファイルの更新が既存の利用者に届かない。これらも比べて示し、書き換えを尋ねる。

## 2. 入力

- v0.12.0 では M3G0 で配る lefthook.yml と workflow が変わる。今の update は CHANGELOG の該当行を示すだけで、既存の利用者に新しい検査が入らない（2026-12-01 の確認）。
- v0.12.0 に入れる（2026-12-01 の利用者の判断）。

## 3. 完了条件

- `specdojo update` が、provider の配布物（agent の定義と skill）に加えて、`init` と `config scaffold` で配った `lefthook.yml`・GitHub の workflow・devcontainer のファイル（`devcontainer.json`・`post-create.sh` など）を、新しい版の原本と比べて示すようにする。
- 違うファイルは、provider の配布物と同じく、手で直していないもの（今の版の原本のまま）と手で直したものを分けて示し、書き換えるかを尋ねる。手で直したものは尋ねずに上書きしない。`--dry-run` と `--no-interactive` では一覧を示すだけにする。
- 原本が利用リポジトリの設定（project ID、provider、preset、`sync` の有無など）から生成されるファイルは、今の設定で原本を作ってから比べる。生成の条件が分からないものは比べずに、その旨を示す。
- 単体テストで、変わっていない・手で直していない・手で直した・無いの 4 つの場合を確かめる。空のリポジトリで前の版の配布物を置き、`update --dry-run` で一覧に出ることを確かめる。
- `update` の動きを書いたガイドとコマンドリファレンスを直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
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
