---
specdojo:
  id: prj-0001:pjr-1sn2-kata-term-unify-and-heading-compat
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
  registered_at: "2026-12-05T00:03:07Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T02:07:52Z"
  conclusion: docs/ja/specdojo・用語集・src の書き出しの文言の「実践の型」「遂行の技」「実践の進め方」を「型」「技」「流（進め方）」にそろえ、exec-templates の見出しを「進め方と型の適用」に変えた。runner は新旧の見出しを読み、古い見出しは非推奨（外す版は _UNDECIDED_）。executor が保護された設定のため残したオーケストレーターの本文の 2 か所は、オーケストレーターが feature ブランチで直し orchestrator:sync で wrapper と雛形を作り直した（bd73e77fb8）。置き換え後に残るのは src の互換の読み取りと非推奨の説明の 3 か所だけ
  derived_from:
    - PJR-SV58
  depends_on:
    - PJR-V6SP
---

# PJR-1SN2 「実践の型」「遂行の技」「実践の進め方」の語と雛形の見出しをそろえ、runner に新旧の見出しを読ませる（SV58 の 3）

## 1. 概要

文書・src の書き出しの文言・用語集・exec-templates の見出しを「型」「技」「流（進め方）」にそろえ、見出し「進め方と実践の型の適用」を「進め方と型の適用」に変える。runner は新旧どちらの見出しも読む

## 2. 入力

- 利用者の判断（2026-12-05）: SV58 は案 B。担当は BA、期限は 12/17
- 2026-12-05 の数: docs/ja/specdojo の約 56 ファイルに「実践の型」、48 か所に「遂行の技」「実践の進め方」。見出し「進め方と実践の型の適用」は docs/ja/specdojo/exec-templates の 11 ファイル。src の書き出しの文言は 6 ファイル（src/exec/plans-core.ts・src/exec/results.ts・src/exec/review-kata.ts・src/catalog/build.ts・src/schedule/strategy-profiles.ts・src/schedule/strategy-generate-document.ts）
- src/exec/results.ts は 265・351・918 行付近で見出し「## 4. 進め方と実践の型の適用」を文字列で書き出し・探している
- PJR-T2X5 の決定: v1.0 まで破壊的な変更をしない。消す・変えるときは先に非推奨にして少なくとも 1 つの minor の版のあいだ残す

## 3. 完了条件

- `docs/ja/specdojo`・`templates`・用語集・`src` の書き出しの文言の「実践の型」「遂行の技」「実践の進め方」を、全体概要ガイドの定義（先行の項目で書く）に沿って「型」「技」「流（進め方）」に置き換える。4 種を指す箇所は「型の適用」「型（rulebook・recipe・sample・template）」など、8 種と区別できる言い方にする。`CHANGELOG.md` の過去の版の記述、`docs/ja/projects` の履歴の記録（plan・result・個票）、ガイドの `id` は変えない。
- `exec-templates` の見出し「進め方と実践の型の適用」を「進め方と型の適用」に変える。`src/exec/results.ts` など見出しを書き出す・探す処理は新しい見出しを書き出し、新旧どちらの見出しも読むようにする。古い見出しの読み取りは非推奨として残し、外す予定の版は `_UNDECIDED_` とする。
- 単体テストで、新しい見出しの書き出しと、古い見出しの result を今までどおり読めることを確かめる。既存のテストの期待値は新しい語に直す。
- 置き換えの後に、`docs/ja/specdojo`・`templates`・`src` に「実践の型」「遂行の技」「実践の進め方」が、互換の読み取りと非推奨の説明を除いて残っていないことを検索で確かめ、件数を個票の対応結果に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く（見出しの変更と古い見出しの非推奨を含める）。

## 4. 作業内容

| No  | 作業                                                       | 担当 | 状態 | メモ                                                                                                                     |
| --- | ---------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------ |
| 1   | `docs/ja/specdojo`・用語集・文書サイトの語を置き換える     | BA   | done | 4 種を指す箇所は「型の適用」「型（rulebook / recipe / sample / template）」にした                                        |
| 2   | `exec-templates` の見出しを「進め方と型の適用」に変える    | BA   | done | 11 ファイル。「新しく作る型」など他の見出しもそろえた                                                                    |
| 3   | `src` の書き出しの文言を直し、新旧の見出しを読ませる       | BA   | done | `results.ts`・`change-scope.ts` で古い見出しを非推奨として読む                                                           |
| 4   | 単体テストを足し、既存の期待値を直す                       | BA   | done | 新しい見出しの書き出し、古い見出しの result と plan の読み取り                                                           |
| 5   | 配る orchestrator の雛形（`templates/*`）の語を直す        | BA   | open | 本文の正本 `.agents/specdojo-orchestrator.agent.md` と保護された wrapper の同期が要るため、executor では変えず申し送った |
| 6   | 残りの件数を検索で確かめ、整形と executor が担う検査を行う | BA   | done | 件数は対応結果に記載。親の検証は runner が行う                                                                           |

