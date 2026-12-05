---
specdojo:
  id: prj-0001:pjr-ss31-external-register-add-batch
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T04:52:17Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T05:00:06Z"
  conclusion: 外部の project への register add --batch で、呼び出し元が YAML を検証し、各項目の from・depends_on の別名を書き換えた一時ファイルを相手の CLI の --batch に渡すようにした。--type・--title の無い単体の起票と、不正な batch・古い相手の CLI は、相手を起動する前に誤りで止める。コマンドリファレンスに --batch の扱いを書いた
---

# PJR-SS31 外部の project への register add --batch が type を渡さず pjr-undefined-template で落ちる

## 1. 課題内容

register add --project `<外部の project>` --batch を使うと、外部の project への委譲が --batch の中身を渡さず、type が undefined のまま相手の CLI が起動されて pjr-undefined-template.md が見つからないとして落ちる

## 2. 入力

- 利用者の判断（2026-12-05）: 外部の project への --batch の委譲の不具合を起票する。担当は DEV、期限は 12/17
- 再現（2026-12-05、オーケストレーター）: prj-0001 の作業ツリーで npx specdojo register add --project prj-0002 --batch `<YAML>` --commit を流すと「Template not found: pjr-undefined-template.md」で落ちた。同じ内容を --type などのフラグで 1 件ずつ渡すと起票できた（prj-0002:PJR-F7HY）
- 原因の見立て: src/register/external-project.ts の buildExternalRegisterAddArgs は opts.type・title などの個々のフラグだけから相手の CLI の引数を組み立て、--batch を扱わない。--batch のときは opts.type が undefined のまま --type に渡る

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

外部の project への委譲で `--batch` を扱えるようにするか、扱わないなら起票の前に明確な誤りで止める。

完了条件:

- 外部の project への `register add --batch` で、YAML の全項目が相手の project に起票される。項目ごとの `--from`・`--depends-on` の別名の書き換え（`rewriteExternalDerivedFrom`）、`-m` の `{id}` の置き換え、`--commit` の扱いが、1 件ずつのフラグの起票と同じになる。実装の方法（YAML を相手に渡して相手の CLI で `--batch` を流す、または 1 件ずつ委譲する）を選び、理由を個票の対応結果に書く。
- `--batch` と個々のフラグ（`--type` など）を同時に指定した場合など、委譲できない組み合わせは、相手の CLI を起動する前に、何が足りないかを示す誤りで止める。type が無いまま相手へ渡さない。
- 単体テストで、委譲の引数の組み立て（`--batch` のとき・個々のフラグのとき・誤りのとき）を確かめる。実際に 2 つのリポジトリで起票を確かめる場合は統合テストにする。
- コマンドリファレンスの `register add` の外部の project の説明に、`--batch` の扱いを書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

外部 project への batch は呼び出し元で YAML を検証し、各項目の `from`・`depends_on` の別名を書き換えた一時ファイルを相手の CLI に渡す。一括委譲を選んだ理由は、相手側の全件検証と 1 件の commit、`-m` の `{id}` 置換を維持するため。一時ファイルは実行後に削除する。batch を扱えない 0.12.0 未満の相手、必須項目の欠落、単体フラグとの併用はエラーで止める。単体テストに引数、参照の書き換え、入力エラーと版の検査を追加した。親 runner が型検査・lint・単体テストなどを実行する。

### CHANGELOG に書く事項

- Fixed: 外部 project への `register add --batch` で全項目を一括起票できるようにしました（PJR-SS31）。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
