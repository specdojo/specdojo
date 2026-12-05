---
specdojo:
  id: prj-0001:pjr-r8q3-dependabot-major-evaluation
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
  registered_at: "2026-11-20T14:16:17Z"
  completed_at: "2026-12-05T00:48:18Z"
  conclusion: 評価のとおり、vitest を 5.1.2、docs-site の markdown-it を 15.0.3、全 workflow の actions/checkout・actions/setup-node を v7 に上げた。TypeScript 7 と @types/node 26 は上げず、.github/dependabot.yml の ignore で major の PR を止めた。CHANGELOG の Unreleased に markdown-it の更新を書いた。feature/prj-0001/deps-major-r8q3（ace1b10663）を develop に取り込んだ（a72ce5a299）
  derived_from:
    - PJR-P318
---

# PJR-R8Q3 Dependabot の major の更新を評価して上げるかを決める（TypeScript 7・vitest 5 ほか）

## 1. 概要

TypeScript 7・vitest 5・@types/node 26・markdown-it 15・actions/checkout と setup-node 7 の major の更新を、1 つずつ試して上げるかを決める

## 2. 入力

- 利用者の決定（2026-11-20、案 A）: major の更新は minor・patch と分け、担当 DEV が 1 つずつ評価する。期限は未定。今晩の列には入れない
- orchestrator の調べ（2026-11-20）: #36 に TypeScript 6.0.3→7.0.2、vitest 4.1.12→5.1.0、@types/node 25.9.8→26.6.6（ルート）。#40 は markdown-it 14.3.3→15.0.3（docs-site の配る依存）。#35 は actions/checkout と actions/setup-node の 5→7
- orchestrator の見立て（2026-11-20）: TypeScript 7 と vitest 5 は型の検査とテストの動きが変わるおそれがある。package.json・lockfile・.github/workflows は保護された設定のため、変更は案として個票に書き、反映は利用者の承認のもとで行う
- 利用者の決定（2026-12-03）: 評価の報告にある major の更新は v0.12.0 には入れず、v0.12.0 の後に持ち越す

## 3. 完了条件

- Dependabot の major の更新のうち、vitest 5、`@types/node` 26、markdown-it 15（docs-site）、GitHub Actions の `actions/checkout`・`actions/setup-node` 7 を、1 つずつ worktree で試し、上げてよいかを評価する。TypeScript 7 は、7.0 に安定した API がなく typescript-eslint が対応していないため評価から外し、6 系のままにする（indie の判断、2026-11-30）。
- 試すときは worktree の中だけで `package.json` と lockfile を変えて `npm ci`・`npm run check` 相当の検査を流し、壊れる箇所と直し方を調べる。worktree の `package.json`・lockfile・workflow の変更は commit しない（保護された設定のため）。
- 更新ごとに、上げてよいか・直す箇所・リスクを表にした評価の報告を個票の対応結果に書く。上げる場合の `package.json` と workflow の変更の全文の案も書く。反映は indie の承認のもとオーケストレーターが行う。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・lockfile・`lefthook.yml`・`.github/workflows/` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                | 担当               | 状態 | メモ                                                                                                                                  |
| --- | ----------------------------------------------------------------------------------- | ------------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 試す環境を確かめる                                                                  | DEV                | done | executor の sandbox は npm レジストリに届かず、`npm install` で新しい版を入れられない。入れずに確かめられる範囲を机上と実測で評価した |
| 2   | vitest 5 の破壊的変更を、テストと vitest の設定に照らす                             | DEV                | done | 当たる箇所なし。詳細は「vitest 5」                                                                                                    |
| 3   | vitest 5 を入れて `npm ci`・`npm run check` を流す                                  | オーケストレーター | open | sandbox からレジストリに届かず入れられないため。手順は「ホストで試す手順」                                                            |
| 4   | `@types/node` 26 を評価する                                                         | DEV                | done | 上げない（見送り）と決めた。詳細は「`@types/node` 26」                                                                                |
| 5   | markdown-it 14 と 15 で、リポジトリの全 Markdown の解析結果を比べる                 | DEV                | done | ルートに 15.0.3 が入っていたため実測した。差はゼロ                                                                                    |
| 6   | docs-site に markdown-it 15 を入れて `npm run lint:d2`・`npm run docs:build` を流す | オーケストレーター | open | sandbox からレジストリに届かず入れられないため。手順は「ホストで試す手順」                                                            |
| 7   | `actions/checkout`・`actions/setup-node` 7 の変更を、workflow に照らす              | DEV                | done | 当たる箇所なし。詳細は「GitHub Actions 7」                                                                                            |
| 8   | actions 7 の workflow を GitHub 上で流す                                            | オーケストレーター | open | workflow は GitHub の runner でしか動かず、push が要るため                                                                            |
| 9   | 変更の全文の案と CHANGELOG の文案を書く                                             | DEV                | done | 「変更の案」と「CHANGELOG に書く事項」                                                                                                |

