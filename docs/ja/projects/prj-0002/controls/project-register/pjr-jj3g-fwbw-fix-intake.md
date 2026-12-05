---
specdojo:
  id: prj-0002:pjr-jj3g-fwbw-fix-intake
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: handoff
  item_status: done
  priority: high
  registered_at: "2026-12-05T11:11:08Z"
  completed_at: "2026-12-05T13:33:21Z"
  conclusion: パスを限らず prj-0001 の develop をまるごと取り込み（9bcfde7a28）、FWBW の直しを受け取った。records-only の検査は通った
  derived_from:
    - prj-0001:PJR-FWBW
---

# PJR-JJ3G prj-0001 の FWBW の直しを取り込んで develop の push を通す

## 1. 引き継ぎ元と先

prj-0001:PJR-FWBW で止まった run の記録を受け入れる直しが prj-0001 の develop に入った（515754f46e）。リリースを待たずに、src・tests・文書の 6 つのパスだけを prj-0002 の develop に取り込み、pre-push の検査を通して develop を push する

## 2. 入力

- 利用者の判断（2026-12-05）: FWBW の直しはリリース（v0.13.1）を待たずに prj-0002 へ取り込む。prj-0002 の develop への取り込みは prj-0002 のオーケストレーターが行う
- 取り込むパス（commit 515754f46e。commit をまるごと cherry-pick すると prj-0001 の実行記録まで入るため、パスを限って取り込む）: src/exec/validate-records.ts・src/exec/validate-records-commit.ts・tests/src/exec/validate-records.test.ts・tests/src/exec/validate-records-commit.integration.test.ts・docs/ja/specdojo/references/command-reference.md・docs/ja/specdojo/guides/plan-result-lifecycle-guide.md。手順の例: git checkout 515754f46e -- `<6 つのパス>` の後に commit する
- prj-0001 のオーケストレーターの確認（2026-12-05）: prj-0002 の作業ツリー（0f13630ffa）で、直した src の exec validate --project prj-0002 --records-only は作業ツリー・--commit HEAD とも通り、直す前の src では PJR-AEDP・PJR-TC7V の 2 件が ERROR のままだった
- 取り込んだ後に確かめること: npm run build（dist の作り直し）、exec validate --project prj-0002 --records-only、guarded-push --project prj-0002 --dry-run の後の push で pre-push の検査が通ること。後で main（v0.13.1 など）を取り込むときは同じ変更なので衝突はほぼない見込み
- あわせて: 古い置き場（execution/exec/plans・results・evidence）の実行記録 166 ファイルを移すスクリプトを prj-0001:PJR-WG00 で用意している。用意できたら別に知らせる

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
