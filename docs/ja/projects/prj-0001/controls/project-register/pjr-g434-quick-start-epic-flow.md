---
specdojo:
  id: prj-0001:pjr-g434-quick-start-epic-flow
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T14:25:55Z"
  due_on: "2026-12-10"
  block_reason: "executor reported incomplete: 入門ガイド（ja）の第5章で、2回目の指摘3点を直した。例の domain を雛形のある `glossary` にして確かめ方を書き、`pm-roles.yaml`・`pm-members.yaml` の作り方を書き、strategy-planning の段に個票の `--input` で `--default-owner` を渡す手順を…"
---

# PJR-G434 入門ガイドの schedule への展開を、epic から始める正規の手順に直す

## 1. 概要

入門ガイドの成果物カタログから schedule へ展開する節が、epic を経ない古い流れのままで、空のリポジトリでは strategy を作れない。epic から始める正規の手順に書き直す。

## 2. 入力

- 空のリポジトリで入門ガイドの手順を流すと、schedule strategy generate が `approach_rules`・`owner_rules` の空で止まった（2026-12-01 の確認）。正規の手順は epic から始める（2026-12-01 の利用者の指摘）。

## 3. 完了条件

- 入門ガイドの「成果物カタログから schedule へ展開する」の節を、全体概要ガイドの「schedule で一気に作る流れ」の正規の手順に書き直す。epic の起票（track と範囲）→ 子 todo の catalog-planning で成果物カタログを作る → 子 todo の strategy-planning で strategy（`approach_rules` を含む）を作る → `schedule build` → `exec run --auto --track` の順にし、各段の対話の例とコマンドを今の CLI に合わせる。
- 空のリポジトリ（`npm pack` した今の版を入れたもの）で、書き直した手順を通しで流し、strategy と track が作れて、ready のタスクが出るところまでを確かめる。agent を起動する段は、executor の sandbox で流せなければ手順の確かめに留め、何を確かめたかを個票の対応結果に書く。
- 手順の途中で CLI が止まる点（epic の無い `schedule strategy generate` が `approach_rules`・`owner_rules` の空で止まるなど）は、案内のメッセージで次にすることが分かるかを確かめ、分からなければ直す案を個票の対応結果に書く（CLI の直しは別の項目にする）。
- 英語版の入門ガイドが同じ節を持つ場合は、古くなったことを示す（翻訳の直しは別の項目にする）。
- `npm run -s lint:md`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-02）: オーケストレーターが空のリポジトリで手順を通したときに止まった点を、入門ガイドの第5章（ja）で直す。PJR-QQYH で配布物の kata の grade の段は直った（統合済み）。
  - 例の domain `lp-spec` には雛形が無く、catalog-planning の `exec plan` が「No catalog template found for domain」で止まる。例を雛形のある domain（`glossary` など）にし、使える domain の名前を確かめる方法（今の CLI で出せるもの）を書く。
  - 前提の `pm-roles.yaml`・`pm-members.yaml` の作り方（`title`・`rulebook` が必須）が書かれていない。今の CLI で作る方法（雛形を出すコマンドなど）を実装と `--help` で確かめて書く。
  - `schedule strategy generate` が、主担当のロールを決められず止まる。`--default-owner` などで主担当を渡す方法を、strategy-planning の段の例に入れる。
  - 空のリポジトリでの通しは、executor の sandbox で流せなければ流さず、統合の後にオーケストレーターが行う。個票の対応結果には、直した点と、実装と `--help` で確かめた範囲を書く。

## 4. 作業内容

| No  | 作業                                                             | 担当 | 状態 | メモ                                                 |
| --- | ---------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------- |
| 1   | 入門ガイド第5章を epic 起点の正規の手順（5.1〜5.5）へ書き直す    | DEV  | done | `quick-start-guide.md`（ja）                         |
| 2   | 英語版の同じ節に、古くなったことを示す注記を足す                 | DEV  | done | 翻訳の直しは別の項目                                 |
| 3   | 空のリポジトリで手順を通しで流して確かめる                       | DEV  | open | sandbox の制約で流せず。対応結果に確かめた範囲を記載 |
| 4   | CLI の止まる点の案内を確かめ、直す案を書く                       | DEV  | done | 対応結果に記載（CLI の直しは別の項目）               |
| 5   | `npm run -s lint:md`・`npm run validate:history-links`・親の検証 | DEV  | open | 親 runner が実行する                                 |

## 5. 対応結果

### 5.1. 実施内容

