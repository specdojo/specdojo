---
specdojo:
  id: prj-0001:pjr-26jz-bps-deprecation
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: BA
  registered_at: "2026-11-30T14:31:17Z"
  due_on: "2026-12-31"
  completed_at: "2026-12-05T23:04:34Z"
  conclusion: BPS の文書（deprecation-process・deprecation-storage）を作り、型の grade がすべて pass した
  derived_from:
    - PJR-AK5V
---

# PJR-26JZ 非推奨化保管（P-13）の BPS を作る

## 1. 概要

業務プロセス領域 P-13 の BPS（bps-deprecation-process・bps-deprecation-storage）を、今の SpecDojo の動きから復元して作る

## 2. 入力

- indie の判断（2026-11-30）: BPS は AK5V の照合に要る分（案 B）を先に作り、時間が余れば残りにも着手する。担当 BA・期限 2026-12-31 はオーケストレーターの推奨

## 3. 完了条件

- 成果物カタログ（業務モデル／業務プロセス仕様、`dct-business-model-bps`）にある `bps-deprecation-process`・`bps-deprecation-storage` を、bps-rulebook に従って作る。置き場はカタログの `base_path` と `path` に従う。業務プロセス領域は P-13 に当たる。
- 中身は、今の SpecDojo のコマンド・runner の動き・ガイドと、登録簿と実行の記録から読み取れる事実で書く（今の動きからの復元）。読み取れない点は推測で埋めず、`_ASSUMPTION_`（仮定）か `_UNDECIDED_`（未決）で示し、根拠のファイルを書く。
- 既にある BPS（`bps-task-completion`・`bps-deliverable-evaluation`）と、システム化機能一覧（sf-index）・業務イベント一覧（bes-index）の領域・イベントの ID と食い違わないようにする。食い違いを見つけたら、作る文書の側で合わせられないものは直さず、個票の対応結果に書く（PJR-AK5V の照合の材料にする）。
- frontmatter の `status` は `draft` とする。成果物カタログ、sf-index、bes-index は変えない。
- 型の grade は agent を起動するため executor では流さない。統合の後にオーケストレーターが流す。
- `npm run -s lint:md`・`npm run lint:mermaid`・`npm run validate:history-links` を通し、親の検証を通す。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作る（製品の文書の追加のため、多くは「なし」）。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                    | 担当 | 状態 | メモ                                                       |
| --- | ----------------------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------- |
| 1   | 根拠の読み取り（CDFD・BES・STSD・sf-index・標準・ガイド・実装・登録簿） | BA   | done | 根拠は対応結果の「根拠」に挙げた                           |
| 2   | `bps-deprecation-process` の作成                                        | BA   | done | `status: draft`                                            |
| 3   | `bps-deprecation-storage` の作成                                        | BA   | done | `status: draft`                                            |
| 4   | 既存の BPS・sf-index・bes-index との照合                                | BA   | done | 食い違いは対応結果の「照合で見つけた食い違い」に書いた     |
| 5   | 型の grade                                                              | QE   | open | agent を起動するため executor では流さない。統合の後に流す |

## 5. 対応結果

### 5.1. 実施内容

- 業務プロセス仕様 2 件を `docs/ja/product/010-business-specs/030-business-model/` に作った（カタログの `base_path` と `path` のとおり）。
  - [[bps-deprecation-process|非推奨化]]: `bes-document-retired` を起点に、影響の洗い出し（BA）、経路 A／B の選択と承認（PO）、経路 B の新旧対応の確認、旧文書の `deprecated` 化、参照の追従の起票までを書いた。
  - [[bps-deprecation-storage|保管]]: 保管の要求を起点に、`deprecated` の確認、保管計画（保管先と同名の有無）、`path` だけの書き換えと履歴を保った移動、保管後の除外と `P-10` への再生成依頼までを書いた。例外は `deliverable trash` の実装の停止条件（対象なし・文書なし・対象外の配置・保管先の重複・書き換え確認の失敗）と、移動後のカタログ更新失敗から復元した。
- 両文書の frontmatter の `status` は `draft`。成果物カタログ、sf-index、bes-index、`CHANGELOG.md`、保護された設定は変えていない。

### 5.2. 根拠