## 5. 対応結果

### 5.1. 評価の結論

executor の sandbox は npm レジストリに届かないため、新しい版を入れて `npm ci`・`npm run check` を流すことはできなかった。markdown-it 15 だけは、ルートの `node_modules` に markdownlint-cli の依存として 15.0.3 が入っていたため、14.3.3 と並べて実測した。ほかは公式の移行ガイド・リリースノートと、リポジトリの使い方の照合で評価した。上げる前に、「ホストで試す手順」で 1 つずつ確かめる。

| 更新                                   | 上げてよいか                                    | 直す箇所                                                      | リスク                                                                                                                                  |
| -------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| vitest 4.1.12→5.1.0（ルート）          | 上げてよい（ホストの `npm run check` が通れば） | `package.json` の版だけ。テストと設定の書き換えは不要の見込み | 中。`clearMocks` の既定が `true` になり、`beforeAll` や module の先頭で呼んだ mock の呼び出し履歴が各テストの前に消える。実測で確かめる |
| `@types/node` 25.9.8→26.6.6（ルート）  | 上げない（見送り）                              | なし                                                          | 上げると、`engines` の Node 22.17 と CI の Node 24 に無い API（`Temporal` の global、`node:ffi` など）が型の検査を通る                  |
| markdown-it 14.3.3→15.0.3（docs-site） | 上げてよい                                      | `packages/docs-site/package.json` の版だけ                    | 低。全 8,133 ファイルで fence の抽出も HTML も一致した。配る依存のため docs-site の版を上げて公開する                                   |
| `actions/checkout` 5→7                 | 上げてよい                                      | 10 本の workflow の `uses:`                                   | 低。v7 の fork PR の checkout の拒否は `pull_request_target`・`workflow_run` だけが対象で、どの workflow も使っていない                 |
| `actions/setup-node` 5→7               | 上げてよい                                      | 9 本の workflow の `uses:`                                    | 低。v7 で消えた仮の `NODE_AUTH_TOKEN` に頼る箇所はない。公開の 3 本は Trusted Publishing（OIDC）で、影響を受けない                      |
| TypeScript 6.0.3→7.0.2                 | 評価から外し、6 系のままにする                  | なし                                                          | indie の判断（2026-11-30）。7.0 に安定した API がなく、typescript-eslint が対応していない                                               |

### 5.2. vitest 5

公式の移行ガイド（<https://vitest.dev/guide/migration>）の破壊的変更を、`tests/`・`vitest*.config.ts`・`src/commands/nightly-integration-tests.ts` に照らした。

- 動作の前提: Node.js 22.12 以上と Vite 6.4 以上。`engines` は Node 22.17 以上、ルートの `overrides` は vite `^8.3.8` で満たす。vite は vitest の直の依存から peer の依存に変わるが、npm は peer を自動で入れるため、`devDependencies` に足さない（足すと `overrides` の vite と指定をそろえる必要がある）。
- `await` していない `resolves`・`rejects` は失敗になる: 158 か所を文の先頭まで遡って調べ、`await` も `return` も無いのは `tests/src/exec/scheduler-lock-async.test.ts` の 1 か所だけだった。変数に受けて後で `await rejected` しているため当たらない。
- `vi.mock`・`vi.hoisted` を callback の中で呼ぶと例外になる: 呼び出しはすべて module の先頭にある。
- `test.sequential`・`bench`・`toThrow("")`・`jest.Matchers`・`VITEST_POOL_ID`・削除された入口（`vitest/reporters` など）: 使っていない。`vitest/node` の `Reporter`・`TestModule` は残り、`TestModule.diagnostic()` は項目が増えるだけ。
- inline の project の `extends` の既定が `true` になる: `vitest.config.ts` の 2 つの project は `extends` に設定ファイルを明示し、参照先は `projects` を持たないため当たらない。plugin が無いため、Vite server の共有にも当たらない。
- `json` の reporter が既定でファイルに書く: nightly の `--outputFile.json=` は出力先を明示しているため変わらない。
- `clearMocks` の既定が `true`: `mockClear` は実装を残すため、`worktree-async.test.ts` の先頭の `mockReturnValue` は効き続ける。`beforeAll` で呼んだ mock の呼び出し回数を後のテストで数える書き方は見つからなかったが、静的な検索では漏れうるため、ホストの `npm run check` で確かめる。

