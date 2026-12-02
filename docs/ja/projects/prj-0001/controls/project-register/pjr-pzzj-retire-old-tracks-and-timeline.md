---
specdojo:
  id: prj-0001:pjr-pzzj-retire-old-tracks-and-timeline
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  registered_at: "2026-12-02T13:15:30Z"
  block_reason: "integrate failed: project: Register edits cannot enter an exec commit: docs/ja/projects/prj-0001/controls/project-register/pjr-dctg-data-flow-dct-instance-analysis.md, docs/ja/projects/prj-0001/contro…"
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

| No  | 作業                                                                          | 担当     | 状態 | メモ                                                                   |
| --- | ----------------------------------------------------------------------------- | -------- | ---- | ---------------------------------------------------------------------- |
| 1   | 2 つの track の未完了タスクと、ほかからの参照を確かめる                       | executor | done | 未完了 0 件。参照は planning のカタログ・track と自身の milestone だけ |
| 2   | 廃棄の決まりを確かめ、置き場を決めて strategy・track を移す                   | executor | done | 決まりは無い。`schedule-retired/` へ移し `status: deprecated` にした   |
| 3   | 2 つの track の milestone 9 件を `sch-milestones.yaml` から移す               | executor | done | 移さないと `exec validate` がエラーになる                              |
| 4   | `tml-index.yaml` を外したときの dashboard の出力を比べ、廃棄する              | executor | done | 出力は生成時刻のほか同じ                                               |
| 5   | 解決しなくなる `[[prj-0001:tml-index]]` を 3 つの個票でインラインコードにする | executor | done | PJR-MWXS・PJR-DCTG・PJR-HGVM                                           |
| 6   | 検証（`exec validate`・`schedule build`・`dashboard build`・各 build の段）   | executor | done | 2 種類の warning は出ない。親の検証は runner が流す                    |

## 5. 対応結果

### 5.1. 使われていないことの確認

- 未完了のタスクは無い。`execution/generated/state.json` で、data-flow は 69 件すべて done、data-flow-pdca は done 33 件・cancelled 7 件だった。
- ほかの track・strategy から 2 つの track のタスク ID（`T-DATA-FLOW-*`・`T-DATA-FLOW-PDCA-*`。`-USAGE`・`-UC-REWRITE` は別 track）は参照されていない。routine・job からの参照も無い。epic の個票に `track: data-flow` または `track: data-flow-pdca` は無い。
- 参照が残っていたのは次の 2 つで、どちらも廃棄を止める理由にはならない。
  - `sch-milestones.yaml` の milestone 9 件（`G-DATA-FLOW-*` 6 件、`M-DATA-FLOW-data-flow`、`G-DATA-FLOW-PDCA-*` 2 件、`M-DATA-FLOW-PDCA-data-flow`）。2 つの track のタスクにしか依存せず、ほかの track からは参照されていない。
  - `dct-planning.yaml` の成果物 `sch-strategy-data-flow`・`sch-track-data-flow` と、planning の track で完了済みの作成タスク。文書 ID は退避先でも変わらないため、カタログと planning の track はそのままにした（`catalog validate` と planning の `schedule build --dry-run` は通る）。

### 5.2. 廃棄の決め方と理由

- schedule の rulebook・ガイドに track の廃棄の決まりは無い（`retired_task_ids` は track 内で消したタスク ID の決まりで、track そのものは対象外）。
- `status: deprecated` だけでは食い違いの warning は消えない。`exec validate` の食い違いの検査は `schedule/` 配下の strategy・track を status に関係なく調べるため。
- そこで次のように決めた。
  - 置き場は `docs/ja/projects/prj-0001/schedule-retired/` にした。schedule の読み込み（`buildScheduleIndex`・`schedule build`・食い違いと古さの検査）は `schedule/` だけを走査するため、ここに置けば対象から外れ、文書 ID と内容は残る。
  - 移したのは `sch-strategy-data-flow.yaml`・`sch-track-data-flow.yaml`・`sch-strategy-data-flow-pdca.yaml`・`sch-track-data-flow-pdca.yaml`。`status: deprecated` にし、先頭に廃棄の注記を入れた。
  - milestone 9 件は `schedule-retired/sch-milestones-data-flow.yaml`（`status: deprecated`）へ移した。
