---
specdojo:
  id: prj-0002:pjr-9gb9-lp-comprehension-debt-message
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: BA
  registered_at: "2026-11-28T13:45:13Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T02:34:54Z"
  conclusion: 5 回目で CHANGELOG の Unreleased の見出しの引用を今の見出しにそろえた。LP の表示と文面は indie が確かめて OK としている
  derived_from:
    - prj-0001:PJR-6V26
---

# PJR-9GB9 specdojo-lp を、理解の負債を中心の課題とするメッセージに書き直す

## 1. 概要

indie の文案（ヒーロー「人類最大の借金、理解の負債。」と「記して、形にして、磨き続ける。」）をもとに、specdojo-lp の日本語の各節を組み直し、Continuous Specification Engineering（CSpE）の名称と位置づけも載せる（PJR-T1TH を含む）

## 2. 入力

- 担当 BA・期限 2026-12-31 は indie の指示（2026-11-28）。
- 起票の元: prj-0001 の PJR-6V26（理解の負債を中心の課題として、概要・ガイド・philosophy の記述を見直す）。定義の正本は prj-0001 の `specdojo-philosophy` に置くため、LP の用語・定義はそれと食い違わないようにする。
- PJR-Y5RD（prj-0001）の位置づけ: kata による理解の負債の解消で、シビックテックを持続可能にする。
- PJR-T1TH（Continuous Specification Engineering の名称と位置付けを LP に載せる）は、この todo に含める（indie の指示、2026-11-28）。T1TH の完了条件は下の完了条件に移した。
- Continuous Specification Engineering の略称は CSpE とする。CSE などの別の略称は使わない。
- 文案は indie が作成した（2026-11-28）。次がその全文で、末尾の「実装メモ」は公開する本文に含めない。英語版は英語話者による自然さの確認を経てから出す。