- ja の入門ガイドの第5章を、`epic` の起票（track と範囲）→ 子 todo の `catalog-planning` → 子 todo の `strategy-planning`（`approach_rules` を含む）→ `schedule build` → `exec run --auto --track` の順に書き直した。各段の対話の例とコマンドは、`register add`・`exec run`・`schedule strategy generate` の現行の `--help` と、`src/exec/plans-planning.ts` の計画手順に合わせた。
- 旧版の `build --only schedule --track launch --force` は `schedule build --track launch --force` に、手動の claim / complete の流れは `exec run --auto --track` を主に直した（手動は人が担当するタスクの補足に残した）。
- 英語版の第5章の冒頭に、古くなったことを示す注記を足した。
- 冒頭の概要と「この文書で分かること」の記述を epic 起点に合わせた。

### 5.2. 確かめた範囲

- 空のリポジトリでの通し実行は、sandbox で複数操作のコマンド（一時リポジトリの作成と `init`・`npm pack` の導入）の実行が許可されず流せなかった。確かめたのは、各コマンドの `--help`（`register add` の `--type epic`・`--track`・`--domain`・`--from`・`--depends-on`・`--approach`・`--target`、`exec run` の `--register`・`--auto`・`--track`・`--task`、`schedule build`、`schedule strategy generate`）と、計画手順の実装との一致である。
- 子 todo の実行（agent の起動）と ready のタスクが出るところまでは確かめていない。人が空のリポジトリで通しを確認する必要がある（作業内容 3）。
- 例の ID（`PJR-AB12` など）は置き換え前提の仮の ID として書いた。

### 5.3. CLI が止まる点の案内

- epic のない `schedule strategy generate` は、`src/schedule/approach.ts` の検証で「`<local_id>: approach_rules に intent 宣言がない`」のように止まる。メッセージは不足を示すが、次にすることが分からない。
- 直す案（別の項目にする）: 範囲が epic・既存 strategy・旧 timeline のどれからも解決できないときと、`approach_rules`・`owner_rules` が空のときに、「epic を起票し、`strategy-planning` の子 todo で `approach_rules` を宣言する」ことと、入門ガイドの該当節を案内する一文を足す。

### 5.4. CHANGELOG に書く事項

- 区分: Documentation
- 文案: 入門ガイドの「epic から schedule へ展開する」節を、epic の起票からカタログ・strategy の子 todo、`schedule build`、`exec run --auto --track` までの正規の手順に書き直した（英語版は古くなった旨を注記）。

### 5.5. 判断と申し送り

- 判断: 人が担当するタスクの `exec claim` / `exec complete` は、補足として残した。主な手順は `exec run --auto --track` にした。
- 判断: カタログの domain 名は例として `lp-spec` を使った。
- 申し送り: 英語版の翻訳の直しと、CLI の案内メッセージの改善は別の項目にする。

### 5.6. オーケストレーターの確かめ（2026-12-02）

- 空のリポジトリに、`npm pack --ignore-scripts` で作った 0.11.0 の版（統合済みの dist）を `npm install` で入れ、書き直した第5章の手順を通した。agent の段（catalog-planning・strategy-planning）は、オーケストレーターが判定計画と strategy を手で書いて代わりに行った。
- 通った段: `config init`、設定のキーの追加、`register scaffold`、epic の起票（`--track launch`）、子 todo の起票と `exec plan --register`、`catalog plan scaffold`・`catalog plan validate`・`catalog scaffold --plan`・`catalog validate`（`dct-index.yaml` を書いた後）。
- 止まった点 1: ガイドの例の domain `lp-spec` には雛形が無く、catalog-planning の `exec plan` が「No catalog template found for domain 'lp-spec'」で止まる。例の domain を雛形のある domain（`glossary` など）にするか、domain は雛形の名前から選ぶと書く必要がある。
- 止まった点 2: `schedule strategy generate` が「approach を導出できない（grade がない Kata: rulebook, sample）」で止まる。配った kata に grade の記録が無いためで、導入直後の利用者はこの段を越えられない。直し方の判断が要るため PJR-QQYH に起票した。
- 気づいた点: 前提の `pm-roles.yaml`・`pm-members.yaml` の作り方（`title`・`rulebook` が必須）がガイドに無い。雛形（`kata eject` など）を案内するとよい。
- 判定: 止まった点 2 が解けるまで、ready のタスクが出るところまでは確かめられない。review のまま残す。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide]]
- [[specdojo:specdojo-overview-guide]]
