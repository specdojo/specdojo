---
specdojo:
  id: prj-0002:pjr-vjk8-migrate-run-records-intake
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: handoff
  item_status: done
  priority: medium
  registered_at: "2026-12-05T13:06:19Z"
  completed_at: "2026-12-05T13:42:19Z"
  conclusion: 移行のスクリプトで古い置き場の記録 165 ファイルを今の置き場へ移した（7ebb4fdd00）。plan のない PJR-G4QN の result 1 件は、スクリプトが dry-run では移せないと示しながら実際には移し、records-only の検査で止まったため古い置き場に戻した
  derived_from:
    - prj-0001:PJR-WG00
---

# PJR-VJK8 古い置き場の実行記録 166 ファイルを、移行のスクリプトで今の置き場へ移す

## 1. 引き継ぎ元と先

prj-0001:PJR-WG00 で、古い置き場（execution/exec/plans・results・evidence）の実行記録を今の置き場（execution/runs/）へ git mv する dist/migrations/migrate-run-records.js を用意した。prj-0002 に残る 166 ファイルを、--dry-run で確かめてから移す

## 2. 入力

- prj-0001 の判断（2026-12-05）: 古い置き場の記録は specdojo のコマンドにせず、別のスクリプト（dist/migrations/migrate-run-records.js）で移す。各 project のオーケストレーターが自分の project で流す
- prj-0001 のオーケストレーターの確認（2026-12-05）: prj-0002 の作業ツリーで、prj-0001 の develop（1ba752cc68 で push 済み）を build した dist から node `<prj-0001 の作業ツリー>`/dist/migrations/migrate-run-records.js --project prj-0002 --dry-run を流し、最後まで通った（移す 166・参照の更新 93・移せない 1。作業ツリーは変わらない）。移せない 1 件は plan の無い pjr-g4qn-20261011T082829Z-0c63 で、扱いは prj-0001 の plan-result-lifecycle-guide に書いてある
- 流し方: リリース（v0.13.1 以降）を待つなら、main を取り込んだ後に node `node_modules/specdojo/dist/migrations/migrate-run-records.js` --project prj-0002 --dry-run。待たないなら、prj-0001 の作業ツリーで npm run build した dist を、prj-0002 の作業ツリーを cwd にして上と同じ引数で流す。--dry-run の一覧を確かめてから --dry-run を外して流すと git mv で index に載る（commit はしない）ので、中身を確かめて commit する
- 移した後に確かめること: exec validate --project prj-0002 --records-only が通り、exec status や dashboard に古い履歴が出ること。PJR-JJ3G（FWBW の直しの取り込み）を先に済ませておくと、push の検査で止まらない

## 3. 有効な承認の範囲

_TODO_: 夜の間に close してよい条件、使わない agent など、引き継ぎ先が従う承認の範囲を記載する。長く効くものは playbook や個票の入力へ移す。ない場合は `-` とする。

## 4. 進行中

_TODO_: 流している列・run、review・waiting の項目を、登録簿と `exec status` から組み立てて記載する。ない場合は `-` とする。

## 5. 判断待ち

_TODO_: 利用者の返事を待っている `question` や項目への参照だけを記載する。待っていることは `question` として別に起票する。ない場合は `-` とする。

## 6. 注意点

_TODO_: 会話の中で気づいたことを記載する。決まりになるものは playbook へ移す。ない場合は `-` とする。

## 7. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