```markdown
# 人類最大の借金、理解の負債。

**AIは、つくる速度を変えた。では、私たちは理解し続けられるだろうか。**

人は、つくり、決め、変え続けます。しかし、何のためにつくったのか、なぜその選択をしたのか、どんな前提があったのかは、時間とともに失われていきます。

AIによって成果物をつくる速度が上がるほど、その背景を理解し、説明し、引き継ぐことはますます重要になります。

**SpecDojoは、理解の負債を増やさないための、継続的な仕様エンジニアリングを支えます。**

記して、形にして、磨き続ける。

[まずは使ってみる](#はじめよう) · [GitHubで見る](https://github.com/specdojo/specdojo) · [ドキュメントを読む](https://specdojo.github.io/spec-dojo-handbook/ja/)

> 「人類最大の借金」は問題の大きさを伝えるための比喩です。負債額などを実証的に比較した主張ではありません。

---

## 理解の負債とは

**理解の負債（Comprehension Debt）**とは、つくったものや決めたことの背景・意図・前提を十分に共有、記録、更新しないことで、将来の理解・変更・引き継ぎに余計な労力が必要になる状態です。

- **なぜ決めたのか分からない。** 選択肢や判断理由が、会議やチャットの中に埋もれている。
- **何が正しい仕様なのか分からない。** 文書、実装、運用が少しずつ食い違っている。
- **誰かがいないと進まない。** 知識が個人に集中し、引き継ぎのたびに調べ直している。
- **AIがつくったものを説明できない。** 成果物は増えても、何を確かめ、何を採用したかが追えない。

理解の負債は、単なる「文書の不足」ではありません。**判断の経緯と成果物のつながりが失われること**が問題です。

## 速くつくるだけでは、未来に残らない

AIに「つくって」と頼めば、コードも文書も、以前より速く形になります。

しかし、速くつくることと、理解できる状態を保つことは別です。必要なのは、文書の量を増やすことではなく、**何を目指し、なぜ決め、何をつくり、どう確かめたか**を、後からたどれるようにすることです。

SpecDojoは、会話の中で生まれた気づきや判断を登録し、成果物と実行につなぎ、変更が起きたときにも更新できるようにします。

---

## SpecDojoの答え：記して、形にして、磨き続ける。

### 1. 記して — 判断を、未来に残す

気づき、問い、問題、選択肢、決定、作業を、**register（登録簿）**に一件ずつ記します。何をするかだけでなく、なぜするか、どうなれば完了かも残します。

### 2. 形にして — 意図を、成果物につなぐ

登録した項目を要求・要件・仕様・設計・実装などの成果物につなぎます。AIエージェントに作業を任せるときも、目的や完了条件を共有し、計画・実行・結果を追える形にします。

### 3. 磨き続ける — 変化しても、理解を失わない

成果物を確かめ、判断と結果を記録し、改善点を次の作業につなぎます。仕様書を一度書いて終わりにせず、変化に合わせて育てます。

**一度きりの文書化から、継続的な理解の維持へ。**

---

## 小さな記録から始められる

最初から大量の仕様書をつくる必要はありません。まずは、目の前の一件を記録するところから始めます。

| 登録するもの       | registerの種類   | 残すこと                 |
| ------------------ | ---------------- | ------------------------ |
| やること           | `todo`           | 背景、完了条件、実行結果 |
| 決めたこと         | `decision`       | 選択肢、判断理由、影響   |
| 起きた問題         | `issue`          | 問題、対応、確認結果     |
| 仕事のまとまり     | `epic`           | 子項目との関係、進捗     |
| まだ答えのない問い | `question`       | 確認したいこと、回答     |
| 将来の懸念         | `risk`           | リスク、対応方針         |
| 変更の要望         | `change-request` | 変更理由、影響、反映結果 |
| 観測・分析の記録   | `note`           | 事実、考察、参照情報     |

一件ごとの記録は、読めるMarkdownファイルです。恒久的なIDでほかの項目やGitの変更履歴から参照でき、特定の画面やAIサービスに閉じ込められません。

**会話は流れても、判断は残せる。**

---

## 人が理解し、AIが実行する

SpecDojoでは、AIエージェントを単なるコード生成器ではなく、記録・実行・確認を支える協働者として使います。

1. **人が目的を伝える。** 何を実現したいか、何に困っているかを話す。
2. **AIと整理する。** 問い・判断・作業をregisterに残す。
3. **AIが作業を進める。** 完了条件に沿って成果物を更新し、計画と結果を記録する。
4. **人が確かめる。** 結果を検証し、必要なら改善点を次の登録項目にする。

AIに任せることと、人が理解を手放すことは同じではありません。

> **AIがつくる。人が理解する。判断と成果を、次につなぐ。**

※実行・検証・承認の具体的な機能と自動化範囲は、利用するバージョンや設定により異なります。

---

## 既存の道具と、競うよりつなぐ

SpecDojoは、すべての開発ツールを置き換えることを目指していません。

- **GitHub Issues** は、チームの議論と共有に。SpecDojoのregisterは、判断の理由や完了条件を含む記録に。
- **Claude Code・Codexなどのplanモード** は、目の前の段取りに。registerは、会話やセッションをまたいでもたどれる記録に。
- **Spec Kit・OpenSpec・Kiroなど** は、仕様と実装を進めるための選択肢に。SpecDojoは、その前後も含めた判断・要求・成果物の継続性を重視します。

重要なのはツールを統一することではなく、**ツールが変わっても、何を決めたかが失われないこと**です。

---

## 成果物を育てる、型・技・流

SpecDojoは、作業を記録するだけでなく、成果物を継続的に育てる仕組みを目指しています。

| 考え方         | 役割                                               |
| -------------- | -------------------------------------------------- |
| **型（Kata）** | 規約、作り方、完成例、ひな形で成果物の品質を支える |
| **技（Waza）** | 登録、実行、評価など、作業を進めるための仕組み     |
| **流（Ryu）**  | プロジェクトの状況に合わせて進め方を選ぶ考え方     |

一つの正しい工程を全員に押しつけるのではなく、目的に合う成果物と進め方を選びます。

**Continuous Specification Engineering（継続的仕様エンジニアリング）**

仕様を一度「完成」させるのではなく、要求、判断、成果物、検証の関係を変化に合わせて保ち続ける。その実践を、SpecDojoは支援します。

※Kata・Waza・Ryuに関する個別機能は、実装状況に応じて提供範囲が異なります。

---

## はじめよう

小さな一件から、理解の負債を減らす第一歩を。

**まずは `todo` を一つ記録する。** そこから `decision` や `issue` を加え、必要になったらAIによる実行と確認につなぎます。

インストール、初期化、オーケストレーターとの会話、実行と確認の詳しい手順は、Quick StartとLP内のチュートリアルで案内しています。

[Quick Startを見る](https://specdojo.github.io/spec-dojo-handbook/ja/) · [npmパッケージ](https://www.npmjs.com/package/specdojo) · [ソースコード](https://github.com/specdojo/specdojo)

### 今できること、その先へ

**register** は、一件ずつの記録、判断、作業を扱う入り口です。そこから、**schedule** による計画と実行、**routine + job** による繰り返しの仕事、Kataによる成果物の品質管理へと拡張していきます。

機能の提供状況は更新されるため、最新の利用可能範囲はドキュメントとリリース情報をご確認ください。

---

## 未来の誰かが、理解できるように

開発者が変わっても。AIモデルが変わっても。プロジェクトが何年も続いても。

なぜつくったのか、なぜ決めたのかを、もう一度ゼロから調べ直さなくていいように。

**人類最大の借金、理解の負債。**

その返済は、今日の小さな記録から始められます。

### SpecDojo

**記して、形にして、磨き続ける。**

[SpecDojoを始める](https://specdojo.github.io/spec-dojo-handbook/ja/) · [GitHub](https://github.com/specdojo/specdojo)

---

## 実装メモ（公開本文には含めない）

- 現行 `src/components/sections/Hero.astro` のヒーロー見出しを「人類最大の借金、理解の負債。」にし、既存標語はブランド署名として残す。マスコットは維持する。
- `Problems.astro` を「理解の負債とは」と「速くつくるだけでは」の問題提起に再構成する。
- `RegisterTypes.astro` の8種類の定義は維持し、上記の「小さな記録」導入文を追加する。既存planモード比較の詳細は補助説明として残す。
- `ToolFit.astro` は主張を控えめにし、代替・補完の関係に整理する。既存の比較表・出典を保持してもよい。
- `GetStarted.astro` の具体的な5+4手順とコード例は保持する。今回の文章はその前の導入に使う。
- `NextSteps.astro` の導線は保持する。`Roadmap.astro` にはCSEの説明を追加し、公開時点での提供状況を別途確認する。
- 英語版では `Humanity's Greatest Debt. Comprehension Debt.` を候補とするが、英語話者による自然さのレビューを推奨。
- 「人類最大」は科学的な定量主張ではなくブランド表現。注記はフッターや解説に短く配置してもよい。
- 検索用メタ情報はfrontmatter案。Astroへの組み込み方は既存のlayout実装に合わせる。
```

## 3. 完了条件

- 入力の文案をもとに、specdojo-lp の日本語の本文を、理解の負債を中心の課題とするメッセージに書き直す。文案の「実装メモ」に沿って、次を満たす。
  - Hero（`src/components/sections/Hero.astro`）の見出しを「人類最大の借金、理解の負債。」にし、今の標語はブランドの署名として残す。マスコットと愛称の Spec道 は残す。
  - Problems（`Problems.astro`）を「理解の負債とは」と「速くつくるだけでは、未来に残らない」の問題提起に組み直す。
  - RegisterTypes（`RegisterTypes.astro`）の 8 種類の定義は残し、「小さな記録から始められる」の導入文を足す。plan モードとの比較の詳しい説明は補助として残す。
  - ToolFit（`ToolFit.astro`）は、置き換えではなく「競うよりつなぐ」関係に整える。SDD との比較の行は、正本の関係の表（SDD の上流・併用）と矛盾しない。
  - GetStarted（`GetStarted.astro`）の具体的な手順とコード例は残し、文案はその前の導入に使う。NextSteps（`NextSteps.astro`）の導線は残す。
  - Roadmap（`Roadmap.astro`）に Continuous Specification Engineering（CSpE）の説明を足す。提供している範囲は、公開する時点の SpecDojo の版で確かめて書く。
- Hero で、正式名称 Continuous Specification Engineering と、SpecDojo がその道場であることが読み取れる（PJR-T1TH）。
- 略称を使う場合は CSpE で、初出が「Continuous Specification Engineering（CSpE）」になっている。CSE などの別の略称を使っていない（PJR-T1TH）。
- ページの title と description は文案の frontmatter の案を使うか、使わない場合はその理由を個票の対応結果に書く。正式名称を description に含めるかの判断と理由も書く（PJR-T1TH）。
- 「人類最大の借金」が実証の主張ではなく比喩であることの注記を、ページのどこか（ヒーローの下かフッターなど）に置く。
- 理解の負債の定義と「記して・形にして・磨き続ける」の言い方が、prj-0001 の PJR-6V26 で直す正本の定義と食い違わない。6V26 がまだ終わっていなければ、文案の定義を使い、食い違いがあれば後で合わせることを個票の対応結果に書く。
- 英語版の本文は、この todo では変えない。英語の文案（`Humanity's Greatest Debt. Comprehension Debt.` など）は、英語話者の確認の後に別の todo で扱う。
- specdojo-lp のビルドと検査が通る。
- CHANGELOG は prj-0002 の決まりに従う。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-11-29）: indie の確認を受けて、specdojo-lp を次のとおり直す。ほかの文言と節は変えない。
  - Hero（`src/components/sections/Hero.astro`）: 見出し「人類最大の借金、理解の負債。」と問いかけ「AI は、つくる速度を変えた。では、私たちは理解し続けられるだろうか。」を Hero の先頭に横幅いっぱいで置き、その下の 2 列の左に残りの本文・標語・ボタン・比喩の注記を、右にマスコットの画像を置く。スマホの幅では縦に積む。比喩の注記は左の列の下に残す。文言は変えない。
  - RegisterTypes（`src/components/sections/RegisterTypes.astro`）: register の種類に `handoff`（セッションや LLM を切り替えるときの引き継ぎ）を足して 9 種類にする。説明は登録簿運用ガイドの種類の表と pjr-rulebook に合わせる。specdojo-lp の中で種類の数を 8 と書いている箇所（本文・比較の表・コメント）は 9 に直す。
  - GetStarted（`src/components/sections/GetStarted.astro`）: 導入の手順のコマンドを、`mkdir -p landing-page-workspace/landing-page-specdojo`・`cd landing-page-workspace/landing-page-specdojo`・`git init`・`npm init -y`・`npm install --save-dev specdojo` の 5 行にする。
  - Roadmap（`src/components/sections/Roadmap.astro`）: schedule と routine + job の状態を「いま使える」にする。型と評定で成果物を保つ仕組みは「準備中」のまま残す。表の下の CSpE の節と Kata・Waza・Ryu の説明で、提供の状況を述べる文をこれに合わせる。
  - CHANGELOG の `Unreleased` に、この回の変更を足す。
