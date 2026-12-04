---
specdojo:
  id: prj-0001:pjr-g434-quick-start-epic-flow
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T14:25:55Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-02T10:56:45Z"
  conclusion: 入門ガイドの第5章を epic から始める正規の手順に直した。空のリポジトリで、名簿と雛形の準備から epic・カタログ・strategy・schedule build を経て ready のタスクが出るまでを確かめた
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
- 3 回目の実行（2026-12-02）: オーケストレーターの 2 回目の確かめ（対応結果）で見つけた 2 点を、入門ガイドの第5章（ja）で直す。
  - strategy-planning の段の `schedule strategy generate` の例を、`--dry-run` で差分を確かめてから `--force` で書く形にする（scope と `approach_rules` を先に書くため、`--force` が無いと書かれない）。
  - 5.5 の前提に、名簿に agent が居ることと、その作り方（`init` の `--provider` など、今の CLI と `--help` で確かめたもの）を足す。

## 4. 作業内容

| No  | 作業                                                             | 担当 | 状態 | メモ                                                                      |
| --- | ---------------------------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------- |
| 1   | 入門ガイド第5章を epic 起点の正規の手順（5.1〜5.5）へ書き直す    | DEV  | done | `quick-start-guide.md`（ja）                                              |
| 2   | 英語版の同じ節に、古くなったことを示す注記を足す                 | DEV  | done | 翻訳の直しは別の項目                                                      |
| 3   | 空のリポジトリで手順を通しで流して確かめる                       | DEV  | done | 2 回目の後にオーケストレーターが行った（5.8）                             |
| 4   | CLI の止まる点の案内を確かめ、直す案を書く                       | DEV  | done | 対応結果に記載（CLI の直しは別の項目）                                    |
| 5   | `npm run -s lint:md`・`npm run validate:history-links`・親の検証 | DEV  | done | 親の検証が通り、validate:history-links はオーケストレーターが流して通った |
| 6   | 2 回目: 例の domain を雛形のある `glossary` にし、確かめ方を書く | DEV  | done | `kata list`・`kata show` で確かめる方法を記載                             |
| 7   | 2 回目: `pm-roles.yaml`・`pm-members.yaml` の作り方を書く        | DEV  | done | `init` と `deliverable scaffold` の雛形から作る                           |
| 8   | 2 回目: strategy-planning の例で主担当を渡す方法を入れる         | DEV  | done | 個票の `--input` で `--default-owner` を渡す                              |
| 9   | 2 回目: 空のリポジトリでの通し                                   | DEV  | done | オーケストレーターが行った（5.8）。直す点 2 つを 3 回目へ                 |
| 10  | 3 回目: strategy の生成の `--force` と、agent の名簿の前提を書く | DEV  | done | 再開の指示で直した                                                        |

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
- 判断: カタログの domain 名は例として `lp-spec` を使った（2 回目の実行で、雛形のある `glossary` に替えた）。
- 申し送り: 英語版の翻訳の直しと、CLI の案内メッセージの改善は別の項目にする。

### 5.6. オーケストレーターの確かめ（2026-12-02）

- 空のリポジトリに、`npm pack --ignore-scripts` で作った 0.11.0 の版（統合済みの dist）を `npm install` で入れ、書き直した第5章の手順を通した。agent の段（catalog-planning・strategy-planning）は、オーケストレーターが判定計画と strategy を手で書いて代わりに行った。
- 通った段: `config init`、設定のキーの追加、`register scaffold`、epic の起票（`--track launch`）、子 todo の起票と `exec plan --register`、`catalog plan scaffold`・`catalog plan validate`・`catalog scaffold --plan`・`catalog validate`（`dct-index.yaml` を書いた後）。
- 止まった点 1: ガイドの例の domain `lp-spec` には雛形が無く、catalog-planning の `exec plan` が「No catalog template found for domain 'lp-spec'」で止まる。例の domain を雛形のある domain（`glossary` など）にするか、domain は雛形の名前から選ぶと書く必要がある。
- 止まった点 2: `schedule strategy generate` が「approach を導出できない（grade がない Kata: rulebook, sample）」で止まる。配った kata に grade の記録が無いためで、導入直後の利用者はこの段を越えられない。直し方の判断が要るため PJR-QQYH に起票した。
- 気づいた点: 前提の `pm-roles.yaml`・`pm-members.yaml` の作り方（`title`・`rulebook` が必須）がガイドに無い。雛形（`kata eject` など）を案内するとよい。
- 判定: 止まった点 2 が解けるまで、ready のタスクが出るところまでは確かめられない。review のまま残す。

### 5.7. 2 回目の実行（2026-12-02）