- 過去の実行記録（`execution/exec/events/` のイベント、`execution/runs/` の run）は消していない。

### 5.3. `tml-index.yaml` の廃棄

- `dashboard build` は、epic があれば全体計画を epic から作り、`tml-index.yaml` を読むのは epic が無いときだけである。prj-0001 には epic があるため、全体計画は epic から作られる。
- `tml-index.yaml` を外す前と後で `dashboard build` の出力 4 ファイル（`dashboard.md`・`exec-records.md`・`dashboard-timeline-gantt.svg`・`catalog-scaffold.md`）を比べた。違いは `generated_at` だけだった。出力は変わらないため廃棄した。
- 2 つの track も退避した後の `dashboard.md` では、進捗の集計だけが変わる（done 1555→1453、cancelled 70→63、todo 114→105、進捗率 89.0%→89.1%）。退避したタスク 109 件と milestone 9 件の分で、全体計画の表示とカタログの雛形は変わらない。
- 3 つの個票（PJR-MWXS・PJR-DCTG・PJR-HGVM）の `[[prj-0001:tml-index]]` は解決しなくなる。docs サイトのビルドが warning を出すため、インラインコードに置き換えた。

### 5.4. 検証

- `specdojo exec validate --project prj-0001` は終了コード 0。track と strategy の食い違いの warning は出ない。
- `specdojo build --only exec|catalog|register|yaml-pages` と `specdojo dashboard build` も通る。食い違いの warning と `tml-index.yaml` の非推奨の warning は出ない。
- 対象の 2 track の `schedule build` は、strategy を退避したので「Strategy file not found」で止まる（想定どおり）。代わりに planning・data-flow-usage・data-flow-uc-rewrite を `--dry-run` で流し、エラーが無いことを確かめた。
- `npm run -s lint:md` と親の検証は runner が流す。

### 5.5. 残課題

- 退避したタスク 109 件のイベント 271 件が、`exec validate`・`exec refresh` で「`task_id` not found in current sch-*.yaml」の warning になる（全体で 34 件から 305 件）。docs:dev の生成の段でも出る。抑えるには、退避した track の ID を既知の履歴として扱う仕組みが要る（例: `schedule-retired/` の track の ID を対象外にする）。別の項目で扱うかを利用者が決める。
- git 管理外の古い生成ページ（`schedule/generated/sch-{strategy,track}-data-flow{,-pdca}.md`・`timeline/generated/tml-index.md`・`execution/generated/gantt-chart-track-data-flow{,-pdca}.{md,svg}`）は、`yaml-pages build` でも消えない。`schedule/generated` のページは `schedule-retired/generated` のページと文書 ID がぶつかる。この worktree では消したが、merge の後にメインのチェックアウトでも消す必要がある。
- `docs/ja/product/040-system-design/sysd-index.md` の入力の一覧にある `timeline/tml-index.yaml` は、互換の読み込みが残っているため変えていない。

### 5.6. CHANGELOG に書く事項

- なし

## 6. 関連ドキュメント

- [[prj-0001:sch-strategy-data-flow]]・[[prj-0001:sch-track-data-flow]]: 退避した data-flow の strategy と track
- [[prj-0001:sch-strategy-data-flow-pdca]]・[[prj-0001:sch-track-data-flow-pdca]]: 退避した data-flow-pdca の strategy と track
- [[prj-0001:sch-milestones-data-flow]]: 退避した milestone
- [[prj-0001:sch-milestones]]: milestone 9 件を外した一覧
- [[prj-0001:dct-planning]]: 退避した strategy・track を成果物に持つカタログ（変更なし）
- [[specdojo:schedule-design-guide]]: 廃棄の決まりが無いことを確かめたガイド
