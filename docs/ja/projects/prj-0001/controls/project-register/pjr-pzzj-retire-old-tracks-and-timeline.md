---
specdojo:
  id: prj-0001:pjr-pzzj-retire-old-tracks-and-timeline
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  registered_at: "2026-12-02T13:15:30Z"
  completed_at: "2026-12-02T14:20:19Z"
  conclusion: data-flow・data-flow-pdca の strategy・track・milestone と tml-index.yaml を deprecated にして docs/ja/projects/prj-0001/trash/ へ移した。過去の個票は変えていない。docs:dev で track と strategy の食い違いと tml-index の非推奨の warning が消えたことを確かめた
---

# PJR-PZZJ 使い終わった data-flow・data-flow-pdca の track と tml-index.yaml を廃棄する

## 1. 概要

docs:dev の warning で、data-flow・data-flow-pdca の track が strategy から作り直した結果と食い違い、tml-index.yaml が非推奨と出る。使っていないことを確かめてから廃棄する

## 2. 入力

- 使っていなければ廃棄する（2026-12-02 の利用者の判断）。tml-index.yaml の先頭の「削除は利用者が判断する（PJR-VYSC・PJR-JM29）」の判断に当たる
- data-flow と data-flow-pdca の track の最後のイベントは 2026-11-15。routine・job からは参照されていない（2026-12-02 のオーケストレーターの調べ）
- 廃棄した track・strategy・milestone と tml-index.yaml は、新しい置き場ではなく docs/ja/projects/prj-0001/trash/ に移す。id を残し、過去の個票のリンクは書き換えない（2026-12-02 の利用者の判断）

## 3. 完了条件

- `data-flow`・`data-flow-pdca` の track（`docs/ja/projects/prj-0001/schedule/` の strategy と track）が使われていないことを確かめる。確かめるのは、終わっていないタスクが無いこと、ほかの track・strategy・epic・routine・job から参照されていないこと。結果を個票の対応結果に書く。
- 使われていなければ、schedule の rulebook とガイドにある廃棄・非推奨の決まりに従って廃棄する。廃棄する strategy・track・milestone の定義は、`status: deprecated` にして、ID とファイル名の標準の trash の決まりどおり `docs/ja/projects/prj-0001/trash/` に連番を付けずに平らに `git mv` で置く（2026-12-02 の利用者の判断）。新しい置き場は作らない。過去の実行記録（イベント・run）は消さない。
- `docs/ja/projects/prj-0001/timeline/tml-index.yaml` は、`dashboard build` が今も読んでいるため、無くしたときに dashboard の出力（全体計画の表示など）が変わらないかを確かめる。変わらなければ、消さずに `status: deprecated` にして同じ trash へ移し、変わる場合は廃棄せずに、何が変わるかと移行に要ることを対応結果に書く。
- 廃棄の後に、`specdojo exec validate`・`specdojo schedule build`（対象の track）・`specdojo dashboard build` が通り、docs:dev の起動で出ていた track と strategy の食い違いの warning と、`tml-index.yaml` の非推奨の warning が出なくなることを確かめる。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。利用者向けの変更ではないため、「CHANGELOG に書く事項」は「なし」と書く。
- 登録簿の過去の個票（`pjr-*.md`）は、リンクの書き換えも含めて一切変えない。trash へ移しても id は残るため、過去の個票のリンクは解決する。

## 4. 作業内容

| No  | 作業                                                                          | 担当     | 状態 | メモ                                                                       |
| --- | ----------------------------------------------------------------------------- | -------- | ---- | -------------------------------------------------------------------------- |
| 1   | 2 つの track の未完了タスクと、ほかからの参照を確かめる                       | executor | done | 未完了 0 件。参照は planning のカタログ・track と自身の milestone だけ     |
| 2   | strategy・track を `status: deprecated` にし、`trash/` へ `git mv` で移す     | executor | done | カタログにある data-flow の 2 件は `deliverable trash`、残りは `git mv`    |
| 3   | 2 つの track の milestone 9 件を `trash/sch-milestones-data-flow.yaml` へ移す | executor | done | `sch-milestones.yaml` から外した                                           |
| 4   | `tml-index.yaml` を外したときの dashboard の出力を比べ、`trash/` へ移す       | executor | done | 出力は生成時刻のほか同じ                                                   |
| 5   | 検証（`exec validate`・`schedule build`・`dashboard build`・`build`）         | executor | done | 2 種類の warning は出ない。`npm run -s lint:md` と親の検証は runner が流す |

## 5. 対応結果

### 5.1. 使われていないことの確認

- 未完了のタスクは無い。`execution/generated/state.json` で、data-flow は 69 件すべて done、data-flow-pdca は done 33 件・cancelled 7 件だった。
- ほかの track・strategy から 2 つの track のタスク ID（`T-DATA-FLOW-*`・`T-DATA-FLOW-PDCA-*`。`-USAGE`・`-UC-REWRITE` は別 track）は参照されていない。routine・job からの参照も無い。epic の個票に `track: data-flow` または `track: data-flow-pdca` は無い。
- 参照が残っていたのは次の 2 つで、どちらも廃棄を止める理由にはならない。
  - `sch-milestones.yaml` の milestone 9 件（`G-DATA-FLOW-*` 6 件、`M-DATA-FLOW-data-flow`、`G-DATA-FLOW-PDCA-*` 2 件、`M-DATA-FLOW-PDCA-data-flow`）。2 つの track のタスクにしか依存せず、ほかの track からは参照されていない。
  - `dct-planning.yaml` の成果物 `sch-strategy-data-flow`・`sch-track-data-flow` と、planning の strategy・track で完了済みの作成タスク。カタログは `deliverable trash` で `path` だけを移動先へ書き換え、planning の strategy・track は変えていない（`catalog validate` と planning の `schedule build --dry-run` は通る）。

