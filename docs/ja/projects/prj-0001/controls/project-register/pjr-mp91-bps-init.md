---
specdojo:
  id: prj-0001:pjr-mp91-bps-init
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:32:02Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-06T04:21:22Z"
  conclusion: P-01 の BPS（bps-init-required・bps-init-optional） を作り、型の grade で全本が pass した。残る minor は最後の手直しとした方針に従い個票の対応結果に記録して止める
  derived_from:
    - PJR-AK5V
---

# PJR-MP91 初期セットアップ（P-01）の BPS を作る

## 1. 概要

業務プロセス領域 P-01 の BPS（bps-init-required・bps-init-optional）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-init-required`・`bps-init-optional` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-01 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: 統合の後の grade（run-id `bps-a-2026-12-01`、sol-review-executor）で `bps-init-required` が 80、`bps-init-optional` が 79 の needs-work になった。次の major を直す。
  - `bps-init-optional`: E-04 に「停止する」と「続ける」が並んでいる。カタログを確定できない失敗（停止）と、配置を続けられる警告（継続と合流先）を分け、完了条件と期待結果をそろえる。
  - `bps-init-optional`: 出力の確定条件と期待結果が、既存の構成を保護する方針（以前からある未選択の provider の構成や既存の雛形が残る）と両立していない。新しく配置するものと、既存のまま残るものを分けて判定できる条件にする。
  - `bps-init-optional` と `bps-init-required`: 途中で止まった後の再実施で、稼働構成が残っている状態から再開できる前提と再開の位置を、両方の文書で食い違わないように書く。
  - `bps-init-required`: 条件付きのプロセスへ分かれたとき、共通のプロジェクト登録・名簿の作成と provider の配置のどこを必須の側で行うかと、合流の条件を書く。E-04 に対応する受入の行を足す。既存の `.gitignore` への不足分の追記を不合格にしない確認の条件にする。
  - 直すのは grade の major と明らかな誤りだけとする。minor・info は直さなくてよい。直さなかった指摘と理由を個票の対応結果に書く。
  - CDFD のプロセス ID（`P-07-01` などの枝番）の `_ASSUMPTION_` は、詳細の CDFD が無いことによる未決のため解かずに残す（人が決める）。
  - grade の指摘を確かめるときは、grade の結果の YAML（文書の id と同じ名前）を読む。結果の YAML は変えない。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 3 回目の実行（2026-12-01）: 2 回目の後の grade（run-id `bps-a2-2026-12-01`、sol-review-executor）で `bps-init-required` は 97 になり、`bps-init-optional` が 81 で残った。`bps-init-optional` だけを直す。
  - E-03 は既にあるファイルをファイルごと飛ばすとしているが、provider の起動の入口・Git hook・Slidev の導入では、既存の `package.json` の値を保ったまま scripts と依存を足す。ファイルごと変えない構成と、既存の値を保って項目を足す構成を分け、S-03〜S-07 の出力と、既存の構成を守ったことの確認の記録（差分なしか、許した追加の差分だけか）をそれに合わせる。実際の動きは `init` のコードで確かめる。
  - 直すのは major だけとし、2 回目までに直した点を崩さない。これを最後の手直しとし、残った指摘は個票の対応結果に書いて止める。
  - CDFD のプロセス ID の `_ASSUMPTION_` は解かずに残す。grade の結果の YAML（文書の id と同じ名前）を読んで指摘を確かめ、結果の YAML は変えない。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 2 回目の実行（2026-12-06、型の grade の指摘への対応。利用者の判断）:
  - 型の grade（2026-12-05 夜、opus-review-executor）が needs-work とした `bps-init-optional`（91 点、`docs/ja/projects/prj-0001/execution/grade/results/bps-init-optional.yaml`） の指摘を 1 件ずつ確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した文書の型の grade は、統合の後にオーケストレーターが流す。
- 3 回目の実行（2026-12-06、再 grade の指摘への対応。利用者の判断）: 再 grade で `bps-init-optional` が 92 点の needs-work になった。`bps-init-optional` と、委ねる範囲をそろえるために要る `bps-init-required` の該当箇所だけを直す。
  - major: `bps-init-required` は実行環境・Git hook などの条件付きの構成を本書へ委ね、本書の「S-03〜S-08」を行うとしているが、本書は開発環境の配置を扱わないと定め、処理は S-06 で終わる。両文書の委ねる範囲と、ステップ ID の参照をそろえる。
  - minor: 条件付きの導入条件の整合の正本が両文書で互いを指している。正本をどちらか一方に定め、もう一方は参照にする。
  - minor: 例外表が E-02 から始まっている。E-01 から振り直すか、欠番の理由を示す。本書の E-01 と、必須プロセスの E-01 への参照を読み分けられるようにする。
  - minor: 入力の「登録簿を作らない選択」が、どの処理ステップの入力か分かるようにする。
  - 型の grade の再評価（run-id `g-bps-rework-20261206`、opus-review-executor）の結果の YAML（`docs/ja/projects/prj-0001/execution/grade/results/<文書の id>.yaml`）を読んで指摘を確かめ、直すか、直さない理由を個票の対応結果に表（指摘・判断・直した箇所）で書く。grade の結果のファイルは変えない。
  - 2 回目までに直した点を崩さない。これを最後の手直しとし、残った指摘は個票の対応結果に書いて止める。
  - pass した BPS の文書と、成果物カタログ・sf-index・bes-index は変えない。frontmatter の `status` は `draft` のままにする。
  - 直した後も `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。直した文書の型の grade は、統合の後にオーケストレーターが流す。

