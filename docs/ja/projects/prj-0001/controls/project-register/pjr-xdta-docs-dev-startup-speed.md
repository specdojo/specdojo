---
specdojo:
  id: prj-0001:pjr-xdta-docs-dev-startup-speed
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T21:37:33Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T22:41:51Z"
  conclusion: docs:dev の前段の再生成が external_projects のある設定で毎回全段を作り直していたのを直した。変更が無い起動は約 31 秒から約 9 秒になった
  commit_type: perf
  commit_scope: docs-site
---

# PJR-XDTA npm run docs:dev の起動を速くする

## 1. 概要

docs:dev の起動の段ごとの時間を測り、変わっていない図の SVG を作り直さないなど、遅い段を直す

## 2. 入力

- npm run docs:dev は、生成物の再生成（docs:generate:fresh）の後に docs-site の dev を起動する。以前の調べでは、起動時の Mermaid の SVG の作り直しが主な待ち時間とみられた（2026-12-02 は測り直していない）
- 2026-12-02 に利用者が推奨の案（まず段ごとに測り、遅い段を直す）で進めることを決めた

## 3. 完了条件

- このリポジトリで `npm run docs:dev` の起動を、変更が無い 2 回目の起動と、文書を 1 つ変えた後の起動について、段ごと（生成物の再生成、Mermaid、D2、VitePress の起動）に測り、個票の対応結果に表で書く。
- いちばん遅い段を直す。例: 図の元の中身が変わっていない SVG は作り直さず前回のものを使う、変えた図だけ作り直す。`docs:build` の出力（SVG と HTML）は直す前と同じになることを確かめる。
- 直しの前後の起動の秒数を個票の対応結果に書く。
- 単体テストで、変わっていない図を作り直さないことと、変えた図だけ作り直すことを確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。`package.json` の script の変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                     | 担当 | 状態 | メモ                                                     |
| --- | -------------------------------------------------------- | ---- | ---- | -------------------------------------------------------- |
| 1   | 起動を段ごとに測る                                       | DEV  | done | 対応結果の「時間」                                       |
| 2   | いちばん遅い段（生成物の再生成）を直す                   | DEV  | done | `external_projects` で判定をあきらめないようにした       |
| 3   | 変わっていない図を作り直さないことを単体テストで確かめる | DEV  | done | Mermaid・D2 とも既に作り直していなかった。テストを足した |
| 4   | 直した後の生成物が全段の生成と同じになることを確かめる   | DEV  | done | 対応結果の「生成物の比較」                               |

## 5. 対応結果

### 5.1. 実施内容

- `docs:dev` の段ごとの時間を測った。いちばん遅い段は Mermaid ではなく、前段の生成物の再生成（`docs:generate:fresh`）だった。PJR-E73Z の `--skip-fresh` は、`.specdojo/specdojo.config.json` に `external_projects`（`prj-0002`）が足された後、「入力を数えられない」として毎回 6 段すべてを流していた（`cannot determine inputs (external_projects are configured)`）。
- `src/commands/build-freshness.ts` の判定から `external_projects` を外した。既定の 6 段（exec refresh・catalog・register・yaml-pages・dashboard・index）は別リポジトリの project を読まない。`external_projects` を読むのは、登録簿へ書く操作（`register add` の委譲など）と orchestrator だけである。宣言は `.specdojo/` にあり、共通の鍵に入るため、宣言を変えれば全段を作り直す。`repos` と repo の外を指すパスは、今までどおり作り直す側に倒す。
- [[specdojo:command-reference|コマンドリファレンス]] の `build --skip-fresh` の説明を合わせた。
- Mermaid と D2 は、既に変わっていない図を作り直していなかった。Mermaid は文書ごとの manifest（更新時刻・大きさ）と図ごとのハッシュ名の SVG で、D2 は図ごとのハッシュ名の SVG で作り直しを避けている。閲覧用ツリーへの複製も更新時刻を保つため、manifest は効いている。コードは変えず、単体テストを足した。
- 単体テスト: `tests/src/commands/build-freshness.test.ts` に `external_projects` があっても変わっていない段を飛ばすテスト、`tests/packages/docs-site/gen-mermaid-svg.test.ts` と `tests/packages/docs-site/d2.test.ts` に、変えた図だけを作り直し、変えていない図・文書の SVG を残すテストを足した。

### 5.2. 時間

2026-12-02 にこの worktree（`dist` なし、tsx で流れる）で測った。再生成は `npm run -s docs:generate:fresh` の所要時間、VitePress は `specdojo-docs-site dev` の起動から `Local:` の行が出るまでの時間（Mermaid・D2 を含む）である。「文書を 1 つ変えた」は、この個票を書き換えた後に流した。単位は秒。