- 直した点（ja の第5章だけ）:
  - 例の domain を `lp-spec` から `glossary` に替えた（epic・子 todo・カタログのファイル名・対話の例）。5.1 の前提に、domain は雛形のある domain から選ぶこと、雛形が無いと「No catalog template found for domain」で止まることを書いた。
  - domain 名の確かめ方として、`kata list --kind template` と `kata show specdojo:dct-<name>-template` の `domain:` 項目を見る方法を書いた。domain 名はファイル名ではなく雛形の `domain` 項目で決まる（例: `dct-business-model-bes-template` の domain は `business-model`）。
  - `pm-members.yaml` は `init` が作る（`roles` は空）こと、`pm-roles.yaml` は `deliverable scaffold --target --target-path --target-rulebook specdojo:pm-roles-rulebook` で雛形から作ることを書いた。雛形の `metadata_template` に `title`・`rulebook` が入る。
  - strategy-planning の子 todo の起票例に、`--input` で `--default-owner BA --gate-owner BA --milestone-owner BA` を渡すことを足した。agent が流す `schedule strategy generate` は計画手順の上では `--track` だけで、主担当は個票から読ませる必要があるため。止まったときのメッセージ「主担当ロールを決定できない成果物がある」と補い方も書いた。
- 実装と `--help` で確かめた範囲:
  - `src/exec/plans-planning.ts`（雛形が無いと例外、strategy-planning の手順 3・4）、`src/catalog/plan.ts` の `loadTemplatesForDomain`（雛形の `domain` 項目で照合）、`src/commands/init.ts`（`pm-members.yaml` の作成）、`src/schedule/strategy-generate-scope.ts`（主担当が決まらないときのメッセージ）。
  - `kata list --help`・`kata show --help`・`deliverable scaffold --help`・`register add --help`（`--input`）。`deliverable scaffold` の `pm-roles.yaml` の作成は `--dry-run` で `tmp/` 配下に作れる表示になることを確かめた。
- 確かめていないこと: 空のリポジトリでの通しは executor では流さず、統合の後にオーケストレーターが行う（作業内容 9）。`pm-roles.yaml` の雛形の `based_on`（`pm-organization`）が未作成のときに検証で問題になるかは未確認。
- CHANGELOG に書く事項の文案は「CHANGELOG に書く事項」のままでよい（2 回目の直しも同じ行に含まれる）。

### 5.8. オーケストレーターの 2 回目の確かめ（2026-12-02）

- 新しい空のリポジトリに、この項目の worktree で `npm run build` と `npm pack --ignore-scripts` で作った版（PJR-QQYH の統合を含む）を `npm install --save-dev` で入れ、書き直した第5章のコマンドを順に流した。agent の段（catalog-planning・strategy-planning）は、前回の判定計画と strategy の scope を手で書いて代わりに行った。
- 通った段: `init --yes --no-tmux`、設定のキーの追加、`kata list --kind template` と `kata show specdojo:dct-glossary-template`（`domain: glossary`）、`deliverable scaffold` での `pm-roles.yaml` の作成、`pm-members.yaml` の owner への `BA` の割り当て、epic の起票（`--track launch --domain glossary`）、`build --only register`・`build --only dashboard`、子 todo の起票と `exec plan --register`（前回止まった catalog-planning の plan も作れた）、`catalog plan scaffold`・`catalog plan validate`・`catalog scaffold --plan`・`catalog validate`、strategy の子 todo（`--input` で主担当を渡す）と `exec plan --register`（plan の入力に主担当が載る）、`schedule strategy generate`（配布物の kata を usable とみなす `WARN:` が出て grade の段を越える）、`schedule build --track launch --force`（5 タスク・milestone 1 件）、`exec refresh`。
- `exec run --auto --track launch --dry-run` で ready のタスク `T-LAUNCH-gl-lp-020`（草案作成）が出た。名簿に agent が居ないため「No agents found」で実行には進まない。
- 見つけた点 1: strategy-planning の段は先に scope と `approach_rules` を書くため、ガイドの `schedule strategy generate`（`--force` なし）は「already exists; use --force to overwrite」で書かない。`--dry-run` で差分を確かめてから `--force` で書く例にする必要がある。
- 見つけた点 2: 5.5 の前提に、名簿に agent が居ること（`init` の `--provider` などで作る）が書かれていない。`init --yes` だけでは agent が居らず、`exec run --auto` が実行に進まない。
- 見つけた点 3（別の項目）: 配布物の sample のうち rulebook が宣言していないもの（`cdfd-uc-lanes-sample` など 4 件）の `WARN:` が、利用者のリポジトリの `catalog validate`・`exec run` でも出る。

## 6. 関連ドキュメント

- [[specdojo:quick-start-guide]]
- [[specdojo:specdojo-overview-guide]]