## 5. 対応結果

### 実施内容

- 全体概要ガイドの「型の役割」の定義に沿って、`docs/ja/specdojo`（45 ファイル）・用語集（`gl-common`・`gl-planning`・`gl-quality`・`gl-register`・`gl-setup`）・`src` の書き出しの文言の「実践の型」「遂行の技」「実践の進め方」を「型」「技」「流（進め方）」に置き換えた。philosophy・reference の記述標準・用語集の Kata の注記など 4 種を指す箇所は「型の適用」や「型（rulebook / recipe / sample / template）」と書き、8 種と区別した。
- `exec-templates` の見出しと参照「進め方と実践の型の適用」を「進め方と型の適用」に、authoring 系の plan の見出し「新しく作る実践の型」を「新しく作る型」に変えた。
- `src/exec/results.ts` は新しい見出しを書き出す。古い見出しは非推奨の定数 `LEGACY_APPROACH_SECTION_HEADING` として残し、`findApproachSectionHeading` が新旧どちらも見つける。approach の無い実行では古い見出しの節も「進め方」の節に直す。`src/exec/run/change-scope.ts` は plan の見出し「新しく作る型」と古い「新しく作る実践の型」の両方を読む。古い見出しを外す版は _UNDECIDED_ とした。
- 単体テストに、新しい見出しの書き出し、古い見出しの result が記入済みと判定され新しい見出しで書き直されること、古い見出しの検出と置き換え、古い plan の見出しの読み取りを足した。既存のテストの期待値と文言は新しい語に直した。
- 文書サイトのサイドバーと `docs/ja/index.md` に残っていたガイドの古い題名を、PJR-V6SP の題名にそろえた。
- `CHANGELOG.md`、`docs/ja/projects` の履歴、ガイドの `id`、テストの入力に使う `tests/fixtures/yaml-pages` は変えていない。

### 残りの件数

置き換えの前は `docs/ja/specdojo`・`templates`・`src`・`tests` で 264 か所（75 ファイル）。置き換えの後、`docs/ja/specdojo`・`templates`・`src` に残るのは 13 か所。

- `src` の 3 か所: 互換の読み取り（`results.ts` の定数と正規表現）と非推奨の説明（`change-scope.ts` のコメント）。
- `templates` の 10 か所: 配る orchestrator の雛形 5 ファイルの「実践の型（kata）」が各 2 か所。本文の正本 `.agents/specdojo-orchestrator.agent.md` と同期の検査があり、同期先に保護された wrapper（`.github/agents/`・`.claude/`・`.codex/`・`.opencode/`）を含むため、executor では変えなかった。
- `docs/ja/specdojo` は 0 か所。

### 申し送り

- `.agents/specdojo-orchestrator.agent.md` の「実践の型（kata）」2 か所（表の行と見出し「実践の型（kata）の扱い」）を「型（kata）」に直し、`npm run orchestrator:sync` で wrapper と `templates/*` の雛形を作り直す。保護された設定を含むため、オーケストレーターが行う。
- 古い見出しの読み取りを外す版は _UNDECIDED_。PJR-T2X5 により少なくとも 1 つの minor の版のあいだ残す。

### CHANGELOG に書く事項

- 区分: 型と文書
  - 行の文案: 文書・用語集・CLI の書き出しの語「実践の型」「遂行の技」「実践の進め方」を「型」「技」「流（進め方）」にそろえました。exec plan が rulebook・recipe・sample・template を基準にすることは「型の適用」と呼びます（PJR-1SN2）。
- 区分: 変更
  - 行の文案: edit result の第4章の見出しを「進め方と実践の型の適用」から「進め方と型の適用」に変えました。plan の見出し「新しく作る実践の型」も「新しく作る型」に変えました（PJR-1SN2）。
- 区分: 非推奨
  - 行の文案: 古い見出し「進め方と実践の型の適用」「新しく作る実践の型」は引き続き読みますが非推奨です。外す版は未定です（PJR-1SN2）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-sv58-kata-term-unify|PJR-SV58 型の語の定義と移行の決定]]
- [[prj-0001:pjr-v6sp-kata-waza-ryu-guides-restructure|PJR-V6SP 型・技・流のガイドの整理]]
- [[specdojo:specdojo-overview-guide|全体概要ガイド]]
- [[specdojo:ryu-guide|流（進め方）ガイド]]