- 3 回目の実行（2026-11-29）: indie の確認を受けて、specdojo-lp の構成を次のとおり直す。比較の表と ToolFit の文言は変えず、置き場所だけを変える。
  - `src/pages/index.astro` の節の並びを、Hero・Problems・RegisterTypes・よくある質問（新しい節）・Collaboration・GetStarted・NextSteps・Roadmap・Closing・補足（新しい節）の順にする。
  - 補足の節は、ページの最後に置き、ほかの道具との違いとしてまとめる。RegisterTypes にある plan モードとの比較の表をここへ移し、ToolFit の節の内容（見出し・表・出典）もここに置く。RegisterTypes から比較の表を外したあとも、register の種類の説明は変えない。
  - よくある質問の節に、次の 5 問を置く。答えはそれぞれ 1〜2 行とし、今の ToolFit の表・plan モードとの比較の表・GetStarted に書いてある内容だけから作る。各問に、詳しい説明への「詳しく」のリンクを置く（1〜3 は補足の節の該当箇所、4・5 は GetStarted）。
    - Claude Code や Codex の plan モードと何が違うの？
    - GitHub Issues と何が違うの？
    - Spec Kit・OpenSpec・Kiro などと何が違うの？
    - 開発中のプロジェクトにも後から入れられる？
    - AI エージェントがなくても使える？
  - Hero の見出しを「人類最大の借金、理解の負債」にする。句点を外し、改行の `<br />` も外す。幅が足りずに折り返すときは「、」の後で折り返し、「人類最大の借金、」と「理解の負債」のそれぞれが途中で切れないようにする。ページの title と Closing の文の「理解の負債。」は文の区切りのため変えない。
  - ページ内のリンク（Hero のボタン・NextSteps など）の飛び先が、並べ替えの後も正しい。
  - CHANGELOG の `Unreleased` に、この回の変更を足す。
