---
specdojo:
  id: prj-0001:pjr-qqyh-fresh-repo-kata-grade-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-01T19:30:54Z"
  due_on: "2026-12-10"
  block_reason: "executor reported incomplete: `src/schedule/approach.ts` で、grade の記録が無い配布物の kata（npm package から解決され、eject していないもの）を usable とみなし、その理由を `WARN:` に出すようにした。単体テスト 3 件を追加し、Schedule 設計ガイドと CLI コマンドリファレンスに追記し、…"
  derived_from:
    - PJR-G434
---

# PJR-QQYH 導入直後のリポジトリで schedule strategy generate が配布 kata の grade 不在で止まる

## 1. 課題内容

導入直後のリポジトリでは、配った kata に grade の記録が無いため、`author-deliverable` などの intent で approach が `undecided` になり、`schedule strategy generate` が止まる。入門ガイドの epic から schedule へ展開する手順は、この段を越えられない。

## 2. 入力

- 2026-12-02 の夜、G434 の確かめとして空のリポジトリ（npm pack --ignore-scripts した 0.11.0 の版を npm install）で入門ガイドの epic の手順を通した
- epic（track launch・domain glossary）、カタログの判定計画（catalog plan scaffold）、catalog scaffold --plan、dct-index.yaml、strategy の scope と `approach_rules`（intent author-deliverable）までは通った
- schedule strategy generate が「gl-lp approach を導出できない（grade がない Kata rulebook, sample）」で止まった。続けて「strategy profile の選択結果が無い」「`owner_rules` が空になる」も出る
- kata の grade は project の grade の記録か kata の frontmatter の grade から読むが、配布物にはどちらも無い（src/schedule/approach.ts の usability が unknown になる）
- 入門ガイドにも CLI の案内にも、kata を grade する段や回避の方法が書かれていない

## 3. 影響範囲

| 観点         | 影響                                                                                                                    |
| ------------ | ----------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `src/schedule/approach.ts` の Kata の利用可否の判定と、型の運用を説明する文書の該当箇所                                 |
| スケジュール | 入門ガイドの epic から schedule へ展開する手順が `schedule strategy generate` で止まらなくなる                          |
| コスト       | 導入の最初に配布物の Kata を grade する手間が要らない                                                                   |
| 品質         | 配布物の Kata は版の検証を前提に grade なしで使う。eject した Kata と project が書いた Kata は従来どおり grade を求める |
| 関係者       | SpecDojo を導入する利用者、DEV                                                                                          |

## 4. 対応方針

案 B を採る（2026-12-02 の利用者の判断）。配布物の kata（npm package から解決され、eject していないもの）は、project に grade の記録が無ければ usable とみなす。eject したものや project が書いたものは、これまでどおり grade を求める。

- 採らなかった案: 案 A は版のたびに grade を作り直して同梱する手間がかかる。案 C は導入の最初の一歩で agent の grade が要り、導入が重くなる。

完了条件:

- `src/schedule/approach.ts` の kata の利用可否の判定で、npm package から解決され、eject していない kata に project の grade の記録が無い場合は usable とする。project の grade の記録や frontmatter の grade があるときは、これまでどおりそれに従う。eject した kata と project が書いた kata の扱いは変えない。
- 判定の理由（`schedule strategy generate` などが出す理由）で、配布物の kata を usable とみなしたことが分かるようにする。
- 単体テストで、配布物の kata・eject した kata・grade の記録がある配布物の kata の 3 つの場合を確かめる。
- 空のリポジトリ（`npm pack --ignore-scripts` した版を `npm install`）で、入門ガイドの epic の手順を `schedule strategy generate` まで流し、「grade がない Kata」で止まらないことを確かめ、流したコマンドと結果を個票の対応結果に書く。カタログの段の雛形と名簿の作り方の不足（PJR-G434 の 2 回目で直す）で止まる場合は、その段を手で補ってよく、補ったことを書く。
- 振る舞いの変化を、型の運用を説明する文書（kata の扱いのガイドまたはコマンドリファレンスの該当の箇所）に短く書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 5.1. 解決内容

- `src/schedule/approach.ts` の Kata の事実に、npm package から解決された配布物かどうか（`bundled`）を加えた。利用リポジトリに eject が無く、解決先が package root の下にある Kata を配布物とする。SpecDojo 自身のリポジトリでは package root と repository root が一致するため、配布物とみなさない。
- 配布物の Kata に project の grade の記録も frontmatter の grade も無い場合は usable とする。grade があればこれまでどおり verdict に従う。eject した Kata と project が書いた Kata の扱いは変えていない。
- `deriveApproaches` は、配布物の Kata を usable とみなした成果物について、理由に「grade の記録が無い配布物の Kata を usable とみなした: `<kind>`」を加え、`WARN:` として出す（approach を導出できない場合は `ERROR:` の理由に含める）。
- Kata のパスが利用リポジトリの外（絶対パス）に解決された場合に存在判定と grade の読み取りが誤る `join` を `resolve` に改めた。
- 振る舞いの変化を [[specdojo:schedule-design-guide|Schedule 設計ガイド]] の「intent 宣言と approach の決定論的導出」と [[specdojo:command-reference|CLIコマンドリファレンス]] の `schedule strategy generate` に追記した。

### 5.2. 確認結果

- 単体テスト `tests/src/schedule/approach.test.ts` で、配布物の Kata（`fully-guided` と `WARN:` の理由）、eject した Kata（「grade がない Kata: rulebook」で停止）、grade の記録（`needs-work`）がある配布物の Kata（verdict に従い `freeform`、みなしの理由なし）の 3 つを確かめた。`tests/src/schedule/strategy-generate.test.ts` と合わせて 27 件が通った。
- `npm run build` の後、`npm pack --ignore-scripts` で 0.11.0 の版を作るところまでは executor で行った。空のリポジトリでの通しは、executor の sandbox で作業ツリー外への書き込みが許可されず、オーケストレーターが行った（2026-12-02）。
- オーケストレーターの確かめ: PJR-G434 で入門ガイドの epic の手順を通した空のリポジトリに、この worktree で `npm run build` と `npm pack --ignore-scripts` で作った版を `npm install --save-dev` で入れ直した。
  - 入れ直す前の版の `schedule strategy generate --project prj-0001 --track launch --dry-run` は「gl-lp: approach を導出できない (grade がない Kata: rulebook, sample)」で止まった。
  - 入れ直した後は `WARN:  gl-lp: approach fully-guided (必要な Kata がすべて利用可能 / grade の記録が無い配布物の Kata を usable とみなした: rulebook, sample)` となり、grade の段を越えた。
  - 続く「主担当ロールを決定できない」は、名簿とロールの作り方の不足（PJR-G434 の 2 回目で直す）によるもので、手で `--default-owner BA` を補った。補うと `--force` で strategy を書け、`schedule build --track launch --force` で track（5 タスク）と milestone が作られた。

### 5.3. 再発防止策

- 配布物の Kata の扱いを単体テストで固定した。

### 5.4. CHANGELOG に書く事項

- 区分: Changed
- 文案: `schedule strategy generate` は、npm package から解決された配布物の Kata（eject していないもの）に grade の記録が無い場合も利用可能とみなし、そのことを `WARN:` に示すようにした。導入直後のリポジトリで「grade がない Kata」で止まらなくなる。eject した Kata と project が書いた Kata は従来どおり grade を求める。（PJR-QQYH）

## 6. 関連ドキュメント

- [[prj-0001:pjr-g434-quick-start-epic-flow]]（派生元）
- [[specdojo:schedule-design-guide|Schedule 設計ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
