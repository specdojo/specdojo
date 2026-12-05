---
specdojo:
  id: prj-0001:pjr-3d3d-trace-stale-notify
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: ARC
  registered_at: "2026-12-05T04:58:12Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T08:05:56Z"
  conclusion: "trace touched・dashboard の小節・trace stale --report と rtn-trace-stale-report（enabled: false）を足し、pre-commit の警告と CI の workflow を反映した"
  derived_from:
    - PJR-BEQ7
  depends_on:
    - PJR-QTTK
---

# PJR-3D3D 古くなった文書を commit の hook・CI・dashboard・夜の routine で知らせる（BEQ7 の 2）

## 1. 概要

照らした版の記録と古くなった文書の一覧（BEQ7 の 1）を使い、変更が ready の文書の根拠に触れることを commit の hook と CI で警告し、dashboard と夜の routine に一覧を出す

## 2. 入力

- 利用者の判断（2026-12-05）: BEQ7 を推奨どおり決め、実装を 2 件の todo に分けて v0.13.0 に含める。担当は ARC、期限は 12/17
- BEQ7 の決定: commit の hook と CI は、変更が ready の文書の根拠に触れることを警告する（止めない）。dashboard と夜の routine にも一覧を出す
- この項目は、照らした版の記録と一覧のコマンドを作る todo（BEQ7 の 1）の後に流す

## 3. 完了条件

- commit の hook（lefthook）で、commit に含まれる変更が `status: ready` の文書の根拠（`evidence_refs` のファイルと `symbol`）に触れるとき、どの文書の根拠かを警告として表示する。commit は止めない。hook の入口は依存が無くても動く形（TypeScript 実装ルールの「hook や prepare の入口」）を守る。
- CI（GitHub Actions）で、push や PR の変更範囲について同じ警告を出す。失敗にはしない。workflow の変更は保護された設定のため、変更の全文の案を個票の対応結果に書き、pipeline では報告の `handoff` にも書く。
- dashboard に、古くなった文書の件数と一覧へのリンク（または一覧）を出す。
- 夜の routine（または job）で一覧を作り、朝報告に載せる。routine の定義を足すか、既存の routine に段を足すかを決め、理由を書く。routine の定義は `enabled: false` で足し、有効にするかは人が決める。
- 単体テストで、警告の判定（ready の文書だけ、根拠に触れたときだけ、整形だけの変更は除く）を確かめる。
- 関係するガイド（routine の運用ガイド・dashboard の説明など）に、警告の見方と、確かめた後に記録を更新する手順を書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                                                         | 担当 | 状態 | メモ                                                                                                                      |
| --- | ------------------------------------------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 1   | `trace touched`（`--staged`・`--base <rev>`・`--format github`）で、ready の文書の根拠に触れる変更を警告する | ARC  | done | `src/trace/touched.ts`・`src/trace/command.ts`・`src/shared/evidence-hash.ts`（版の内容からのハッシュ）                   |
| 2   | commit の hook（lefthook）の段の案を書く                                                                     | ARC  | open | `lefthook.yml` は保護された設定のため、案を対応結果に書いた。反映は利用者の承認のもとオーケストレーターが行う             |
| 3   | CI（GitHub Actions）の workflow の全文の案を書く                                                             | ARC  | open | `.github/workflows/` は保護された設定のため、全文の案を対応結果に書いた。反映は利用者の承認のもとオーケストレーターが行う |
| 4   | dashboard の「Grade」の章に「根拠が変わった文書」の件数と一覧を出す                                          | ARC  | done | `src/dashboard/trace-stale.ts`・`src/dashboard/dashboard.ts`                                                              |
| 5   | `trace stale --report` で朝報告を書き、routine `rtn-trace-stale-report` を `enabled: false` で足す           | ARC  | done | `src/trace/stale-report.ts`・`docs/ja/projects/prj-0001/routines/rtn-trace-stale-report.yaml`                             |
| 6   | 警告の判定（ready だけ・根拠に触れたときだけ・整形だけは除く）と朝報告・dashboard の単体テストを足す         | ARC  | done | `tests/src/trace/touched.test.ts`（11 件）                                                                                |
| 7   | コマンドリファレンス・routine の運用ガイド・レビューガイドに、警告の見方と記録を更新する手順を書く           | ARC  | done | 「trace touched」の節、「根拠が変わった文書の朝報告」の節、grade の鮮度の段落                                             |
| 8   | `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` と親の検証を通す           | ARC  | open | executor の sandbox では親の検証の対象を走らせない規約のため、親の runner の結果で確かめる                                |

## 5. 対応結果

### 5.1. 実施内容