### 5.3. `@types/node` 26

上げない。`@types/node` は実行する Node の型であり、上げても機能は増えない。`engines` は Node 22.17 以上、CI は Node 24 で、26 の型は実行時に無い API を型の検査に通してしまう。Node 26 で消えた API（`http.Server.prototype.writeHeader()`・`_stream_*` の内部 module）はコードで使っていないため、上げても今の型の検査は通る見込みだが、利点がない。今の 25 も CI より新しく、型を CI の Node 24 に合わせる（`^24`）かは別の判断とし、本タスクでは変えない。

Dependabot が major の PR を毎回出さないよう、`.github/dependabot.yml` の npm の更新に `ignore` を足す案を「変更の案」に書いた。`.github/dependabot.yml` は保護された設定とみなし、反映は indie の承認のもとオーケストレーターが行う。

### 5.4. markdown-it 15

docs-site が markdown-it を直に使うのは `packages/docs-site/src/d2.mjs` の D2 の fence の抽出だけで、`require("markdown-it")` と `parse()` の token（`type`・`info`・`map`・`content`）を読む。VitePress 1.6.4 は markdown-it 14 を内に同梱しており、直の依存を上げても文書サイトの描画は変わらない。

`tmp/r8q3/compare-markdown-it.mjs` で、git 管理の全 Markdown 8,133 ファイルを 14.3.3（docs-site）と 15.0.3（ルート）で解析し比べた。

```text
{ "v14": "14.3.3", "v15": "15.0.3", "files": 8133, "fenceCount": 1743, "d2Count": 43, "fenceDiff": 0, "htmlDiff": 0 }
```

fence の抽出（`d2.mjs` と同じ frontmatter の除き方）も `render()` の HTML も一致した。15 は `exports` で `markdown-it/*` の深い import を塞ぐが、リポジトリに深い import はない。CommonJS の `require` も 15 で動いた。

### 5.5. GitHub Actions 7

`check-register-push`・`check-run-record-layout`・`security-audit`・`codeql`・`check-evidence-secrets`・`deploy`・`publish-docs-site`・`publish-docs-lint`・`publish-specdojo` は `actions/checkout@v5`（`codeql` 以外は `actions/setup-node@v5`）、`onboarding` は v4 を使う。

- `actions/checkout` 6: 認証情報の保存先が `.git/config` から `$RUNNER_TEMP` の別ファイルに変わった。`publish-specdojo` の `git fetch origin main` は保存された認証情報で動き続ける。`git push` する workflow はない。
- `actions/checkout` 7: `pull_request_target`・`workflow_run` で fork PR の code を checkout しなくなった。trigger は `push`・`pull_request`・`workflow_dispatch`・`workflow_call`・`schedule` だけで、当たらない。内部の ESM 化は入出力を変えない。
- `actions/setup-node` 6: 自動の cache は npm に限られた。`onboarding` 以外は `cache: npm` を明示している。
- `actions/setup-node` 7: `registry-url` を指定したとき、仮の `NODE_AUTH_TOKEN` を出さなくなった。`registry-url` を使う公開の 3 本は Trusted Publishing（`id-token: write`）で公開し、README は OIDC が影響を受けないとしている。公開済みの版を調べる `npm view` は公開の情報を読むだけで、認証は要らない。

`onboarding` も v4 から 7 に上げる案にした。v4 は node20 の runtime で、ほかの workflow とそろえるためである。

