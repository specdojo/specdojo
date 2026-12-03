---
specdojo:
  id: prj-0001:pjr-100s-grade-guides-philosophy
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: ARC
  registered_at: "2026-11-29T09:42:53Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:05:19Z"
  conclusion: guide・philosophy・standard・reference を、type に合う書き方の標準を物差しにして grade できるようにした
---

# PJR-100S guide・philosophy などを書き方の標準で grade し、改善の周期を回せるようにする

## 1. 概要

kata と同じく、guide・philosophy・standard・reference をそれぞれの書き方の標準で grade し、改善の todo につなげる周期を回せるようにする。grade の対象に足りない点があれば実装する

## 2. 入力

- indie の提起（2026-11-29）: guide や philosophy も kata と同様、grade で評価して改善するサイクルを入れたほうがよい
- オーケストレーターの確認（2026-11-29）: guide-authoring-standard と philosophy-authoring-standard はある。grade の --target は kata と deliverable で、guide は --path で選べるが、評価の物差しの対応は未確認
- 担当 ARC・期限 2026-12-31 は indie の指定

## 3. 完了条件

- guide・philosophy・standard・reference を、それぞれの書き方の標準（guide-authoring-standard・philosophy-authoring-standard・standard-authoring-standard・reference-authoring-standard）を物差しにして `grade` で評価できるかを調べ、結果を個票の対応結果に書く。調べることは、選び方（`--target`・`--path`）、評価の物差しの解決、結果の保存先、`--changed-only` などの選び方が働くかとする。
- 足りない点があれば、`grade` の対象の種類に足す実装を行う。実装する場合は、単体テストまたは統合テストで、guide を 1 本選んで評価の計画を作れることと、物差しに対応する書き方の標準が使われることを確かめる。実装の範囲が大きい場合は、実装を別の todo に分ける案を個票の対応結果に書いて止めてよい。
- kata の grade の周期（評価 → 改善の todo → 型の手直し）と同じ形で、guide などの評価を回す運用の案を、運用メモに足す文案として個票の対応結果に書く。運用メモへの反映はオーケストレーターが行う。
- コマンドリファレンスの `grade` の記述を、実装に合わせて直す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                       | 担当         | 状態 | メモ                                                                                 |
| --- | ---------------------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------ |
| 1   | 選び方・物差し・保存先・`--changed-only` の現状を調べる    | ARC          | done | 結果は対応結果の「調査の結果」                                                       |
| 2   | 書き方の標準を参考資料と物差しとして plan に載せる         | ARC          | done | `src/grade/targets.ts`・`src/grade/plan.ts`                                          |
| 3   | guide の plan と標準の解決を単体テストで確かめる           | ARC          | done | `tests/src/grade/grade.test.ts` に 3 件                                              |
| 4   | コマンドリファレンスの `grade` を実装に合わせて直す        | ARC          | done | 選び方・参考資料・`--changed-only` が検出しないもの                                  |
| 5   | 運用メモに足す文案と CHANGELOG の文案を書く                | ARC          | done | 対応結果の小節に記載。反映はオーケストレーター                                       |
| 6   | guide・philosophy・standard・reference を実際に grade する | orchestrator | open | agent の起動と利用枠の消費を伴うため executor は流さない。運用メモの文案の手順で流す |

## 5. 対応結果

### 5.1. 調査の結果

実装前の状態を `src/grade/` の読み取りと `grade list` / `grade plan` の実行で確かめた。

| 項目              | 実装前                                                                                                                                       | 実装後                                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `--target`        | `kata` と `deliverable` だけ。自動探索は Kata の置き場か成果物カタログで、guide などはどちらにも入らない                                     | 変更なし。`--target deliverable --path` で選ぶ                                                         |
| `--path`          | 繰り返し指定で guide・philosophy・standard・reference を選べる（`grade list` で確認）                                                        | 変更なし                                                                                               |
| 評価の物差し      | 参考資料は Kata の `rulebook` などの参照から解決する。guide などは `rulebook` を宣言しないため参考資料が「なし」で、書き方の標準が使われない | `specdojo.type` から `<type>-authoring-standard.md` を参考資料に加え、物差しとして使うよう plan に書く |
| 観点              | `--target kata` では `vp-qe-kata-conformance`（rulebook などの責務）が guide にも適用される。`deliverable` では成果物の観点が適用される      | `deliverable` を使う（下の判断を参照）                                                                 |
| 結果の保存先      | 文書 ID から `<execution_path>/grade/results/<文書 ID>.yaml`（例: `specdojo.kata-guide.yaml`）。target に関わらず同じ                        | 変更なし                                                                                               |
| `--changed-only`  | 本文の hash で働く（`--path` と併用可）。書き方の標準の変更は検出しない。`rulebook` を持たないため `--rulebook-changed` も選ばない           | 変更なし。検出しない旨をコマンドリファレンスに書いた                                                   |
| `--ungraded` など | `--path` と併用で働く                                                                                                                        | 変更なし                                                                                               |