## 4. 作業内容

| No  | 作業                                             | 担当               | 状態 | メモ                                                                                                                                                                                                                             |
| --- | ------------------------------------------------ | ------------------ | ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 初期化のコード・ガイドから P-01 の流れを復元する | BA（executor）     | done | 初回の照合に加え、2 回目は `init.ts`・`catalog/scaffold.ts` と grade の YAML を確認した                                                                                                                                          |
| 2   | `bps-init-required` を作る                       | BA（executor）     | done | 共通構成の実施順、条件付き経路との合流、再開条件、失敗と除外規則の受入条件を修正した                                                                                                                                             |
| 3   | `bps-init-optional` を作る                       | BA（executor）     | done | 2 回目に停止と継続・既存保持・再開を、3 回目に E-03 と `package.json` の項目追加の分離を、2026-12-06 に型の grade 指摘 8 件（F001〜F008）を、同日の再 grade の指摘 4 件を修正した（委ねる範囲は `bps-init-required` も合わせた） |
| 4   | sf-index・bes-index・CDFD・既存 BPS との照合     | BA（executor）     | done | 食い違いは対応結果に記録した                                                                                                                                                                                                     |
| 5   | 型の grade                                       | オーケストレーター | open | agent を起動するため executor では流さない。統合の後にオーケストレーターが流す                                                                                                                                                   |

## 5. 対応結果

### 5.1. 実施内容

- 成果物カタログ `dct-business-model-bps` の `base_path` と `path` に従い、[[bps-init-required|初期セットアップ・必須プロセス]] と [[bps-init-optional|初期セットアップ・条件付きプロセス]] を `draft` で作った。
- 中身は 2026-12-01 時点の `src/commands/init.ts`・`src/shared/provider-scaffold.ts`・`src/shared/specdojo-gitignore.ts`・`src/devcontainer/scaffold.ts`・`templates/init-*.yaml` と、Quick Start ガイド・型の構成ガイドから復元した。読み取れない点は各 BPS の未決事項に `_ASSUMPTION_` / `_UNDECIDED_` と根拠のファイルで示した。
- 2 回目の実行では、`execution/grade/results/bps-init-required.yaml`・`bps-init-optional.yaml` の major を基準に、処理・出力・例外・受入条件を修正した。grade の YAML と result は編集していない。

### 5.2. 決めた点と理由