### 5.6. ホストで試す手順

sandbox で流せなかった試しを、オーケストレーターがホストの worktree で 1 つずつ流す。`package.json`・lockfile の変更は、評価が済んだら捨てる（`git checkout -- package.json package-lock.json` など）。

1. vitest 5: `npm install -D vitest@^5.1.0` の後に `npm run check`。失敗したら `clearMocks` の影響を疑い、該当のテストで呼び出し回数の数え方を直すか、設定に `clearMocks: false` を足すかを決める。
2. markdown-it 15: `npm --prefix packages/docs-site install markdown-it@^15.0.3` の後に `npm --prefix packages/docs-site run typecheck`・`npm run lint:d2`・`npm run docs:build`。
3. actions 7: 「変更の案」の workflow を feature ブランチに載せ、`pull_request` で動く workflow（`check-run-record-layout`・`security-audit`・`codeql`・`check-evidence-secrets`）と `workflow_dispatch` の `onboarding` が通ることを確かめる。公開の 3 本は次の公開のときに確かめる。

### 5.7. 変更の案

反映は indie の承認のもとオーケストレーターが行う。lockfile は `npm install` で作り直す。

ルートの `package.json`（vitest 5）:

```diff
-    "vitest": "^4.1.12"
+    "vitest": "^5.1.0"
```

`packages/docs-site/package.json`（markdown-it 15）:

```diff
-    "markdown-it": "^14.3.3",
+    "markdown-it": "^15.0.3",
```

workflow（actions 7）。次の置き換えを `.github/workflows/` の全ファイルに当てる。`with:` の入力は変えない。

```diff
# check-register-push.yml・check-run-record-layout.yml・check-evidence-secrets.yml・security-audit.yml・deploy.yml・publish-docs-site.yml・publish-docs-lint.yml・publish-specdojo.yml
-        uses: actions/checkout@v5
+        uses: actions/checkout@v7
-        uses: actions/setup-node@v5
+        uses: actions/setup-node@v7
# codeql.yml
-      - uses: actions/checkout@v5
+      - uses: actions/checkout@v7
# onboarding.yml
-      - uses: actions/checkout@v4
-      - uses: actions/setup-node@v4
+      - uses: actions/checkout@v7
+      - uses: actions/setup-node@v7
```

`.github/dependabot.yml`（TypeScript と `@types/node` の major の PR を止める）。npm の `updates` の要素の `open-pull-requests-limit: 10` の後に足す。TypeScript は typescript-eslint が 7 に対応したら外す。

```yaml
ignore:
  # TypeScript 7 は typescript-eslint の対応まで 6 系に留める（PJR-R8Q3）。
  - dependency-name: typescript
    update-types: ["version-update:semver-major"]
  # @types/node は engines と CI の Node に合わせ、major は手で上げる（PJR-R8Q3）。
  - dependency-name: "@types/node"
    update-types: ["version-update:semver-major"]
```

### 5.8. 迷った点と決めたこと

- 試しを sandbox で流せない点: 完了条件は worktree で `npm ci` と検査を流すことを求めるが、レジストリに届かない。入れずに確かめられる範囲（markdown-it の実測と、破壊的変更の照合）を済ませ、入れて流す試しは作業内容の表に `open` で残し、ホストの手順を書いた。
- `@types/node` 26 は、型の検査が通る見込みでも上げないと決めた。実行する Node より新しい型は、実行時に無い API の誤用を見逃すためである。
- vitest 5 で vite を `devDependencies` に足さないと決めた。npm は peer を自動で入れ、足すと `overrides` の vite と指定をそろえる手間が増えるためである。
- `onboarding` の v4 も 7 に含めた。Dependabot の #35 は 5→7 だが、同じ action の版をそろえると管理が楽なためである。

### 5.9. CHANGELOG に書く事項

反映した更新だけを `[Unreleased]` に足す。vitest と actions は利用者に影響しないため書かない。

- 区分「依存関係」: `@specdojo/docs-site` の markdown-it を 15.0.3 へ更新しました。D2 の図の抽出の結果は変わりません（PJR-R8Q3）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-p318-security-automation]]: Dependabot を入れた派生元。
