---
specdojo:
  id: prj-0001:pjr-qkzt-stale-index-after-parent-validation-failure
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-05T13:09:35Z"
  due_on: "2026-12-17"
  derived_from:
    - PJR-WG00
    - PJR-5KRY
---

# PJR-QKZT 親の検証で止まった run の後、統合先の index に整形する前の実行記録が残り、次の run と登録簿の取り込みが止まる

## 1. 課題内容

親の検証で run が止まった後、統合先（本体の作業ツリー）の index に、commit の hook で整形する前の evidence.json が残り、HEAD と作業ツリー（整形後で同じ中身）と食い違う。残ると次の exec run と register branch-merge が「Register merge requires no staged changes」で始まる前に止まる

## 2. 入力

- 利用者の判断（2026-12-05）: runner が統合先の index に古い実行記録を残す件を issue として起票する。担当は DEV、期限は 12/17
- オーケストレーターの観測（2026-12-05）: PJR-WG00（2 回目）と PJR-5KRY（1 回目）が親の検証で止まった後、本体の作業ツリーの git status が MM（index と作業ツリーの両方が HEAD と違う）になった。5KRY では、HEAD と作業ツリーの execution/runs/register/PJR-5KRY/20261205T125522Z-2d168906/evidence.json は整形後の同じ中身（`selected_tests` の配列が 1 行）で、index だけが整形前の中身（配列が複数行）だった
- 影響: 残っている間、次の exec run（PJR-NE6A・PJR-5KRY の再開）が「register branch merge failed before resume: Register merge requires no staged changes」で始まる前に止まり、register branch-merge も同じ理由で止まった。オーケストレーターが specdojo git -- restore --staged で index を HEAD に戻して片付けた
- 見立て（確かめていない）: runner が実行記録を commit するとき、pre-commit の整形（lefthook の format・markdown の `stage_fixed`）が commit には反映されるが、その後の何かの処理で index に整形前の中身が戻る。WG00 の件は lefthook.yml の format の起動を hook-tool に替える前（PJR-4J1Y の反映の前）に起きたため、その変更が原因ではない

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                     |
| -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 原因     | 未確定。親の検証で止まった後の実行記録の commit と、commit の hook の整形（`stage_fixed`）の組み合わせで index に整形前の中身が残る見込み                                |
| 対応策   | 統合テストで再現して原因を決め、止まった後に統合先の index が HEAD と食い違わないよう直す。残っていても次の run と登録簿の取り込みが片付けるか、片付け方を案内して止まる |
| 依存事項 | なし                                                                                                                                                                     |
| 完了条件 | 下の一覧                                                                                                                                                                 |

完了条件:

- 実際の Git と lefthook（または同じ働きの pre-commit の整形）を使う統合テストで、親の検証で止まった run の後に統合先の index に整形前の実行記録が残る現象を再現し、原因（どの処理が index に何を書くか）を個票の対応結果に書く。再現できない場合は、試した条件と結果を書いて止まる。
- 親の検証で止まった後も、統合先の index が HEAD（または作業ツリー）と食い違わないよう直す。runner が書いた実行記録だけを対象にし、利用者が index に載せた変更には触れない。
- それでも食い違いが残っている場合、次の `exec run --register` と `register branch-merge` は、runner が書いた実行記録の食い違いだけなら自分で片付けて進み、それ以外の index の変更があれば、対象のファイルと片付け方（`specdojo git -- restore --staged <path>` など）を示して止まる。
- 上の動きを統合テストで確かめる。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