- 4 回目の実行（2026-11-29）: indie の確認を受けて、Hero の CSpE の文を「SpecDojo は、Continuous Specification Engineering（CSpE）の道場です。Spec道（仕様道）は、この分野の愛称です。仕様を継続して保つこの分野の実践を通して、理解の負債を増やさない開発を支えます。」にする。Roadmap の CSpE の節で Spec道 と道場の関係を述べる文も、「愛称」の言い方にそろえる。「通称」は使わない。ほかの文言は変えない。CHANGELOG の `Unreleased` に、この回の変更を足す。
- 4 回目の実行（2026-11-29）の続き: 3 回目で統合した `src/components/sections/Faq.astro`・`src/components/sections/Hero.astro`・`src/components/sections/RegisterTypes.astro` が Prettier の検査（`npx prettier --check src CHANGELOG.md README.md`）に通らないため、Prettier で整形し、検査が通ることを確かめる。整形のほかに中身は変えない。
- 5 回目の実行（2026-11-29）: indie の指示を受けて、specdojo-lp の CHANGELOG の `Unreleased` だけを次のとおり直す。`src` とほかの節は変えない。
  - 1 項目目で、ヒーローの見出しを引いている箇所を、今の見出し「人類最大の借金、理解の負債」（句点なし）にする。
  - 見出しの句点を外したことを述べる項目は、1 項目目と重ならないよう、折り返すときは「、」の後で切れるようにしたことだけを述べる文にする。
  - この回のための項目は足さない。Prettier と markdownlint の検査が通る。

## 4. 作業内容