| 場合                        | 再生成 | Mermaid | D2       | VitePress の起動 | 合計 |
| --------------------------- | ------ | ------- | -------- | ---------------- | ---- |
| 直す前・変更なしの 2 回目   | 21.6   | 0.3     | 0.4 以下 | 9.0              | 30.6 |
| 直す前・文書を 1 つ変えた   | 19.8   | 0.2     | 0.4 以下 | 7.9              | 27.7 |
| 直した後・変更なし          | 0.7    | 0.1     | 0.4 以下 | 7.8              | 8.5  |
| 直した後・文書を 1 つ変えた | 16.0   | 0.1     | 0.4 以下 | 8.0              | 24.0 |

- 段の内訳: 直す前の再生成は 6 段すべて（exec refresh 2.5・catalog 0.5・register 6.3〜8.0・yaml-pages 1.3・dashboard 7.3・index 1.3）が流れた。直した後、変更なしでは全段を飛ばし、個票を変えた後は register 6.7・dashboard 7.3・index 1.2 だけが流れた。
- VitePress の起動の大半は検索の索引（local search の全ページの描画）で、debug ログで 6.4 秒だった。Mermaid は起動時の全走査と `buildStart` の 2 回の合計、D2 は単体で 0.34 秒、dev では Mermaid の `buildStart` の後から待受までの 0.4 秒に含まれる。
- 参考に、図のキャッシュが空の初回は Mermaid が 58.3 秒（68 文書・93 図）かかり、待受まで 68.5 秒だった。2 回目からは manifest で飛ばす。以前の調べで Mermaid が主な待ち時間とみられたのは、この初回の時間とみられる。

### 5.3. 生成物の比較

`docs:build` の経路（`docs:generate`、`--skip-fresh` なし）は、今回変えた判定を通らない。SVG の生成のコードも変えていない。そのため `docs:build` の SVG と HTML は直す前と同じになる。加えて、判定で段を飛ばした後の生成物が全段を流した生成物と同じかを、`docs/` 配下の `generated/` と `.specdojo/doc-index.json` の内容のハッシュで比べた。

- 個票を変えた後の `docs:generate:fresh`（register・dashboard・index だけが流れた）と、その直後の `docs:generate`（全段）で、383 ファイルのうち 382 ファイルが一致した。違ったのは `execution/generated/dashboard.md` の 4 行目の `generated_at`（生成した時刻）だけである。全段を 2 回続けて流しても同じ行だけが違う。

### 5.4. 判断した点

- 直す段は、完了条件の例（図の SVG）ではなく、測っていちばん遅かった再生成にした。図はすでに作り直していなかったためである。
- `external_projects` は判定をあきらめる理由から外した。既定の段のソースに `external_projects` の参照がなく（参照は `src/register/external-project.ts`・`src/register/cross-project.ts`・`src/commands/orchestrator.ts` などの書き込みや起動の経路だけ）、宣言は共通の鍵の `.specdojo/` に入るためである。手元の設定（`specdojo.local.config.json`）で変えられるのは `repos`（作り直す側のまま）・`external_projects` の path・references・同期の置き場で、既定の段の入力にならない。
- `docs:build` を 2 回（直す前と後）流して HTML を比べることはしなかった。`docs:build` の経路が今回の変更を通らないためである。文書サイトのビルドはオーケストレーターが区切りでまとめて流す。

### 5.5. 保護された設定

- 変えていない。`package.json` の script の変更も要らない。

### 5.6. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `specdojo build --skip-fresh`（`docs:dev` の前段の `docs:generate:fresh`）が、`external_projects` を設定したリポジトリで毎回全段を作り直していたのを直した。既定の段は別リポジトリの project を読まないため、`external_projects` があっても段ごとに判定する。このリポジトリでは、変更が無い 2 回目の `docs:dev` の起動が約 31 秒から約 9 秒になった。

### 5.7. 残課題

- 直した後に残る遅い段は、VitePress の検索の索引（約 6.4 秒）と、文書を変えた後の register（約 6.7 秒）・dashboard（約 7.3 秒）である。dev で検索の索引を後回しにする、register と dashboard を速くする、は別の項目にする候補である。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]: `build --skip-fresh` の説明を直した。
- [[prj-0001:pjr-e73z-docs-generate-fresh-per-step|PJR-E73Z]]: `--skip-fresh` を足した項目。`external_projects` で判定をあきらめる規則の出どころ。