- 領域・データストア・起点: [[cdfd-overview|概念データフロー図（全体概要）]]（`P-13`、保管庫（trash）、Orchestrator の「廃棄要求」）、[[bes-index|業務イベント一覧]] の `bes-document-retired`。
- 状態: [[stsd-deliverable|成果物ステータス定義]] の `deprecated` と `T-03`・`T-04`。
- 規約: [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] の「文書の改訂・廃止とライフサイクル変更管理」、[[specdojo:id-and-file-naming-standard|ID・ファイル命名標準]] の「IDの変更・置換ルール」、[[specdojo:docs-structure-guide|ドキュメント構成ガイド]] の「公開しない旧文書の保管」。
- 実装: `src/deliverable/trash.ts`、`src/deliverable/deliverable.ts`、`src/shared/catalog-paths.ts`（`isTrashedPath`）、`src/grade/target-discovery.ts`（保管した文書を評価しない）。
- 記録: 旧 CDFD `archive/ja/product/trash/cdfd-deprecation.md`（旧番号 `P-10-01`〜`P-10-04`）、[[prj-0001:pjr-xd12-docs-reporting-trash-placement|PJR-XD12]] の対応結果（`archive/` への移動）。

### 5.3. 照合で見つけた食い違い（PJR-AK5V の材料）

作る文書の側で合わせられないものは直さず、BPS に `_ASSUMPTION_`／`_UNDECIDED_` で示した。

1. CDFD に `P-13` の個別プロセス一覧がない。カタログの概要は `P-13-01`〜`P-13-03` を使う。BPS は `P-13-01` 非推奨化判断・経路選択、`P-13-02` 非推奨化の反映、`P-13-03` 保管と仮に置いた（`_ASSUMPTION_`）。
2. 保管先: CDFD の保管庫と ID・ファイル命名標準は `docs/ja/product/trash/` と `<project-id>/trash/` だけを挙げるが、prj-0001 の実際の保管先は `archive/ja/product/trash/`（ドキュメント構成ガイド、PJR-XD12）。BPS は CDFD・標準の保管先で書き、`archive/` への移動を本書の外とした。
3. 担当: CDFD の `P-13` は PM・ARC、メタ情報標準は承認を PO・影響分析を BA とする。非推奨化は標準に従い PO・BA、保管は CDFD に従い PM・ARC とした。
4. STSD の `deprecated` への遷移は文書置換（後継あり）だけで、BES の「継続利用しない判断」（後継なし）に当たる遷移がない。
5. 保管の要求に当たる業務イベントが bes-index にない（CDFD の「廃棄要求」を起点とした）。
6. sf-index の `SF-DEPR-01` は機能の行で代表 BPS を `bps-deprecation-storage` と `bps-deprecation-process` の両方とし、照合の行では `bps-deprecation-process` だけを挙げる。保管への移動の機能に当たるのは `bps-deprecation-storage` の側。`Q-03`（非推奨化の反映をシステムが担うか）について、`src/deliverable/` に `status` の変更や `supersedes` の対応を検査する処理はなく、`deliverable trash` は `deprecated` でない文書を警告だけで移す。BPS は非推奨化の反映を editor の手作業とし、`deprecated` でない文書の保管は業務として止める（`E-03`）と書いた。
7. 経路選択の BR `br-deprecation-route-selection` は未作成（カタログ `dct-business-model-br.yaml` にある）。BPS は ID をバッククォートで仮置きした。

### 5.4. 迷った点と決めた内容

- 個別プロセス ID: カタログの概要の範囲指定に合わせて 3 つに置いた。旧 CDFD は 4 つ（保管計画確認と文書保管を分ける）だが、カタログの範囲指定と合うのは 3 つのほうのため。
- 1 ステップ 1 責任主体: 参照の追従は BA、保管計画は ARC に絞った。rulebook の「一つのステップには一人または一つの責任主体」に従うため。
- `archive/` への移動を BPS の処理に入れなかった: CDFD のデータストアにない保管先を BPS だけで足すと、rulebook の「データストア名を BPS だけで追加しない」に反するため。

### 5.5. CHANGELOG に書く事項

- なし（製品の業務仕様の文書の追加で、コマンドの挙動は変わらない）。

### 5.6. 残課題

- 型の grade は統合の後にオーケストレーターが流す。
- 照合の食い違いは PJR-AK5V で扱う。

## 6. 関連ドキュメント

- [[bps-deprecation-process|非推奨化]]: 本項目の成果物
- [[bps-deprecation-storage|保管]]: 本項目の成果物
- [[prj-0001:pjr-ak5v-bps-mapping-check-after-bps|PJR-AK5V]]: 食い違いの照合先
- [[sf-index|システム化機能一覧]]: `SF-DEPR-01`・`Q-03`