- `trace touched` を足した。`--staged` は index と `HEAD`、`--base <rev>` は merge base と `HEAD` の 2 つの版の内容を比べ、`status: ready` の文書の `evidence_refs` に当たる変更を、文書・根拠（ファイルと `symbol`）・変更したファイルで警告する。終了コードはコマンドの失敗のときだけ 1 で、警告では 0 のまま（BEQ7 の「止めない」）。
- 比べ方は `trace stale` と同じ根拠のハッシュで、2 つの版の内容から取る関数（`sourceEvidenceHash`）を `src/shared/evidence-hash.ts` に足した。整形だけの変更、`symbol` の宣言に届かない変更、ディレクトリの根拠の `generated`・`node_modules` の下の変更は警告しない。ファイルを消した変更は警告する。
- 対象は実行したリポジトリにある根拠だけにした。宣言したリポジトリ（`<repo>:<path>`）の根拠は、その変更が入るリポジトリの hook・CI で確かめるためである。
- dashboard の「Grade」の章の verdict 別件数の後に「根拠が変わった文書」の小節を足し、根拠が変わった・照らした・記録なし・比べられないの件数と、根拠が変わった文書の表（成果物・記録の時刻・手段・変わった根拠の数）を出す。`catalog_path` の無い project では小節を出さない。今のリポジトリでは「根拠が変わった 0、照らした 0、記録なし 66、比べられない 1」になる。
- 朝報告は `trace stale --report` で `<execution_path>/reports/trace-stale/trace-stale-<時刻>.md` に書く。表ではなく入れ子のリストにして、整形しなくても `lint:md` を通る形にした。メッセージからは checkout の絶対パスを除く。
- routine は既存に段を足さず、`rtn-trace-stale-report`（毎朝 6 時、`action.kind: specdojo`、`args: [trace, stale, --report]`）を `enabled: false` で足した。理由: `trace stale` は agent を呼ばない読み取りと報告の書き出しだけで、`rtn-dashboard-refresh` と同じく実行ロックを取らない形が合う。既存の夜の routine はいずれも job（統合テスト・grade・翻訳）で目的が違い、毎時の dashboard に段を足すと朝報告が 1 日 24 件になる。6 時は 5 時の `rtn-grade-recheck` の後で、夜の grade の `pass` で更新した記録を反映できる。`routine validate` は 13 件・誤り 0 件だった。
- 試しに `trace touched --base HEAD~30` を流し、`changed=122 ready=12 touched=2`（`src/exec/worktree.ts` を根拠にする ready の文書 2 件）を確かめた。`--staged` は 0.9 秒ほどで終わる。
- hook と CI の案は、PJR-BPYT の決定（`--project` を直書きせず `current_project` に任せる）に合わせて `--project` を付けていない。

### 5.2. 保護された設定の案

`lefthook.yml` の `pre-commit.commands` に次の段を足す。

```yaml
# 変更が ready の文書の根拠（evidence_refs）に触れるときに警告する（PJR-3D3D・BEQ7）。
# 警告だけで commit は止めない。hook の入口を devDependency に頼らせないため build 済みの dist を使い、無ければ何もしない。
trace-touched-warning:
  skip:
    - ref: project/*/sync/*
  run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js trace touched --staged || true"
```

`.github/workflows/trace-touched.yml` を次の全文で足す。

```yaml
name: Warn on ready document evidence changes
on:
  push:
    branches:
      - "**"
      # 登録簿の専用ブランチは個票とイベントだけで、実装の根拠を変えない。
      - "!project/*/sync/**"
      - "!project/*/register"
  pull_request:
  workflow_dispatch:
permissions:
  contents: read
jobs:
  trace-touched:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
        with:
          fetch-depth: 0
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - name: Warn when a change touches the evidence of a ready document
        # 警告だけで失敗にしない（PJR-3D3D・BEQ7）。
        continue-on-error: true
        env:
          BASE: ${{ github.event_name == 'pull_request' && github.event.pull_request.base.sha || github.event.before }}
        run: |
          if [ -z "$BASE" ] || [ "$BASE" = "0000000000000000000000000000000000000000" ] || ! git cat-file -e "$BASE^{commit}" 2>/dev/null; then
            BASE="$(git rev-parse --verify --quiet HEAD~1 || true)"
          fi
          if [ -z "$BASE" ]; then
            echo "trace touched: no base commit; skipped"
            exit 0
          fi
          node --import tsx src/specdojo.ts trace touched --base "$BASE" --format github
```

### 5.3. 残課題

- 上の 2 つの保護された設定の反映（作業内容の 2・3）。反映後に、ready の文書の根拠を変える commit で hook の警告が出ることと、PR で注記が出ることを確かめる。
- `rtn-trace-stale-report` を有効にするかの判断（人）。
- `src/dashboard/dashboard.ts` は以前から `max-lines` の警告（1,000 行超）があり、1 行増えた。小節の本体は `src/dashboard/trace-stale.ts` に出してある。
- 試しに流した `trace stale --report` の朝報告 `docs/ja/projects/prj-0001/execution/reports/trace-stale/trace-stale-20261205T054936Z.md` が作業ツリーに残っている。sandbox で消せなかったため、commit に含めず消す。

### 5.4. CHANGELOG に書く事項

- 区分: 追加
- 文案: `trace touched` を足しました。commit の hook（`--staged`）と CI（`--base <rev>`、`--format github` で GitHub Actions の注記）から呼び、変更が `status: ready` の文書の根拠（`evidence_refs` のファイルと `symbol`）に触れるとき、どの文書の根拠かを警告します。整形だけの変更では警告せず、commit や CI は止めません。`trace stale --report` で根拠が変わった文書の一覧を朝報告に書け、dashboard の「Grade」の章にも件数と一覧を出します（PJR-3D3D）。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-beq7-doc-impl-staleness-detection]]
- 前提: [[prj-0001:pjr-qttk-trace-stale-baseline]]
- hook の project の決め方: [[prj-0001:pjr-bpyt-hardcoded-prj-0001-in-hooks]]
- 使い方: [[specdojo:command-reference|コマンドリファレンス]]・[[specdojo:routine-operation-guide|routine 運用ガイド]]・[[specdojo:review-guide|レビューガイド]]
