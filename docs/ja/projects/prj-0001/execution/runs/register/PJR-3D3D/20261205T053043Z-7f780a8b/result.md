---
specdojo:
  id: prj-0001:xer-pjr-3d3d-20261205t053043z-7f780a8b
  type: exec-result
  task_id: PJR-3D3D
  mode: edit
  status: complete
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-3D3D/20261205T053043Z-7f780a8b/plan.md
  started_at: "2026-12-05T05:30:51.828Z"
  completed_at: "2026-12-05T05:58:00.168Z"
  agent: carbon-executor
---

# Edit Result

## 1. 実施内容

- PJR-3D3D の実装（`trace touched`、`trace stale --report`、dashboard の小節、`rtn-trace-stale-report`、単体テスト、ガイド 3 件、個票）は前回までに済んでいる。今回は新しい変更を加えず、保護された設定（`lefthook.yml`・`.github/workflows/trace-touched.yml`）の変更の全文の案が個票の「保護された設定の案」の節にあることを確かめ、handoff にも同じ全文を載せた。

## 2. 変更ファイル

- `docs/ja/specdojo/guides/review-guide.md`: 変更、+1 / -1 行
- `docs/ja/specdojo/guides/routine-operation-guide.md`: 変更、+6 / -0 行
- `docs/ja/specdojo/references/command-reference.md`: 変更、+28 / -6 行
- `src/dashboard/dashboard.ts`: 変更、+2 / -0 行
- `src/shared/evidence-hash.ts`: 変更、+33 / -4 行
- `src/trace/command.ts`: 変更、+81 / -16 行
- `src/trace/stale.ts`: 変更、+1 / -1 行
- `docs/ja/projects/prj-0001/execution/reports/trace-stale/trace-stale-20261205T054936Z.md`: 追加、+22 / -0 行
- `docs/ja/projects/prj-0001/routines/rtn-trace-stale-report.yaml`: 追加、+21 / -0 行
- `src/dashboard/trace-stale.ts`: 追加、+42 / -0 行
- `src/trace/stale-report.ts`: 追加、+101 / -0 行
- `src/trace/touched.ts`: 追加、+219 / -0 行
- `tests/src/trace/touched.test.ts`: 追加、+247 / -0 行

## 3. 申し送り

- 保護された設定の反映はオーケストレーターが利用者の承認のもとで行う。`lefthook.yml` の `pre-commit.commands` に次の段を足す: ```yaml # 変更が ready の文書の根拠（evidence_refs）に触れるときに警告する（PJR-3D3D・BEQ7）。 # 警告だけで commit は止めない。hook の入口を devDependency に頼らせないため build 済みの dist を使い、無ければ何もしない。 trace-touched-warning: skip: - ref: project/*/sync/* run: "[ ! -f dist/specdojo.js ] || node dist/specdojo.js trace touched --staged || true"``` PJR-BPYT の決定に合わせて `--project` は付けていない。
- `.github/workflows/trace-touched.yml` を次の全文で足す: ```yaml name: Warn on ready document evidence changes on: push: branches: - "**" # 登録簿の専用ブランチは個票とイベントだけで、実装の根拠を変えない。 - "!project/*/sync/**" - "!project/*/register" pull_request: workflow_dispatch: permissions: contents: read jobs: trace-touched: runs-on: ubuntu-latest steps: - uses: actions/checkout@v7 with: fetch-depth: 0 - uses: actions/setup-node@v7 with: node-version: 24 cache: npm - run: npm ci - name: Warn when a change touches the evidence of a ready document # 警告だけで失敗にしない（PJR-3D3D・BEQ7）。 continue-on-error: true env: BASE: ${{ github.event_name == 'pull_request' && github.event.pull_request.base.sha || github.event.before }} run: | if [ -z "$BASE" ] || [ "$BASE" = "0000000000000000000000000000000000000000" ] || ! git cat-file -e "$BASE^{commit}" 2&gt;/dev/null; then BASE="$(git rev-parse --verify --quiet HEAD~1 || true)" fi if [ -z "$BASE" ]; then echo "trace touched: no base commit; skipped" exit 0 fi node --import tsx src/specdojo.ts trace touched --base "$BASE" --format github```
- 反映後に確かめること: ready の文書の根拠を変える commit で hook の警告が出ること。PR で GitHub Actions の注記が出て、workflow が失敗にならないこと（`continue-on-error: true`）。
- `rtn-trace-stale-report`（毎朝 6 時、`args: [trace, stale, --report]`）は `enabled: false` で足した。有効にするかは人が決める。
- 試しに書いた朝報告 `docs/ja/projects/prj-0001/execution/reports/trace-stale/trace-stale-20261205T054936Z.md` が作業ツリーに残っている（sandbox で削除の承認が得られなかった）。commit に含めず消す。
- `src/dashboard/dashboard.ts` は以前から ESLint の `max-lines` の警告（1,000 行超）があり、今回 1 行増えた。小節の本体は `src/dashboard/trace-stale.ts` に分けてある。
- CHANGELOG に書く事項（区分: 追加）: `trace touched` を足しました。commit の hook（`--staged`）と CI（`--base &lt;rev&gt;`、`--format github`）から呼び、変更が `status: ready` の文書の根拠（`evidence_refs` のファイルと `symbol`）に触れるとき、どの文書の根拠かを警告します。整形だけの変更では警告せず、commit や CI は止めません。`trace stale --report` で根拠が変わった文書の一覧を朝報告に書け、dashboard の「Grade」の章にも件数と一覧を出します（PJR-3D3D）。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-05T05:55:12.139Z に再開

## 4. 進め方

reporter を使わず、runner が executor の報告（`final_message`・`handoff`）と証跡から機械的に作成した（`pipeline.mechanical_result`）。