### 5.2. 実施内容

- `src/grade/targets.ts`: `resolveGradeReferencePathsFromCatalog` が、評価対象の `specdojo.type` が `guide` / `philosophy` / `standard` / `reference` のとき、リポジトリの `docs/ja/specdojo/standards/<type>-authoring-standard.md` を参考資料に加える。標準そのものを評価するときは自身を加えない。
- `src/grade/plan.ts`: 参考資料に `-authoring-standard.md` があるとき、章構成・記述・Frontmatter・禁止事項の物差しとして使う旨を executor plan に書く。
- `tests/src/grade/grade.test.ts`: guide に `guide-authoring-standard` が加わること、標準が自身を参考資料にしないこと、guide を 1 本選んだ `writeGradePlans` の plan に標準と物差しの指示が載ることを確かめる。
- `docs/ja/specdojo/references/command-reference.md` の `grade`: guide などの選び方、参考資料への標準の追加、`--changed-only` が標準の変更を検出しないことを書いた。
- 確認: `grade plan --target deliverable --path docs/ja/specdojo/references/command-reference.md --out tmp/grade-plan-check` で、参考資料に `reference-authoring-standard.md` と物差しの指示が載ることを見た。

### 5.3. 決めたこと

- 新しい `--target`（例: `doc`）は足さず、`--target deliverable --path` で評価する。理由: target を足すと `grade_rubric.weights`・観点の `grade_targets`・schema の列挙・結果の `target` に広く波及する。`deliverable` の観点は文書一般に当てはまり、`kata` の `vp-qe-kata-conformance` は guide に当てはまらない。種類ごとの重みや一覧の自動探索が要るようになったら、別の todo で target を足す。
- 物差しは参考資料として渡す。Kata の rulebook と同じ経路で、plan・埋め込み（`--embed-documents`）・再開の扱いを変えずに済むため。
- 利用リポジトリに標準がない場合（package にだけある場合）は加えない。plan の参考資料はリポジトリ内のパスに限られ（`resolveSafeRepositoryPath`）、package のパスを渡すと plan の生成が失敗するため。利用者が guide を grade する場合は `kata eject` で標準を取り込む。
- 書き方の標準の変更を `--changed-only` で拾う仕組み（`comparison_sources` への追加など）は入れない。標準の変更は頻度が低く、変更したら `--path` で明示して再評価すれば足りる。

### 5.4. 運用メモに足す文案

「型（kata）の整備と評価での注意点」の後に、次の小節を足す案。反映はオーケストレーターが行う。

```markdown
### 6.4. guide・philosophy・standard・reference の評価

- guide・philosophy・standard・reference は、kata と同じく評価 → 改善の todo → 手直しの周期で回す。評価は `grade run --target deliverable --path <document.md>` で流す。自動探索では選ばれないため、`--path` を繰り返して対象を明示する。plan は文書の `type` に対応する `<type>-authoring-standard` を物差しとして参考資料に載せる（PJR-100S）。
- 定期の見直しでは、`grade list --target deliverable --path ... --changed-only` と `--ungraded` で、本文が変わった文書と未評価の文書を選ぶ。書き方の標準を直したときは `--changed-only` で拾えないため、その種類の文書を `--path` で明示して流し直す。
- 指摘は文書ごとに改善の todo を起票し、完了条件に「`grade` の verdict が `pass`」と手直しの範囲（「grade の指摘への手直しの範囲と止め方」）を書く。標準そのものの問題が原因の指摘は、標準の手直しの todo に分ける。
- 手直しの合否は、手直し後の `grade run --target deliverable --path <document.md>` の verdict が `pass` であることで判定する。
```

### 5.5. CHANGELOG に書く事項

- 区分: Changed
- 文案: `grade` の plan が、guide・philosophy・standard・reference を評価するとき、文書の種類に対応する書き方の標準（`<type>-authoring-standard.md`）を参考資料に加え、物差しとして使うよう executor に指示するようになった。これらの文書は `--target deliverable --path` で評価する。（PJR-100S）

### 5.6. 残課題

- 実際の grade（作業内容 6）はオーケストレーターが流す。
- `--target` の追加・自動探索・標準の変更検出は、必要になったら別の todo にする（「決めたこと」を参照）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: `grade` の記述を更新した。
- [[specdojo:guide-authoring-standard|Guide 記述標準]]・[[specdojo:philosophy-authoring-standard|Philosophy 記述標準]]・[[specdojo:standard-authoring-standard|Standard 記述標準]]・[[specdojo:reference-authoring-standard|Reference 記述標準]]: 物差しとして plan に載る。
- [[prj-0001:pm-orchestrator-playbook]]: 文案の反映先。
