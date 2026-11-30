---
specdojo:
  id: prj-0001:pjr-r6xc-overview-guide-refresh-against-philosophy
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: hard
  registered_at: "2026-11-28T23:22:58Z"
  derived_from:
    - PJR-6V26
---

# PJR-R6XC 全体概要ガイドの SpecDojo Unit と基本的な流れを今の仕組みに合わせ、philosophy と突き合わせる

## 1. 概要

全体概要ガイドの SpecDojo Unit と基本的な流れの章の古い記述を今の仕組みに合わせ、全章を philosophy の 2 文書と突き合わせて食い違いを直す

## 2. 入力

- indie の指摘（2026-11-29）: specdojo-overview-guide の SpecDojo Unit と基本的な流れの記述が古いように見える。philosophy と整合が取れているかも確かめたい
- PJR-6V26 とは目的が違うため別の todo にした。6V26 の 2 回目（CSpE と Spec道の関係）が統合された後に流す（indie、2026-11-29）
- 担当・期限は未定

## 3. 完了条件

- `specdojo-overview-guide` の「SpecDojo Unit と二種類の文書」と「プロジェクトの基本的な流れ」の章で、今の仕組みと違う記述を洗い出し、直す。今の仕組みは、登録簿運用ガイド・実践の型活用ガイド・exec 運用ガイド・オーケストレーター運用ガイド・コマンドリファレンスなど今の版の文書で確かめる。洗い出した記述ごとに、どこが古いか・根拠の文書の名前・どう直したかを個票の対応結果に表で書く。
- 図（mermaid など）がある章は、図も本文と同じく今の仕組みに合わせる。
- `specdojo-overview-guide` の全章を、`specdojo-philosophy` と `needs-to-implementation-philosophy` と突き合わせ、用語・概念の関係・段の名前の食い違いを直す。食い違いがなかった章も、確かめたことを個票の対応結果に書く。
- philosophy の 2 文書は正本として変えない。philosophy 側を直すべきと判断したものは、直す案を個票の対応結果に書くだけにする。
- 理解の負債・CSpE・Spec道の記述（PJR-6V26 で書いたもの）は、意味を変えない。
- 英語版（`docs/en/`）・README は変えない。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-11-30）: indie の確認で、次の 2 点が今の使い方と合っていないと指摘された。
  - 「SpecDojo Unit と二種類の文書」: Unit を「1 つのプロダクトの文脈」とし、図もプロダクトリポジトリが 1 つの形だけになっている。実際は、1 つのプロジェクトリポジトリ（例: `app1-specdojo`）に複数の project を置き、各 project が `repos` でプロダクトリポジトリを宣言する。同じプロダクト（`app1`）を prj-0001 と prj-0002 から管理することも、prj-0003 を足して別のプロダクト（`app1-lp`）を管理することもある。この構成が分かる説明と図に書き直す。SpecDojo Unit という概念を残して定義し直すか、別の言い方に置き換えるかは executor が決め、理由を個票の対応結果に書く。定義の正本の `docs-structure-guide` の記述を同じ形に直し、`directory-layout-reference`・`git-branching-standard`・`id-and-file-naming-standard` の SpecDojo Unit の記述と食い違えば直す。
  - 「プロジェクトの基本的な流れ」: 登録簿で一番使うのは todo なので、epic を起点にした一本の流れでは違和感がある。todo などの登録簿の項目を起票して `exec run --register` で 1 件ずつ実行し、確かめて close する流れと、成果物が確定してから epic・カタログ・strategy・schedule で一気に作る流れの 2 系統として書き、どちらをいつ使うか、2 つがどうつながるか（epic の子の todo、schedule のタスクなど）を示す。
  - 英語版（`docs/en/`）は変えない。`npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。文面は再び indie が確かめる。

## 4. 作業内容

| No  | 作業                                                                   | 担当  | 状態 | メモ                                                                                                             |
| --- | ---------------------------------------------------------------------- | ----- | ---- | ---------------------------------------------------------------------------------------------------------------- |
| 1   | SpecDojo Unit と基本的な流れの章の古い記述を洗い出し、今の仕組みに直す | BA    | done | 対応結果の「今の仕組みと違っていた記述」の表に 8 件                                                              |
| 2   | 全章を philosophy の 2 文書と突き合わせ、食い違いを直す                | BA    | done | 3 件を直し、残りの章は食い違いなしを確認                                                                         |
| 3   | `lint:md`・`validate:history-links` と親の検証を通す                   | BA    | done | 対象ファイルの markdownlint と `validate:history-links` を executor で実行。`lint:md` ほかは親 runner が実行する |
| 4   | 文面を indie が確かめる                                                | indie | open | 人の確認のため executor は実行できない                                                                           |
| 5   | 2 回目: Unit の定義と図、基本的な流れを 2 系統に直す                   | BA    | done | 対応結果の「2 回目の実行で直したこと」に記録                                                                     |

## 5. 対応結果

`specdojo-overview-guide` だけを直した。philosophy の 2 文書、英語版、README、`CHANGELOG.md` は変えていない。理解の負債・CSpE・Spec道の記述（「SpecDojoとは」と「解く課題と答え」）は変えていない。

### 5.1. 今の仕組みと違っていた記述

| No  | 章                                | 古かった記述                                                                                                                                                                                                                        | 根拠の文書                                                                                                                                                                                               | 直し方                                                                                                                                                                                                                                                                                              |
| --- | --------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | SpecDojo Unitと二種類の文書       | Unit を「プロダクト文脈に属する文書群」とだけ書き、型（Kata）を含めていなかった                                                                                                                                                     | [[specdojo:docs-structure-guide\|ドキュメント構成ガイド]] の「SpecDojoで扱うドキュメントの全体構成」                                                                                                     | Unit をプロダクトドキュメント・プロジェクトドキュメント・型をまとめて扱う管理境界と書き直した                                                                                                                                                                                                       |
| 2   | SpecDojo Unitと二種類の文書（図） | 図が Unit の下に文書を並べるだけで、型がなく、既定の別リポジトリ構成での置き場所も表していなかった                                                                                                                                  | [[specdojo:docs-structure-guide\|ドキュメント構成ガイド]] の「別リポジトリ構成」                                                                                                                         | 図を Unit の中にプロダクトリポジトリ `app1/`（プロダクトドキュメント）とプロジェクトリポジトリ `app1-specdojo/`（プロジェクトドキュメント・型）を置く形に描き直し、本文の重複していた配置の説明を図に寄せた                                                                                         |
| 3   | SpecDojo Unitと二種類の文書       | プロダクトリポジトリを変更する方法に触れていなかった                                                                                                                                                                                | [[specdojo:docs-structure-guide\|ドキュメント構成ガイド]] の「採用条件」「現行実装の境界」                                                                                                               | project に `repos` を宣言し、exec の worktree 実行でリポジトリごとに統合する旨を 1 文足し、採用条件・現行実装の境界の参照先を示した                                                                                                                                                                 |
| 4   | SpecDojo Unitと二種類の文書（表） | プロジェクトドキュメントのライフサイクルが「完了後に残す」で、構成ガイドの「完了後はアーカイブされます」と食い違っていた                                                                                                            | [[specdojo:docs-structure-guide\|ドキュメント構成ガイド]] の「プロジェクトドキュメント」                                                                                                                 | 「完了後はアーカイブする」にそろえた                                                                                                                                                                                                                                                                |
| 5   | プロジェクトの基本的な流れ        | epic を「業務の起点」とだけ書き、全体計画の正本として範囲・順序・期間を持つこと、`dashboard build` で確かめることを書いていなかった                                                                                                 | [[specdojo:register-operation-guide\|登録簿運用ガイド]] の「track の仕事を epic と子 todo で管理する」「全体計画を確認する」                                                                             | 手順 3 を、epic が `domains`・`depends_on`・予定開始日と期限を持ち `dashboard build` で確かめる形に直し、図の epic の箱も合わせた                                                                                                                                                                   |
| 6   | プロジェクトの基本的な流れ        | 「カタログ作成 todo の完了から `catalog_status` が導出され」と、互換用 timeline の表示のための値を、strategy 作成の前提のように書いていた。子 todo の作り方（`--approach` と `--target`）と strategy の展開に使うコマンドもなかった | [[specdojo:command-reference\|CLIコマンドリファレンス]] の register 専用 approach（`catalog-planning`・`strategy-planning`）、[[specdojo:exec-operation-guide\|exec運用ガイド]] の「実行経路の使い分け」 | 手順 4 を、`--approach catalog-planning --target domain:<id>` と `--approach strategy-planning --target track:<id>` の子 todo を `exec run --register` で実行し、`schedule strategy generate` と `schedule build --track` で Schedule に展開する形に直した。`catalog_status` には触れないことにした |
| 7   | プロジェクトの基本的な流れ        | schedule の実行に使うコマンドがなかった                                                                                                                                                                                             | [[specdojo:schedule-operation-guide\|Schedule実行運用ガイド]] の「自動実行」、[[specdojo:exec-operation-guide\|exec運用ガイド]]                                                                          | 手順 5 と図に `exec run --auto`（`--track` で絞る）/ `--task` を書いた                                                                                                                                                                                                                              |
| 8   | 成果物から実行管理への展開（表）  | `exec run --track` / `--auto` と書いていたが、`--track` は `--auto` が必須の絞り込みで、単独の実行の入口ではない                                                                                                                    | [[specdojo:schedule-operation-guide\|Schedule実行運用ガイド]] の「自動実行フロー」                                                                                                                       | `exec run --auto`（`--track` で絞る）/ `--task` に直した。担当章の外だが、同じ流れの説明で事実と違うため直した                                                                                                                                                                                      |

### 5.2. philosophy の 2 文書との突き合わせ

| 章                           | 結果                     | 内容                                                                                                                                                                                                                                                                                                                                                                             |
| ---------------------------- | ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SpecDojoとは（提供するもの） | 直した                   | 流（Ryu）の値を「型の整備状況と grade の結果から」導くとしていたが、[[specdojo:specdojo-philosophy\|SpecDojo の考え方]] の「三つの関係」は目的（strategy の `approach_rules`）と Kata の判定結果から導くとしている。schedule では `approach_rules` の目的と型の整備状況・grade から `schedule strategy generate` が導き、register の todo では `--approach` で宣言する、と直した |
| SpecDojoとは（それ以外の節） | 食い違いなし             | 理解の負債、記して・形にして・磨き続ける、4 段（復元・確認状態・人の確定・記録）、CSpE と Spec道 の書き方は philosophy の「SpecDojo が解く課題: 理解の負債」「分野: Continuous Specification Engineering」と一致した                                                                                                                                                             |
| 基本方針                     | 直した                   | Kata・Waza・Ryu の行で Ryu が「型をどこまで基準にするか」だけになっており、philosophy の「型の整備状況と目的に応じた進め方を選ぶ」が抜けていた。「目的と型の整備状況に応じて」を足した。Docs as Code・Human & AI Readability は一致した（ID とトレーサビリティは philosophy の設計原則で Docs as Code に対応づけられている）                                                     |
| SpecDojo Unitと二種類の文書  | 食い違いなし             | philosophy の 2 文書は Unit と文書分類を扱わない（[[specdojo:needs-to-implementation-philosophy\|要求から実装までの考え方]] は分類と配置を扱わないことを明記している）                                                                                                                                                                                                           |
| 型の役割                     | 直した                   | 「型は 8 種類の文書として具体化される」とだけ書いており、philosophy の「三つの概念と役割」が Kata の実体を rulebook / recipe / sample / template の 4 種とすることとのつながりが読めなかった。8 種類は型の構成ガイドに合わせて残し、4 種が成果物を作る基準そのもので philosophy が Kata の実体とするものだと明記した                                                             |
| プロジェクトの基本的な流れ   | 直した（5.1 と合わせて） | philosophy の「磨き続ける」と「三つの関係」の循環（成果物から maintenance 系で型を見直す）が流れに出ていなかった。図に「改善点を次の項目へ」の戻りを足し、手順 8 に改善点の起票と maintenance 系の `approach` による型の見直しを足した。要求から実装までの概念は工程や作成順を固定しないという考え方とも食い違いはない                                                           |
| 成果物から実行管理への展開   | 食い違いなし             | 技のマトリクスと「流が型をどこまで基準にするかを決める」は philosophy と一致した                                                                                                                                                                                                                                                                                                 |
| 遂行を支える機能             | 食い違いなし             | philosophy の「小さく始めて、必要に応じて拡張する」と一致した                                                                                                                                                                                                                                                                                                                    |
| 目的別の次の読み物           | 食い違いなし             | philosophy の 2 文書の位置付けと説明は各文書の冒頭と一致した                                                                                                                                                                                                                                                                                                                     |

### 5.3. philosophy 側を直す案

- [[specdojo:specdojo-philosophy|SpecDojo の考え方]] の「三つの概念と役割」は Kata の実体を実践の型 4 種とし、[[specdojo:practice-system-composition-guide|型の構成ガイド]] は型を 8 種の文書で構成するとしている。philosophy の表の下に「philosophy / standard / guide / reference は実践の型を支える文書で、型の構成ガイドでは型の 8 種別に含める」と 1 文足すと、広い意味の型と Kata の実体の関係が philosophy からも読める。本タスクでは philosophy を変えていない。

### 5.4. 迷った点と決めたこと

- `catalog_status` は、`src/register/catalog-status.ts` で catalog-planning の todo の状態から導き、互換用 timeline と dashboard の表示に使う値である。strategy-planning の前提ではないため、入口の文書では触れないことにした。
- 型の種別数は、型の構成の正本である型の構成ガイドに合わせて 8 種のまま残し、philosophy の Kata（4 種）との関係を本文で明記することにした。philosophy を変えない完了条件があるため。
- 成果物から実行管理への展開の表の `exec run --track` は担当の 2 章の外だが、同じガイドの事実の誤りで、流れの章と同じコマンドの説明のため直した。

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 行の文案: 全体概要ガイドの「SpecDojo Unitと二種類の文書」と「プロジェクトの基本的な流れ」を今の仕組みに合わせました。SpecDojo Unit を、複数の project を置き各 project が `repos` でプロダクトリポジトリを宣言するプロジェクトリポジトリの管理境界として定義し直し（ドキュメント構成ガイド・ID とファイル命名の標準も同じ形に修正）、流れを「登録簿の項目を 1 件ずつ回す」と「epic・カタログ・strategy・schedule で一気に作る」の 2 系統に改めました。あわせて流（Ryu）の導出と型の 4 種・8 種の関係を SpecDojo の考え方とそろえました（PJR-R6XC）。

### 5.6. 2 回目の実行で直したこと

indie の確認（2026-11-30）で指摘された 2 点を直した。英語版・README・`CHANGELOG.md`・philosophy の 2 文書は変えていない。

| No  | 文書・章                                                                                    | 古かった記述                                                                                                                  | 直し方                                                                                                                                                                                                                                                                                                                                         |
| --- | ------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 全体概要ガイド「SpecDojo Unitと二種類の文書」                                               | Unit を「一つのプロダクト文脈」とし、図もプロダクトリポジトリが 1 つの形だけだった                                            | Unit をプロジェクトリポジトリ（1 つの `docs/` ルート）の管理境界と定義し直し、Unit とプロダクトが 1 対 1 でないこと、各 project が `repos` で宣言することを書いた。図を `app1-specdojo` の prj-0001・prj-0002 が `app1` を、prj-0003 が `app1-lp` を管理する形に描き直した                                                                     |
| 2   | 全体概要ガイド「プロジェクトの基本的な流れ」                                                | epic を起点にした一本の流れだけだった                                                                                         | 「登録簿の項目を回す」（起票 → `exec run --register` → 確かめて close）と「schedule で一気に作る」（epic → 子 todo → `exec run --auto` → 確定と epic の close）の 2 系統に書き分け、いつ使うかの表と、つながり（範囲が決まったら epic を起票、epic の計画は子 todo として登録簿で実行、schedule 中の計画外の対応は登録簿へ）を本文と図に書いた |
| 3   | 全体概要ガイド「遂行を支える機能」「目的別の次の読み物」                                    | register を立ち上げ時の道具として扱い、導入順を「小さな Schedule で実行する」としていた                                       | register を日々の作業まで使うと直し、導入順を「登録簿の todo を 1 件実行して close する」から始める形にした。2 系統の流れと食い違うため直した                                                                                                                                                                                                  |
| 4   | ドキュメント構成ガイド「SpecDojoで扱うドキュメントの全体構成」                              | Unit を「1 つのプロダクト文脈」とし、「1 つのリポジトリで複数プロダクトを扱う場合はプロダクトごとに Unit を分ける」としていた | 全体概要ガイドと同じ定義に直し、`repos` による宣言と prj-0001〜0003 の例を書いた。複数プロダクトで Unit を分ける記述は今の使い方と食い違うため削った                                                                                                                                                                                           |
| 5   | ID とファイル命名の標準「SpecDojo Unit と ID の一意性」・「プロダクト文書のID」・禁止例の表 | Unit が 1 つのプロダクト文脈を表すことを、プロダクト文書に namespace を付けない理由にしていた                                 | Unit の説明を新しい定義に直し、namespace を付けない理由を「プロダクト文書の置き場（`docs/ja/product/`）が 1 つのプロダクトに対応するため」に置き換えた。ID の規則そのものは変えていない                                                                                                                                                        |

`directory-layout-reference`（Unit のプロジェクトドキュメントとプロダクトドキュメントの構成を一覧する）と `git-branching-standard`（Unit を管理するリポジトリ）は、新しい定義と食い違わないため変えていない。

#### 5.6.1. SpecDojo Unit を残して定義し直した理由

- ID 標準は以前から「1 つの `docs/` ルートを Unit とする」と定め、ID の一意性・doc index・CLI の実行単位として使われている。食い違っていたのは「1 つのプロダクト文脈」という補足だけなので、概念を残し、プロジェクトリポジトリの管理境界として定義し直すのが最小の変更で済む。
- 別の言い方に置き換えると、ID 標準・ブランチ標準・レイアウトリファレンスと英語版の用語を合わせて変える必要があり、英語版を変えない完了条件と両立しない。

### 5.7. 残課題

- 作業内容 4（文面を indie が確かめる）は人の確認のため残っている。
- 英語版（`docs/en/`）の同じ章は 1 回目・2 回目とも変えていないため、日本語版と食い違っている。追従は別の項目で扱う。

## 6. 関連ドキュメント

- [[specdojo:specdojo-overview-guide|全体概要ガイド]]: 変更した文書。2 回目は [[specdojo:docs-structure-guide|ドキュメント構成ガイド]] と [[specdojo:id-and-file-naming-standard|ID・ファイル命名規約]] の SpecDojo Unit の記述も変更した。
- [[specdojo:specdojo-philosophy|SpecDojo の考え方]]、[[specdojo:needs-to-implementation-philosophy|要求から実装までの考え方]]: 突き合わせた正本。
- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]、[[specdojo:register-operation-guide|登録簿運用ガイド]]、[[specdojo:exec-operation-guide|exec運用ガイド]]、[[specdojo:schedule-operation-guide|Schedule実行運用ガイド]]、[[specdojo:command-reference|CLIコマンドリファレンス]]、[[specdojo:practice-system-composition-guide|型の構成ガイド]]: 今の仕組みの根拠。
- PJR-6V26: 派生元。