- 必須と条件付きの境界: 既定の導入条件（登録簿あり・provider 1 つ・委譲なし・カタログなし・Dev Container なし・Git hook なし）で進む流れを必須、それ以外の選択と既存構成の保護・事前確認を条件付きとした。共通のプロジェクト登録・人間名簿・Kata 参照は条件付き経路でも必須側が担い、provider 配置は条件付き側に置き換える。カタログの `overview` と `init.ts` の配置順に合わせるため。
- 処理の CDFD プロセス列は `P-01` とした。CDFD に個別番号がないため（P-02 の BPS と同じ扱い）。
- 主担当は ARC、ID・名称の決定は PO とした（`_ASSUMPTION_`）。CDFD の主な担当（PO、ARC）と bes-index の主体に拠る。初期化は実施者のロールを記録しない。
- 「Kata の配置」は、同梱 Kata をコピーせず言語を記録して参照すること、および provider 雛形（agent 定義・権限設定・skill・起動入口）を置くこととした。型の構成ガイドの「同梱を既定で参照し、必要な文書だけ eject する」に拠る。eject と版の更新は `P-12` に委ねた。

### 5.3. 照合で見つけた食い違い（PJR-AK5V の材料）

- カタログは両 BPS を `P-01-01`〜`P-01-03` とするが、`cdfd-overview` には領域 `P-01` しかない（各 BPS の `U-01`）。
- sf-index の `SF-SETUP-01` は CLI 列に `kata` を挙げるが、初期化は `kata` コマンドを使わず同梱 Kata を参照するだけである。`kata` の eject・install を `SF-SETUP-01`（`P-01`）と `SF-SETUP-02`（`P-12`）のどちらに置くかは照合時に決める。BPS 側では `P-12` に委ねた。
- bes-index の `bes-project-launched` の発生条件「稼働構成にまだ登録されていない」に対し、稼働構成が既にあるリポジトリでは初期化が別のプロジェクトを登録しない。2 件目のプロジェクト追加の流れがどの領域に属するかが未定（`bps-init-required` の `U-02`）。
- 初期化の後から Git hook・CI を足す構成の配布（`config scaffold`）を `P-01` と `P-12` のどちらとするかが未定（`bps-init-optional` の `U-03`）。
- 既存 BPS（`bps-task-completion`・`bps-deliverable-evaluation`）とは扱う領域が重ならず、ID の食い違いはない。sf-index の `SF-SETUP-01` の代表 BPS・テスト対象と、CDFD の領域名・主な担当とは一致した。

### 5.4. CHANGELOG に書く事項

- なし（プロジェクトの製品仕様文書の追加で、SpecDojo の利用者向けの変更を含まないため）。

### 5.5. 残課題

- 型の grade は統合の後にオーケストレーターが流す。

### 5.6. 2 回目の修正と検証

- 必須の F003・F007・F009: 条件付き側の事前確認後も、必須側の共通構成を経てから条件付きの配置を行う順序と合流条件を明記した。登録簿なし・provider なしの出力と受入条件も分けた。
- 必須の F008・F010: 途中停止と再開の受入行を追加した。既存ファイルの保持と `.gitignore` の不足分だけの追記を分けて判定する。
- 条件付きの F001・F006・F007: 新規配置の対象を選択した不足分に限定し、未選択 provider を含む既存の雛形・起動入口・環境構成の保持と区別した。条件付き出力に対応する受入行も補った。
- 条件付きの F002・F004・F008: `src/catalog/scaffold.ts` の生成エラーを停止の `E-04`、未解決項目の除外警告だけの場合を継続の `E-05` とした。警告とエラーが併存すれば停止を優先し、継続は後続配置から合流へ進み、除外項目を `P-03` に渡す。
- 必須の F013、条件付きの F003・F009・F010: 再開は同じプロジェクト・元の導入条件・破損のない既存構成に限定し、必須側の `S-02` から全体を再実施する。初期化は既存設定を読み替えず、今回の入力から配置先を計算するため、条件変更・既存ファイル修復は `P-12` に渡す。
- 再開の `_ASSUMPTION_` は、コードの照合と隔離した一時リポジトリでの実動確認に基づき外した。provider 配置先を書き込めない場合と、カタログ配置先を書き込めない場合の 2 ケースで `runInit` を停止させ、原因除去後に同じ入力で再実施した。前者は稼働構成・人間名簿の 2 ファイル、後者は加えて agent 名簿・実行既定値の計 4 ファイルが同一内容で残り、不足していた配置と次の手順の案内まで到達した。後者は後続の tmux 手順の作成も確認した。部分的に破損した既存ファイルの自動修復は、この確認の対象ではなく、再開の前提から除いた。
- 明らかな誤りとして、一時ディレクトリの拒否条件を「ルート自体との一致」に直し、書き込み失敗の対象に共通構成も含めた（必須の F004・F005・F011）。必須の F001・F012 と条件付きの F005 のうち再開・条件付き出力の確認は major の修正に伴って反映した。
- executor の検証: 変更した 3 文書の Prettier 整形、`npm run validate:history-links`、hook のカタログ検証（`node --import tsx tools/catalog-validate-if-configured.mjs`）と登録簿の派生ビュー生成（`node --import tsx src/specdojo.ts register build --project prj-0001`）、差分の空白検査が通った。カタログ検証は対象外の既存カタログの参照・未作成文書などを警告したが、エラーはなかった。

