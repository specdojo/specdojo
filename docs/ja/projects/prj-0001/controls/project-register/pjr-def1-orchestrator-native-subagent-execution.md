---
specdojo:
  id: prj-0001:pjr-def1-orchestrator-native-subagent-execution
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: decided
  priority: high
  owner: PO
  registered_at: "2026-11-21T02:20:55Z"
  completed_at: "2026-12-04T10:49:22Z"
  conclusion: 案 D。runner が改変していない agent の CLI を利用者自身のログインで起動する方式を既定として続け、対話の中では skill specdojo-exec-in-session を使う。親の agent が subagent で項目を流す試作（PJR-R7ZC）は見送る
  derived_from:
    - PJR-5V0T
---

# PJR-DEF1 親の agent が subagent で項目を実行する方式を採るか

## 1. 背景

利用者が起動した agy・Claude Code・Codex を親にし、skill と subagent で register の項目と schedule のタスクを実行し、SpecDojo は段ごとのコマンドとして呼ばれる方式を採るかを決める

## 2. 入力

- 利用者の提案（2026-11-21）: specdojo の runner が agy -p を起動する代わりに、agy を orchestrator として立ち上げ、agy の subagent で todo を実行する。skill を用意する。claude・codex も同様にし、schedule の実行も同様にする
- Antigravity の FAQ（<https://antigravity.google/docs/faq>）は、他社のソフトから Antigravity を使うことと、agy を他社の agent や application の中に包むことを禁じる。利用者が起動した agy が skill（<https://antigravity.google/docs/skills>）で SpecDojo の CLI を呼ぶ形はこれに当たらない。ただし Additional Terms Section 6 の「using the Service in connection with products not provided by us」は広く読めるため、本格的に使う前に Google に確かめるかを決める
- Claude: 2026-02 に Consumer Terms が明確になり、Free・Pro・Max の OAuth を他の product・tool・service（Agent SDK を含む）で使うことは禁止（<https://www.theregister.com/software/2026/02/20/anthropic-clarifies-ban-on-third-party-tool-access-to-claude/5014546>）。公式の claude -p を他社の orchestrator から起動する形の扱いを明記した一次情報は見つかっていない
- Codex: ChatGPT のログインで他社のツールから codex exec を起動することを禁じる記載は見つかっていない。公式の規約の一次情報は未確認
- 方式の利点: 規約の不確かさが小さい。保護された設定の検査・commit の許可リスト・親の検証は SpecDojo の段のコマンドに残せる。欠点: 無人の夜間の実行ができず親のセッションが要る。並列と rate limit の切り替えは親の agent に依る。evidence が subagent の自己申告になる
- オーケストレーターの調べ直し（2026-12-04、Claude）: Claude Code の公式の Legal and compliance（<https://code.claude.com/docs/en/legal-and-compliance>）は、OAuth を Claude Code と Anthropic の native のアプリの通常の利用に限り、第三者の製品が Claude.ai のログインを組み込むことや、利用者に代わって Free・Pro・Max・Ultra の資格情報で要求を中継することを禁じる。一方で、利用者が改変していない Claude Code の binary に自分の subscription でサインインすることは妨げないと明記する。Pro・Max・Ultra の利用量の上限は、Claude Code と Agent SDK の通常の個人の利用を前提とする。SpecDojo の runner が改変していない claude -p を利用者自身のログインで起動する今の形は、この範囲に収まると読める
- オーケストレーターの調べ直し（2026-12-04、Codex）: 非対話のモードの公式の説明（<https://learn.chatgpt.com/docs/non-interactive-mode>）は、codex exec は保存済みの CLI の認証を使い、自動化には API キーを既定として勧める。ChatGPT の利用者の認証で CI を流す形は、信頼できる runner の上の高度な使い方とし、公開や OSS のリポジトリでは使わないよう求める。第三者の orchestrator から起動することを禁じる記載はない
- オーケストレーターの調べ直し（2026-12-04、Antigravity）: FAQ（<https://antigravity.google/docs/faq>）は今、改変していない agy の headless の利用（agy -p）と、別の harness から tool や subagent として呼ぶことを許すと明記し、禁じるのは資格情報を第三者のソフトで直接使うこと、runtime の改変・迂回、raw model backend としての利用、共有・転売である。0.10.0 で agy の起動を外した前提（PJR-5V0T・PJR-N6FQ）が変わった可能性がある