### 5.2. 廃棄の仕方

- schedule の rulebook・ガイドに track の廃棄の決まりは無い（`retired_task_ids` は track 内で消したタスク ID の決まりで、track そのものは対象外）。そのため ID とファイル名の標準の trash の決まり（`trash` ディレクトリへの移動）に従った。
- 4 ファイル（`sch-strategy-data-flow.yaml`・`sch-track-data-flow.yaml`・`sch-strategy-data-flow-pdca.yaml`・`sch-track-data-flow-pdca.yaml`）は `status: deprecated` にし、先頭に廃棄の注記を入れて `docs/ja/projects/prj-0001/trash/` へ平らに移した。
  - カタログにある data-flow の 2 件は `specdojo deliverable trash` で移した（`git mv` とカタログの `path` の書き換え）。data-flow-pdca の 2 件はカタログに無いため `git mv` で移した。
  - `deliverable trash` は「`specdojo.status` が unknown」と warning を出すが、YAML のデータはトップレベルの `status` を持つためで、値は `deprecated` になっている。
- milestone 9 件は `sch-milestones.yaml` から外し、`trash/sch-milestones-data-flow.yaml`（id `prj-0001:sch-milestones-data-flow`、`status: deprecated`）へ移した。
- 移した 6 ファイルと `sch-milestones.yaml` は `validate:schema:file` で valid だった。
- 過去の実行記録（`execution/exec/events/` のイベント、`execution/runs/` の run）と過去の個票は変えていない。

### 5.3. `tml-index.yaml` の廃棄

- `tml-index.yaml` があるときと無いときで `dashboard build` の出力 4 ファイル（`dashboard.md`・`exec-records.md`・`dashboard-timeline-gantt.svg`・`catalog-scaffold.md`）を比べた。違いは `dashboard.md` の `generated_at` だけで、ほかの 3 ファイルは同じだった。
- 出力が変わらないため、`status: deprecated` にし、廃棄の注記を入れて `git mv` で `trash/tml-index.yaml` へ移した。
- `trash/generated/tml-index.md` が id `prj-0001:tml-index` で生成されるため、過去の個票の `[[prj-0001:tml-index]]` はそのまま解決する。

### 5.4. 検証

- `specdojo exec validate --project prj-0001` は終了コード 0。track と strategy の食い違いの warning と、`tml-index.yaml` の非推奨の warning は出ない。
- `specdojo build`（docs:dev の生成の段と同じ入口）と `specdojo dashboard build` も通り、2 種類の warning は出ない。
- `specdojo catalog validate --project prj-0001` は終了コード 0。
- 対象の 2 track の `schedule build` は、strategy を移したので「Strategy file not found」で止まる（想定どおり）。代わりに参照を持つ planning・data-flow-usage・data-flow-uc-rewrite を `--dry-run` で流し、終了コード 0 でエラーが無いことを確かめた。
- `npm run -s lint:md` と親の検証は runner が流す。

### 5.5. 残課題

- 移したタスクのイベントが、`exec validate`・`build` で「historical event(s) not found in current sch-*.yaml」の warning にまとめて出る（305 件、123 タスク）。docs:dev の生成の段でも出る。抑えるには、trash の track の ID を既知の履歴として扱う仕組みが要る。別の項目で扱うかを利用者が決める。
- git 管理外の古い生成ページ（`schedule/generated/` の 4 ページ、`timeline/generated/tml-index.md`、`execution/generated/` の data-flow・data-flow-pdca の gantt 4 ファイル）は `build` でも消えず、`schedule/generated` と `timeline/generated` のページは `trash/generated` のページと文書 ID がぶつかる。この worktree では消したが、merge の後にメインのチェックアウトでも消す必要がある。
- `docs/ja/product/040-system-design/sysd-index.md` の入力の一覧にある `timeline/tml-index.yaml` は、互換の読み込みが残っているため変えていない。

### 5.6. CHANGELOG に書く事項

- なし

## 6. 関連ドキュメント

- [[prj-0001:sch-strategy-data-flow]]・[[prj-0001:sch-track-data-flow]]: trash へ移した data-flow の strategy と track
- [[prj-0001:sch-strategy-data-flow-pdca]]・[[prj-0001:sch-track-data-flow-pdca]]: trash へ移した data-flow-pdca の strategy と track
- [[prj-0001:sch-milestones-data-flow]]: trash へ移した milestone
- [[prj-0001:sch-milestones]]: milestone 9 件を外した一覧
- [[prj-0001:tml-index]]: trash へ移したトラック順序計画
- [[prj-0001:dct-planning]]: data-flow の strategy・track の `path` を trash へ書き換えたカタログ
- [[specdojo:id-and-file-naming-standard]]: 従った trash の決まり
- [[specdojo:schedule-design-guide]]: track の廃棄の決まりが無いことを確かめたガイド