### 5.7. 今回は直さなかった指摘と申し送り

- 必須の F002（minor、未決事項の追跡先の追加）と F006（note、文量の指標）は、major と明らかな誤りだけを直す今回の範囲から外した。既存の未決事項と PJR-AK5V への照合材料は維持した。
- CDFD の枝番は詳細の CDFD がないため決めず、両 BPS の `U-01` を残した。主担当のロールの帰属に関する必須の `U-04` も、初期化が実施者のロールを記録しないため `_ASSUMPTION_` のままとした。F013・F010 が指す再開の仮定と分けて扱った。
- `status` は両 BPS とも `draft`。成果物カタログ・sf-index・bes-index・保護された設定・CHANGELOG・個票の状態は変更していない。CHANGELOG に書く事項は引き続きなし。
- `lint:md`・`lint:mermaid` など指定された親検証は runner に委ねる。型の grade は executor で起動せず、統合後にオーケストレーターが再実行する。

### 5.8. 3 回目の修正と検証

- 条件付きの F001・F002・F006・F007・F008・F009・F010（いずれも E-03 の適用範囲）: `src/shared/provider-scaffold.ts`・`src/shared/lefthook-scaffold.ts`・`src/shared/slidev-scaffold.ts` で、既存の `package.json` は同名の script・依存を変えずにスキップし、不足分だけ足し、`package.json` がなければ作らずに足す項目を案内することを確かめた。これに合わせ、`E-03` をファイルごと配る構成（agent 定義・権限設定・skill、Dev Container・tmux の手順、Git hook・文書検査・CI・Prettier の設定、カタログの雛形）に限り、既存の値を保って項目を足す `package.json` の扱いを新しい `E-06` に分けた。`S-03`・`S-07`・`S-08` の出力、6章の provider と実行環境・検査の行、8章の受入（`E-03` は対象ファイルの差分なし、`E-06` は許した追加の差分だけ）をそろえた。
- 決めた点: 新しい例外は既存の `E-04`・`E-05` の番号を変えないよう `E-06` とした。必須の BPS は既存構成の扱いを条件付きの BPS に従うとしているため、今回は変えていない。
- 直さなかった指摘: 条件付きの F003・F004・F005（minor。再開の説明の重複と文量の指標）は major だけを直す範囲から外した。形式の壊れた `package.json`（`scripts` が object でないなど）では、provider の起動入口の追加は終了コード 1 を残して続き、Git hook・Slidev は例外で止まる。これは grade の指摘になく、今回の範囲から外した（次に手直しするときの材料）。CDFD の枝番の `_ASSUMPTION_`（`U-01`）は残した。これで最後の手直しとする。
- executor の検証: 変更した 2 文書の Prettier 整形、`npm run validate:history-links` が通った。`lint:md`・`lint:mermaid` などの親の検証は runner に委ねる。型の grade は統合の後にオーケストレーターが流す。

### 5.9. 3 回目の後の grade と夜の手直しの打ち切り

- 3 回目の後の grade（run-id `bps-a3-2026-12-01`）は codex の上限で sol-review-executor から opus-review-executor へ切り替わって流れた。`bps-init-optional` は needs-work 95 になった。
- 残った major は 1 件である（F001、文書どうしの整合）。条件どうしの整合を確かめる場所と対話での扱いが `bps-init-required` と食い違う。`bps-init-required` は S-02 ですべての整合を書き込む前に確かめ、E-01 では対話で同じ質問を出し直す。本書は S-02 を形式の確かめに限り、S-01 と E-01 で整合を確かめ、対話で問い直すのは provider がない場合だけとしている。`init` のコードに合わせて、どちらか一方に寄せる必要がある。
- 夜の手直しは 2 回までと決めているため、この指摘は直さずに記録して止めた（specdojo-orchestrator）。ほかの major は CDFD のプロセス ID の `_ASSUMPTION_` だけである。