## 3. 検討した選択肢

| 選択肢 | 内容                                                                                                                                                   | 利点                                                                                                             | 懸念                                                                                                                                                                            |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A      | 今の方式を続ける。SpecDojo の runner が改変していない agent の CLI（`claude -p`・`codex exec`・opencode）を利用者自身のログインで起動する              | 夜間に無人で流せる。並列・rate limit の切り替え・親の検証・evidence を runner が持つ。今の運用と配布物を変えない | 規約の解釈は一次情報で確かめ直したが、利用量の上限は「通常の個人の利用」が前提。provider の規約の変更を見張る必要が続く                                                         |
| B      | 方式を置き換える。利用者が起動した親の agent（Claude Code など）が skill と subagent で項目とタスクを実行し、SpecDojo は段ごとのコマンドとして呼ばれる | 規約上の不確かさが最も小さい。親の agent の機能（subagent・並列）を使える                                        | 無人の夜間の実行ができず、親のセッションが要る。並列と rate limit の切り替えが親の agent に依る。evidence が subagent の自己申告になる。runner と段のコマンドの作り直しが大きい |
| C      | A を既定にし、B を対話での追加の経路として足す（R7ZC の試作から始める）                                                                                | 夜間は A、対話の中では B と使い分けられる。B の利点を試しながら A を残せる                                       | 2 つの経路の保守が要る。段のコマンドの切り出しが要る                                                                                                                            |
| D      | A を既定にし、対話の中では既存の skill `specdojo-exec-in-session`（PJR-XZ9B・PJR-09HA）を使う。段のコマンドへの切り出し（R7ZC）は見送る                | 追加の実装が要らない。対話の中で自分か subagent で実装する手順は既にある                                         | 対話の中の実装は runner の検査（保護された設定・commit の許可リスト）を通らないため、skill の手順と人の確認に頼る                                                               |

## 4. 決定内容

案 D を採る。SpecDojo の runner が、改変していない agent の CLI を利用者自身のログインで起動する今の方式を既定として続ける。対話の中で項目を実装するときは、既存の skill `specdojo-exec-in-session`（PJR-XZ9B・PJR-09HA）を使う。段ごとのコマンドへの切り出しと、親の agent が subagent で項目を流す試作（PJR-R7ZC）は見送る。

## 5. 採択理由

- 方式 B を検討した一番の理由は規約の不確かさだったが、2026-12-04 に一次情報で確かめ直すと、Claude Code・Codex とも、改変していない CLI を利用者自身のログインで起動する今の方式は規約の範囲に収まると読めた（入力の調べ直しを参照）。
- B に移ると夜間の無人の実行を失い、evidence が subagent の自己申告になる。規約上の利点が小さくなった今、その代償に見合わない。
- 対話の中で自分か subagent で実装する手順は、skill として既にある。
- provider の規約の変更は今後も見張り、前提が変わったらこの決定を見直す。

## 6. 承認

| 項目     | 内容                                                               |
| -------- | ------------------------------------------------------------------ |
| 決定者   | indie（PO）                                                        |
| 決定日   | 2026-12-04                                                         |
| 承認方式 | commit                                                             |
| 証跡     | 対話のオーケストレーターのセッションでの利用者の回答（2026-12-04） |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容                                                                               |
| ---------- | ---------------------------------------------------------------------------------- |
| 影響範囲   | 実行の方式は今のまま。配布物・runner は変えない                                    |
| 必要な対応 | PJR-R7ZC（段ごとのコマンドと skill の試作）を見送る。provider の規約の変更を見張る |
| 追跡先     | PJR-R7ZC                                                                           |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
