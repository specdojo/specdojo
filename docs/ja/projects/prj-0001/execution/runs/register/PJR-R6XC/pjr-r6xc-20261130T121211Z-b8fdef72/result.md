---
specdojo:
  id: prj-0001:xer-pjr-r6xc-20261130t121211z-b8fdef72
  type: exec-result
  task_id: PJR-R6XC
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-R6XC/pjr-r6xc-20261130T121211Z-b8fdef72/plan.md
  started_at: "2026-11-30T12:12:16.555Z"
  completed_at: "2026-11-30T12:17:17.227Z"
  agent: opus-executor
---

# Edit Result

## 1. 実施内容

- 2 回目の指摘 2 点を直した。全体概要ガイドの SpecDojo Unit を、複数の project を置き各 project が repos でプロダクトリポジトリを宣言するプロジェクトリポジトリの管理境界として定義し直し、図も描き直した。docs-structure-guide と id-and-file-naming-standard の Unit の記述も同じ形に直した。基本的な流れは、登録簿の項目を回す流れと schedule で一気に作る流れの 2 系統に書き分けた。個票の作業内容と対応結果も更新した。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/docs-structure-guide.md`: 変更、+4 / -4 行
- `docs/ja/specdojo/guides/specdojo-overview-guide.md`: 変更、+61 / -39 行
- `docs/ja/specdojo/standards/id-and-file-naming-standard.md`: 変更、+16 / -16 行

## 3. 申し送り

- SpecDojo Unit は概念を残し、1 つのプロジェクトリポジトリ（1 つの `docs/` ルート）にまとめるプロジェクトドキュメントと型の管理境界として定義し直した。理由: ID 標準は以前から Unit を 1 つの `docs/` ルートと定め、ID の一意性と CLI の実行単位に使っている。食い違っていたのは「1 つのプロダクト文脈」という補足だけだった。別の言い方に替えると、関連する標準と英語版の用語もまとめて変える必要があり、英語版を変えない完了条件と両立しない。
- `docs-structure-guide` の「1 つのリポジトリで複数プロダクトを扱う場合はプロダクトごとに Unit を分ける」という記述は今の使い方と合わないため削った。`id-and-file-naming-standard` では、プロダクト文書に namespace を付けない理由を「`docs/ja/product/` が 1 つのプロダクトに対応するため」に置き換えた。ID の規則そのものは変えていない。
- `directory-layout-reference` と `git-branching-standard` は新しい定義と食い違わないため変えていない。
- 全体概要ガイドの「遂行を支える機能」と「目的別の次の読み物」の文も、2 系統の流れと食い違うため直した（register を日々の作業まで使う、導入は todo を 1 件回すことから始める）。
- CHANGELOG に書く行の文案を 2 回目の内容で更新した（個票の対応結果の「CHANGELOG に書く事項」）。区分は Changed。
- 残課題: 文面を indie が確かめる作業（作業内容 4）が開いたまま。英語版 `docs/en/` の同じ章は日本語版と食い違ったままで、追従は別の項目で扱う。

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