### 5.10. 2026-12-06 の型の grade 指摘への対応

- 対象: `docs/ja/projects/prj-0001/execution/grade/results/bps-init-optional.yaml`（2026-12-05 夜、opus-review-executor、needs-work 91 点）の全 8 件（F001〜F008）。grade の結果ファイル、`bps-init-required`、成果物カタログ・sf-index・bes-index・保護された設定・`CHANGELOG.md`・個票のステータス項目は変更していない。`bps-init-optional` の frontmatter `status` は `draft` のまま据え置いた。

| 指摘          | 判断 | 直した箇所                                                                                                                                                                                                                                                                                                 |
| ------------- | ---- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001（major） | 直す | 上位の [[cdfd-project-config\|cdfd-project-config]]（2章・3.1節）に従い、開発環境そのもの（Dev Container・tmux・Git hook・main 保護・CI・Slidev）を1章の対象外へ移し、3章・4章・5章（旧 `S-06`・`S-07`）・6章・7章・8章から該当記述と9章 `U-04`（および `U-03`）を除いた。旧 `S-08` は `S-06` に繰り上げた |
| F002（minor） | 直す | 5章末尾の再実施の段落で、3章の再開条件と重複する冒頭文を「途中停止後の再実施は3章に従う」へまとめ、今回の入力から配置先を計算する点と既存ファイルを修復しない点を残した                                                                                                                                    |
| F003（minor） | 直す | 5章 `S-05` の完了条件から継続手順の言い直しを削り、除外警告時は `E-05` を参照する形へまとめた                                                                                                                                                                                                              |
| F004（minor） | 直す | 6章「既存構成との差」の確定条件を「`S-06` の完了条件を満たす」へまとめ、5章との二重記述を除いた（旧「実行環境・検査の構成」行は F001 対応で削除）                                                                                                                                                          |
| F005（minor） | 直す | F001〜F004・F006 の整理に加え、1章・3章・5章〜7章の重複表現を削り、本文文字数を 7,407 字から 5,638 字（`specdojo:bps-sample` 比 1.48 倍、minor 上限 1.50 倍未満）へ収めた                                                                                                                                  |
| F006（minor） | 直す | 8章「検証・受入観点」の重複表現と開発環境関連の記述を整理し、運用・検証の章の割合を 21%（1,567 字）から 17%（983 字、minor 上限 20% 未満）へ収めた                                                                                                                                                         |
| F007（major） | 直す | F001 と同じく開発環境そのものの配置を本書の対象外と確定して `U-04` を解消し、概要・処理表・参照先を上位 CDFD と揃えて `DC-002` のスコープ承認を満たす形にした                                                                                                                                              |
| F008（minor） | 直す | 導入文の「条件どうしの整合を確かめて」を「整合を確認済みの条件付き導入条件が選ばれたことを受け」に改め、3章の責務分担（必須 `S-02` で確認済み）と揃えた                                                                                                                                                    |

- 決めた点と申し送り:
  - 開発環境そのもの（Dev Container・tmux・Git hook・main 保護・CI・Slidev）は [[cdfd-overview|全体概要]]（4章）と [[cdfd-project-config|cdfd-project-config]]（2章）がデータストアおよび対象から明確に除外しているため、BPS 側を上位 CDFD に揃えた。これにより `U-03`・`U-04` がともに解消したため、`specdojo:bps-rulebook` 6.8 に従い9章「未決事項」を外した。
  - 今回の完了条件により pass 済みの [[bps-init-required|初期セットアップ・必須プロセス]] は編集していない。次回の改訂時に、同文書の1章対象外にある「実行環境・Git hook」の言及と、5章の「条件付きプロセスの `S-03`〜`S-08`」というステップ範囲（新範囲は `S-03`〜`S-06`）を合わせる必要がある。
  - `CHANGELOG.md` に書く事項はなし（製品仕様文書の修正のみのため）。
  - 型の grade は統合の後にオーケストレーターが流す。