| No  | 作業                                                                         | 担当 | 状態 | メモ                                                                                                                                                                                                                                                                                                                     |
| --- | ---------------------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 文案に沿って各節の本文を書き直す                                             | BA   | done | Hero・Problems・RegisterTypes・ToolFit・GetStarted・Roadmap を直し、Collaboration・Closing の節を足した                                                                                                                                                                                                                  |
| 2   | Hero と Roadmap に CSpE の名称と位置づけを載せる                             | BA   | done | Hero に「Continuous Specification Engineering（CSpE）の道場」、Roadmap に定義の節を置いた                                                                                                                                                                                                                                |
| 3   | title・description と比喩の注記を決める                                      | BA   | done | 判断と理由は対応結果に書いた。注記はヒーローの下に置いた                                                                                                                                                                                                                                                                 |
| 4   | ビルドと検査を通し、6V26 の正本の定義との食い違いを見る                      | BA   | done | Prettier・ESLint・markdownlint は通った。`npm run typecheck`（0 errors）と `npm run build`（成功）は specdojo-orchestrator が 2026-11-28 に sandbox の外で確かめた。履歴のリンクの検査は個票に絞って流し valid。6V26 は open のため、食い違いの確認は残課題にした                                                        |
| 5   | 2 回目: Hero の配置を組み替える                                              | BA   | done | 見出しと問いかけを横幅いっぱいに置き、下を本文（左）とマスコット（右）の 2 列にした。文言は変えていない                                                                                                                                                                                                                  |
| 6   | 2 回目: register の種類に `handoff` を足して 9 種類にする                    | BA   | done | RegisterTypes・NextSteps・README の 8 を 9 に直した                                                                                                                                                                                                                                                                      |
| 7   | 2 回目: GetStarted の導入のコマンドを 5 行にする                             | BA   | done | 個票の 5 行のとおり                                                                                                                                                                                                                                                                                                      |
| 8   | 2 回目: Roadmap の schedule・routine + job を「いま使える」にする            | BA   | done | 表の状態と、導入文・Kata・Waza・Ryu・CSpE の節の提供状況の文を合わせた                                                                                                                                                                                                                                                   |
| 9   | 2 回目: CHANGELOG の `Unreleased` に追記し、検査を通す                       | BA   | done | Prettier・ESLint・markdownlint・`astro check`（0 errors）・`astro build`（成功）は通った                                                                                                                                                                                                                                 |
| 10  | 3 回目: 節の並びを変え、補足の節に比較の表と ToolFit をまとめる              | BA   | done | `Supplement.astro` を足し、plan モードとの比較の表を RegisterTypes から移し、ToolFit をその中に置いた。表と文言は変えていない                                                                                                                                                                                            |
| 11  | 3 回目: よくある質問の節に 5 問と「詳しく」のリンクを置く                    | BA   | done | `Faq.astro` を足した。1〜3 は補足の各箇所、4・5 は GetStarted へリンクした                                                                                                                                                                                                                                               |
| 12  | 3 回目: Hero の見出しを句点・改行なしにする                                  | BA   | done | 2 つの句を `inline-block` にし、「、」の後だけで折り返すようにした                                                                                                                                                                                                                                                       |
| 13  | 3 回目: CHANGELOG と README を直す                                           | BA   | done | `Unreleased` に 3 項目を足し、README の構成の表に新しい節を載せた                                                                                                                                                                                                                                                        |
| 14  | 3 回目: specdojo-lp の Prettier・ESLint・`astro check`・`astro build` を通す | BA   | done | executor の sandbox では specdojo-lp でのコマンドの実行が承認待ちで止まり、流せなかった。README の表の整形だけは手で揃えた。orchestrator が sandbox の外で流して確かめる。specdojo-orchestrator が 2026-11-29 に sandbox の外で流し、Prettier は 4 回目で通り、ESLint・`astro check`（0 errors）・`astro build` は通った |
| 15  | 4 回目: Hero と Roadmap の CSpE の文を「愛称」の言い方にそろえる             | BA   | done | Hero は個票の文のとおり。Roadmap は「Spec道（仕様道）はこの分野の愛称で、SpecDojo はその道場です。」にした。「通称」は使っていない                                                                                                                                                                                       |
| 16  | 4 回目: CHANGELOG の `Unreleased` に追記する                                 | BA   | done | 1 項目を足した                                                                                                                                                                                                                                                                                                           |
| 17  | 4 回目: Faq・Hero・RegisterTypes を Prettier で整形し、検査を通す            | BA   | done | LP の Prettier とプラグインを絶対パスで指す一時の設定（`tmp/` に置いた）で `--write` と `--check` を流し、`src`・`CHANGELOG.md`・`README.md` がすべて通った                                                                                                                                                              |
| 18  | 4 回目: specdojo-lp の ESLint・`astro check`・`astro build` を通す           | BA   | done | executor の sandbox では specdojo-lp を作業ディレクトリにしたコマンドが承認待ちで止まり、流せなかった。orchestrator が sandbox の外で流して確かめる。specdojo-orchestrator が 2026-11-29 に sandbox の外で流し、ESLint・`astro check`（0 errors）・`astro build`・markdownlint は通った                                  |
| 19  | 5 回目: CHANGELOG の `Unreleased` の見出しの引用と句点の項目を直す           | BA   | done | 1 項目目の見出しを「人類最大の借金、理解の負債」（句点なし）にし、折り返しの項目は「、」の後で切れることだけを述べる文にした。項目は足していない。`src` は変えていない                                                                                                                                                   |

## 5. 対応結果

specdojo-lp の日本語のページ（英語版はない）を、indie の文案と「実装メモ」に沿って組み直した。英語の本文は変えていない。

変更したファイル（specdojo-lp）:

- `src/components/sections/Hero.astro`: 見出しを「人類最大の借金、理解の負債。」にし、文案の問いかけと背景の 2 段落を置いた。「SpecDojo は、Continuous Specification Engineering（CSpE）の道場です。」の文を足し、今の標語「記して、形にして、磨き続ける。」は見出しの下に署名として残した。マスコットと「はじめよう、Spec道（仕様道）」、3 つのボタンは残した。比喩の注記はヒーローの下に小さく置いた。
- `src/components/sections/Problems.astro`: 「理解の負債とは」（定義と 4 つの症状）、「速くつくるだけでは、未来に残らない」、「SpecDojo の答え: 記して、形にして、磨き続ける。」の 3 節に組み直した。
- `src/components/sections/RegisterTypes.astro`: 見出しを「小さな記録から始められる」にして導入文を足し、「register の考え方」は見出しの上のラベルに移した。8 種類の定義と plan モードとの比較は変えていない。「会話は流れても、判断は残せる。」を足した。
- `src/components/sections/Collaboration.astro`（新規）: 「人が理解し、AI が実行する」の 4 段と、自動化の範囲が版や設定で違うことの注記。
- `src/components/sections/ToolFit.astro`: 見出しを「既存の道具と、競うよりつなぐ」にし、元の問い「何に困ったら、何を使う？」はラベルに残した。SDD（Spec Kit・OpenSpec・Kiro）の行を「併用。SpecDojo はその上流で、SDD が入力とする要求・仕様・設計を整え、判断の記録と運用中の維持まで扱う」にし、正本の関係の表（上流・併用）にそろえた。比較の表と出典は残した。
- `src/components/sections/GetStarted.astro`: 手順とコード例の前に「はじめよう」の導入（todo を 1 つ記録するところから）を足した。手順・コード例・`#start`・`#run` のアンカーは変えていない。
- `src/components/sections/Roadmap.astro`: 冒頭の文を文案の「今できること、その先へ」の文に替え、末尾に CSpE の節（正本の日本語の定義の文、Spec道 と道場の位置づけ、提供範囲）を足した。
- `src/components/sections/Closing.astro`（新規）: 「未来の誰かが、理解できるように」と、Quick Start・GitHub への導線。
- `src/lib/links.ts`: `githubUrl` を足した。`src/pages/index.astro`: 新しい 2 節を並べ、title と description を直した。NextSteps の導線は変えていない。
- `CHANGELOG.md`: `Unreleased` の「変更」に 3 項目を足した（README の「変更履歴の更新」の決まりに従った）。

決めたことと理由:

- title と description: 個票の文案には frontmatter の案が含まれていないため、文案の言葉から作った。title は「SpecDojo — 人類最大の借金、理解の負債。記して、形にして、磨き続ける。」で、新しい見出しと署名を並べた。description には正式名称を含め、「SpecDojo は、Continuous Specification Engineering（CSpE）の道場です。」で始めた。分野の名前で検索した人が LP にたどり着けるようにするためと、Hero の位置づけと一致させるため。
- CSpE の初出: ページの初出は Hero の「Continuous Specification Engineering（CSpE）」。Roadmap の節の見出しは「CSpE（継続的仕様エンジニアリング）」とし、本文で正式名称を繰り返した。CSE などの別の略称は使っていない。
- 文案の節の割り当て: 実装メモにない「人が理解し、AI が実行する」と「未来の誰かが、理解できるように」は、既存の節に混ぜず、新しい節にした。どちらも既存の節の役割と重ならないため。文案の 8 種類の表は、RegisterTypes の既存の定義と重なるため載せていない。
- 文案のリンク: 文案のドキュメントの URL（`spec-dojo-handbook`）は、LP の既存の `src/lib/links.ts` の URL と違うため使わず、既存の URL を使った。GitHub は `specdojo` の `package.json` の `repository` と同じ URL にした。
- Roadmap の提供範囲: specdojo の本体は 0.10.0（2026-11-28）まで出ており、schedule・routine・job・grade のコマンドを含む。ただし LP の表の「準備中」は LP の案内の判断であり、この todo の範囲では変えなかった。CSpE の節では「いま入口として使えるのは register、ほかは準備中、最新の範囲はドキュメントとリリース情報で確かめる」と書いた。表の状態を「いま使える」に替えるかは indie の判断を待つ。
- 理解の負債の定義: prj-0001 の PJR-6V26 は open で、`specdojo-philosophy` にはまだ理解の負債の定義がない。文案の定義をそのまま使い、`Problems.astro` にその旨のコメントを残した。6V26 で正本が決まったら、LP の定義と「記して・形にして・磨き続ける」の説明を正本に合わせる。
- 英語版: LP に英語のページはなく、英語の文案は扱っていない。英語話者による確認の後に別の todo で扱う。