### 5.11. 2026-12-06 の再 grade 指摘への対応

- 対象: `docs/ja/projects/prj-0001/execution/grade/results/bps-init-optional.yaml`（run-id `g-bps-rework-20261206`、opus-review-executor、needs-work 92 点）の全 4 件。`bps-init-required` は委ねる範囲をそろえる箇所だけを直した。grade の結果ファイル、成果物カタログ・sf-index・bes-index・保護された設定・`CHANGELOG.md`・個票のステータス項目は変えていない。両文書の `status` は `draft` のまま。

| 指摘          | 判断 | 直した箇所                                                                                                                                                                                                                                                                                                                    |
| ------------- | ---- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| F001（minor） | 直す | `bps-init-optional` の4章で「登録簿を作らない選択」の利用目的を「必須プロセスの `S-03` で登録簿の場所と初期ビューを省く。本書の処理では扱わない」とし、処理するステップを示した                                                                                                                                               |
| F002（major） | 直す | `bps-init-required` の1章の対象外から「実行環境・Git hook」を除き、条件付きプロセスへ委ねる範囲を provider の組・agent 委譲・成果物カタログ・事前確認と既存構成の保護とした。開発環境そのものは上位 CDFD の適用範囲に従い両 BPS で扱わないと書いた。5章の参照を条件付きプロセスの `S-03`〜`S-08` から `S-03`〜`S-06` に直した |
| F003（minor） | 直す | 整合の正本を `bps-init-required` の `S-02`・`E-01` に定め、`S-02` に規則（agent に委譲するなら provider を 1 つ以上選ぶ）を列挙し、条件付きプロセスの3章への参照を除いた。`bps-init-optional` の3章は「必須プロセスの `S-02`・`E-01` を正本とする」参照だけにした                                                             |
| F004（minor） | 直す | `bps-init-optional` の例外を `E-01`〜`E-05` に振り直し（旧 `E-02`〜`E-06` を 1 つずつ繰り上げ）、本文・出力・受入の参照をそろえた。7章冒頭に「例外 ID は本書の中で閉じ、必須プロセスの例外は文書名を添えて参照する」と書いた                                                                                                  |

- 決めた点と理由:
  - 整合の正本は、確かめを行うステップ（必須の `S-02`）と不整合の扱い（必須の `E-01`）がある `bps-init-required` に置いた。`src/commands/init.ts` の `validateAnswers` が両 BPS の範囲で持つ条件どうしの規則は委譲と provider の組だけである（Dev Container の preset と main 保護の規則は開発環境の側で、両 BPS の対象外）。
  - 例外 ID は欠番の説明より振り直しを選んだ。本書の例外を他の製品文書が ID で参照していないことを確かめた。過去の実行記録（plan・result）と個票の 5.8〜5.10 節にある旧 ID は、当時の記録として書き換えていない。
- 申し送り:
  - `sf-index` の「開発環境配置の BPS／CDFD 境界は `bps-init-optional` の `U-04` の制限を受ける」は、前回の手直しで `U-04` が解消・削除されたため参照先がない。sf-index は変えない条件のため直さず、PJR-AK5V の照合の材料として残す。
  - `bps-init-required` の `E-01` の処置にある「ほかの不整合」は、両 BPS の範囲では該当がなく、開発環境の側の規則（Dev Container の preset・main 保護）に当たる。grade の指摘にないため変えていない。
  - これを最後の手直しとする。型の grade は統合の後にオーケストレーターが流す。
  - `CHANGELOG.md` に書く事項はなし（製品仕様文書の修正のみのため）。

## 6. 関連ドキュメント

- 成果物: [[bps-init-required|初期セットアップ・必須プロセス]]、[[bps-init-optional|初期セットアップ・条件付きプロセス]]
- 根拠: [[cdfd-overview|概念データフロー図（全体概要）]]、[[bes-index|業務イベント一覧]]、[[sf-index|システム化機能一覧]]、[[specdojo:quick-start-guide|Quick Start ガイド]]
- 追跡先: [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]