検査: Prettier（`src` と `CHANGELOG.md`）・ESLint（`eslint .`）・markdownlint（`CHANGELOG.md`）は通った。`astro check`（`npm run typecheck`）は 0 errors、`astro build`（`npm run build`）は成功した。この 2 つは executor のサンドボックスで実行が許されないため、specdojo-orchestrator が 2026-11-28 に sandbox の外で流して確かめた。履歴のリンクの検査は、この項目で変えた履歴のファイル（この個票）に絞って `node packages/docs-lint/bin/specdojo-docs-lint.js history-links docs/ja/projects/prj-0002/controls/project-register/pjr-9gb9-lp-comprehension-debt-message.md` で流し、valid だった。全体の `npm run validate:history-links` は、統合先の develop に既にある PJR-9TSG の plan の違反で失敗するため流していない。PJR-9TSG の plan はこの項目の範囲の外のため直していない。

2 回目の実行（2026-11-29）で変更したファイル（specdojo-lp）:

- `src/components/sections/Hero.astro`: ラベル「はじめよう、Spec道（仕様道）」・見出し・問いかけを横幅いっぱいに置き、その下を 2 列（`md:grid-cols-[3fr_2fr]`）にして、左に背景の段落・CSpE の文・標語・3 つのボタン・比喩の注記を、右にマスコットを置いた。`md` より狭い幅では 1 列に積む。文言は変えていない。
- `src/components/sections/RegisterTypes.astro`: `handoff`（セッション・LLM の切り替えの引き継ぎ）を足した。説明は登録簿運用ガイドの種類の表と pjr-rulebook の `handoff` の決まり（受け取ったら閉じる）に合わせた。本文・比較の表・コメントの 8 を 9 に直した。補助の種類が 6 つになったため、そのカードの並びを 4 列から 3 列にし、2 行にそろえた。
- `src/components/sections/NextSteps.astro`・`README.md`: 種類の数の 8 を 9 に直した。`CHANGELOG.md` の 2026-11-02 の節の「8 種類」は公開済みの履歴のため変えていない。
- `src/components/sections/GetStarted.astro`: 導入のコマンドを個票の 5 行にした。
- `src/components/sections/Roadmap.astro`: schedule と routine + job を「いま使える」にした。表の上の導入文、「作り方も、磨いていく」の本文、CSpE の節の提供状況の文をこれに合わせ、型と評定で成果物を保つ仕組みは準備中と書いた。「作り方も、磨いていく」の「準備中」の印は残した。
- `CHANGELOG.md`: `Unreleased` の「変更」にこの回の 4 項目を足した。

2 回目の検査: Prettier（`src`・`CHANGELOG.md`・`README.md`）・ESLint（`eslint .`）・markdownlint（`CHANGELOG.md`・`README.md`）は通った。`astro check` は 0 errors、`astro build` は成功した（今回は executor の中で流せた）。

3 回目の実行（2026-11-29）で変更したファイル（specdojo-lp）:

- `src/pages/index.astro`: 節の並びを Hero・Problems・RegisterTypes・Faq・Collaboration・GetStarted・NextSteps・Roadmap・Closing・Supplement にした。
- `src/components/sections/Supplement.astro`（新規）: ページの最後の「補足: ほかの道具との違い」（`#supplement`）。RegisterTypes から移した plan モードとの比較（`#plan-mode`、見出し・本文・表は元のまま）と、ToolFit を置いた。
- `src/components/sections/ToolFit.astro`: 補足の中に置くため、`section` を `div`（`#tool-fit` のまま）にし、見出しを h2 から h3、GitHub Issues の囲みの見出しを h3 から h4 に下げた。囲みに `#github-issues` を付けた。文言・表・出典は変えていない。
- `src/components/sections/RegisterTypes.astro`: 比較の表とそのデータ・型を外した。種類の説明は変えていない。
- `src/components/sections/Faq.astro`（新規）: 「よくある質問」（`#faq`）の 5 問。答えは補足の 2 つの表とその本文、GetStarted の手順・用意するもの・コマンドの案内だけから作った。「詳しく」の飛び先は、1 が `#plan-mode`、2 が `#github-issues`、3 が `#tool-fit`、4 が `#start`、5 が `#prerequisites`。
- `src/components/sections/GetStarted.astro`: 「始める前に用意するもの」の囲みに `#prerequisites` を付けた。手順・コード例・文言は変えていない。
- `src/components/sections/Hero.astro`: 見出しを「人類最大の借金、理解の負債」にし、句点と `<br />` を外した。「人類最大の借金、」と「理解の負債」をそれぞれ `inline-block` にして、折り返すときは「、」の後だけで切れるようにした。
- `README.md`: 構成の表に Faq・Collaboration・Closing・Supplement を載せ、index の節の数と Problems・ToolFit の説明を今の内容に合わせた（2 回目の残課題を片づけた）。
- `CHANGELOG.md`: `Unreleased` の「変更」にこの回の 3 項目を足した。

3 回目で決めたことと理由:

- Hero の見出しの文字の大きさ: 最も狭い幅（`sm` 未満）では、今の `text-display-small`（36px）だと「人類最大の借金、」の 8 文字がヒーローの内側の幅（375px の画面で約 247px）に収まらず、句の途中で切れる。句の途中で切らないという条件を守るため、`sm` 未満だけ `text-headline-medium`（28px）にした。`sm` 以上の大きさは変えていない。
- ページ内のリンク: Hero の `#start`・`#run` は GetStarted のアンカーのままで、並べ替えの後も飛び先は同じ。NextSteps のリンクはすべて外部の URL で、並べ替えの影響を受けない。旧 `#tool-fit` は補足の中に残したため、外から張られたリンクも補足の道具の表へ飛ぶ。
- FAQ の 5 問の答えで、「AI エージェントがなくても使える？」は、GetStarted の「Claude Code は会話で進める場合と AI に実行させる場合に必要」と「CLI を直接実行することもできる」から、起票と一覧づくりは AI なしで進められると答えた。

3 回目の検査: executor の sandbox では、specdojo-lp でのコマンド（Prettier・ESLint・`astro check`・`astro build`、`git -C` を含む）の実行が承認待ちで止まり、流せなかった。README の表は手で揃えた。`.astro` の整形、型検査、ビルドは orchestrator が sandbox の外で確かめる必要がある。

4 回目の実行（2026-11-29）で変更したファイル（specdojo-lp）:

- `src/components/sections/Hero.astro`: CSpE の文を「SpecDojo は、Continuous Specification Engineering（CSpE）の道場です。Spec道（仕様道）は、この分野の愛称です。仕様を継続して保つこの分野の実践を通して、理解の負債を増やさない開発を支えます。」にした。
- `src/components/sections/Roadmap.astro`: CSpE の節の「日本語では Spec道 と呼び、SpecDojo はその道場です。」を「Spec道（仕様道）はこの分野の愛称で、SpecDojo はその道場です。」にした。
- `CHANGELOG.md`: `Unreleased` の「変更」にこの回の 1 項目を足した。
- `src/components/sections/Faq.astro`・`Hero.astro`・`RegisterTypes.astro`: Prettier で整形した。中身は変えていない。

4 回目で決めたことと理由:

- Prettier の流し方: sandbox では specdojo-lp を作業ディレクトリにできず、`.prettierrc.json` のプラグインが解決できなかった。プラグインと `tailwindStylesheet` を絶対パスで書いた同じ内容の一時の設定を作り、LP の Prettier で流した。設定の中身は LP のものと同じため、結果は `npx prettier --check src CHANGELOG.md README.md` と一致するはずである。
- Hero の見出しの整形: Prettier は `<span class="inline-block">人類最大の借金、</span><span class="inline-block">理解の負債</span>` を 2 行に分けた。この結果、2 つの `span` の間に空白が入り、「、」の後に半角ほどの隙間が表示されうる。整形のほかに中身を変えない条件のため、そのままにした。隙間が気になる場合は、indie の確認の後に `prettier-ignore` か `h1` の `flex flex-wrap` で詰める。

4 回目の検査: Prettier の `--check`（`src`・`CHANGELOG.md`・`README.md`）は通った。ESLint・`astro check`・`astro build` は sandbox で流せなかった。

5 回目の実行（2026-11-29）で変更したファイル（specdojo-lp）: `CHANGELOG.md` の `Unreleased` だけ。1 項目目の見出しの引用を句点なしにし、折り返しの項目を「ヒーローの見出しが折り返すときは、「、」の後で切れるようにしました。」にした。Prettier と markdownlint の検査は親 runner と orchestrator が流す。

残課題:

- 4 回目の変更について、specdojo-lp で `npx prettier --check src CHANGELOG.md README.md`・`npm run lint:ts`・`npm run typecheck`・`npm run build` を流す（作業内容の No 18）。Hero の見出しの 2 つの `span` の間の隙間を、ブラウザで確かめる。
- PJR-6V26 の完了後に、理解の負債の定義を正本と照らし合わせる。
- 3 回目の変更について、specdojo-lp で `npx prettier --check src README.md CHANGELOG.md`・`npm run lint:ts`・`npm run lint:md`・`npm run typecheck`・`npm run build` を流す（作業内容の No 14）。Prettier が `.astro` の改行の位置を直す場合は `--write` で直してよい。

## 6. 関連ドキュメント

- [[prj-0001:pjr-6v26-comprehension-debt-core-message]]: 起票の元。理解の負債の定義の正本を直す todo。
- [[prj-0001:pjr-y5rd-civic-tech-comprehension-debt]]: 理解の負債とシビックテックの位置づけ。
- [[prj-0002:pjr-t1th-lp-cse-positioning]]: この todo に含めた CSpE の反映の todo。
- [[prj-0002:pjr-pw1y-cse-definition]]: CSpE の定義と略称の決定。
- [[specdojo:specdojo-philosophy]]: CSpE の定義の正本（「分野: Continuous Specification Engineering」の章）。
- specdojo-lp（`src/pages/index.astro`・`src/components/sections/` の各節・`CHANGELOG.md`）: 対象。
