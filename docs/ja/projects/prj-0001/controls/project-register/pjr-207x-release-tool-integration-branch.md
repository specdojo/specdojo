---
specdojo:
  id: prj-0001:pjr-207x-release-tool-integration-branch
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
  registered_at: "2026-12-07T22:47:01Z"
  due_on: "2026-12-09"
  completed_at: "2026-12-07T22:57:10Z"
  conclusion: publish.mjs が統合ブランチを develop か project/`<id>`/develop（設定の projects にある ID）から自動で判定し、--develop-branch で指定もできるようにした。最初の公開（main が無い新しいリポジトリ）の 7 段の手順書と、SKILL.md を直す案を個票に書いた
  derived_from:
    - PJR-4KJE
---

# PJR-207X リリースの道具が統合ブランチを決め打ちしないようにし、最初の公開の手順を書く

## 1. 概要

PJR-4KJE（移す前の下書きの監査）の No.4（Fable AUD-06・sol AUD-06）への対応。リリースの道具 `tools/release/publish.mjs` は統合ブランチを `project/prj-0001/develop` に決め打ちしていて（`DEFAULT_DEVELOP_BRANCH`）、分けた後の `specdojo-cli`（統合ブランチは `develop`）では事前確認の段で止まる。また、履歴なしで作る新しいリポジトリでの最初の main・タグ・`site/next`・npm の公開の順番が決まっていない。依存の方式は、利用者の決定（2026-12-08）で「先に `specdojo-cli` を push して v0.15.0 を npm に公開し、`specdojo-specdojo` はその版に依存する」とした。

## 2. 入力

- 利用者が 2026-12-08 に、監査の指摘のうち今の develop で直すもの（A）として起票を承認した（担当 DEV・期限 12/9）

## 3. 完了条件

1. `publish.mjs` が統合ブランチを決め打ちせず、引数（例: `--develop-branch`）か設定から受け取る。既定は、今のリポジトリでも分けた後の `specdojo-cli` でも正しく動く形にする（例: 現在のブランチが `develop` か `project/<id>/develop` のどちらかなら受け付ける、など）。選んだ方式と理由を対応結果に書く。今のリポジトリでの `--dry-run` の結果は変わらない。
2. 使い方の表示（60 行目付近の段の説明）と、関係するガイド・`CONTRIBUTING.md` のリリースの節の、統合ブランチの記述を合わせる。`.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため直接変えず、直す案を個票の対応結果と報告の `handoff` に書く。
3. 新しい `specdojo-cli` での最初の公開の手順書を、個票の対応結果に書く。少なくとも次の順番と、各段の担当（利用者・オーケストレーター）と確かめ方を含める: `develop` の push → `main` の作り方 → v0.15.0 のタグ → npm の 3 パッケージの公開（trusted publishing）→ 文書サイトの stable と `site/next`（`docs.specdojo.org`）→ `specdojo-specdojo` の依存を `^0.15.0` にして push。`deploy.yml` が main 上の `v*` タグを要ること（sol SOL-05）と、`publish-*.yml` が `origin/main` を要ることを踏まえる。
4. 単体テストで、統合ブランチの受け付け（`develop`・`project/<id>/develop`・それ以外を拒否）を確かめる。
5. `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` が通る。`npm test` の全件は親の検証で確かめる。

## 4. 作業内容

| No  | 作業                                                                                              | 担当   | 状態 | メモ                                                                                  |
| --- | ------------------------------------------------------------------------------------------------- | ------ | ---- | ------------------------------------------------------------------------------------- |
| 1   | `publish.mjs` の統合ブランチの決め打ちをやめ、`resolveDevelopBranch` と `--develop-branch` を足す | DEV    | done | 型定義 `publish.d.mts` も合わせた                                                     |
| 2   | 使い方の表示と `CONTRIBUTING.md` のリリースの節の統合ブランチの記述を合わせる                     | DEV    | done | `branch-workflow-guide` はリリースの道具に触れていないため変えていない                |
| 3   | `.agents/skills/prj-0001-release/SKILL.md` を直す案を書く                                         | DEV    | done | 保護された設定のため案のみ。対応結果の「SKILL.md を直す案」                           |
| 4   | 新しい `specdojo-cli` での最初の公開の手順書を書く                                                | DEV    | done | 対応結果の「最初の公開の手順」                                                        |
| 5   | 統合ブランチの受け付けの単体テストを足す                                                          | DEV    | done | `tests/tools/release-publish.test.ts`                                                 |
| 6   | 今のリポジトリの `project/prj-0001/develop` で `--dry-run` の結果が変わらないことを実物で確かめる | 利用者 | open | gh の認証とネットワークが要り、executor の worktree は `exec/` ブランチのため流せない |

## 5. 対応結果

### 5.1. 選んだ方式と理由

- `tools/release/publish.mjs` に `resolveDevelopBranch` を足した。`--develop-branch <ブランチ>`（または `--develop-branch=<ブランチ>`）の指定があれば、現在のブランチがそれと一致することだけを確かめる。指定がなければ、現在のブランチが `develop` か、`project/<id>/develop`（`<id>` は `.specdojo/specdojo.config.json` の `projects` にある ID）なら、そのブランチを PR の head として使う。ほかのブランチでは、受け付ける名前の一覧と `--develop-branch` の案内を出して止まる。
- 理由: 分けた後の `specdojo-cli` は `develop`、今のリポジトリは `project/prj-0001/develop` で、どちらも引数なしで動く。`project/*/develop` を何でも受け付けず設定の `projects` に限ったのは、今のリポジトリで `project/prj-0002/develop` のような他の project の統合ブランチから誤って出さないためである（今の設定の `projects` は `prj-0001` だけ）。設定は事前確認の段で元から読んでいるため、新しい設定項目は足していない。
- 今のリポジトリでの `--dry-run`: `project/prj-0001/develop` 上では受け付ける名前に一致し、`[1/8] 事前確認（version=…, branch=project/prj-0001/develop）` 以降の表示と `gh pr list --head project/prj-0001/develop` の呼び出しは前と同じになる。変わるのは、統合ブランチ以外で流したときのエラーの文言だけである。実物での確認は作業内容の No.6（利用者）に残した。
- 定数 `DEFAULT_DEVELOP_BRANCH`（`project/prj-0001/develop`）は廃止し、`DEVELOP_BRANCH`（`develop`）に置き換えた。使っていたのはテストだけである。
- 使い方の表示は、段 1 の説明を「統合ブランチ（develop または `project/<id>/develop`）」にし、`--develop-branch` の説明を足した。冒頭の「prj-0001（specdojo）の」は「specdojo の」にした。
- `CONTRIBUTING.md` のリリースの節（`npm への公開` の手順）に、例のコマンドは `project/prj-0001/develop` で書いていること、`specdojo-cli` では `develop` に読み替えること、道具が受け付ける統合ブランチと `--develop-branch` を書き足した。

### 5.2. SKILL.md を直す案

`.agents/skills/prj-0001-release/SKILL.md` は保護された設定のため変えていない。次の案をオーケストレーターが反映する。

- 手順 8・9 の `project/prj-0001/develop` を「統合ブランチ（今のリポジトリでは `project/prj-0001/develop`、`specdojo-cli` では `develop`）」に替える。手順 8 の push は、`specdojo-cli` では `guarded-push` の対象が `develop` に合うかを確かめてから使う。
- 手順 9 に「`publish.mjs` は統合ブランチを自動で判定する。ほかの名前から出すときは `--develop-branch <ブランチ>` を足す」を加える。
- 「前提」に「履歴なしで作った新しいリポジトリの最初の公開（`main` が無い、または `develop` と共通の履歴が無い）は `publish.mjs` を使わず、PJR-207X の対応結果の手順に従う。2 回目のリリースからこの skill の手順に戻る」を加える。

### 5.3. 最初の公開の手順

履歴なしで作る `specdojo-cli` の v0.15.0 を最初に出す手順である。`publish.mjs` は `develop` から `main` への PR を前提にするため、`main` がまだ無い最初の 1 回には使えない（PR に差分が無く、段 2 で止まる）。2 回目のリリースからは `publish.mjs` を `develop` で流せる。

| No  | 段                                                        | 担当                       | 確かめ方                                                                                                     |
| --- | --------------------------------------------------------- | -------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 1   | 公開の前の準備                                            | 利用者                     | npmjs.com の 3 パッケージの trusted publisher が新しいリポジトリと workflow 名を指していること               |
| 2   | `develop` の push                                         | オーケストレーター・利用者 | `git ls-remote origin develop` が手元の `develop` と同じ commit を返すこと                                   |
| 3   | `main` の作成                                             | 利用者                     | `git merge-base --is-ancestor origin/main origin/develop` が成功すること                                     |
| 4   | v0.15.0 のタグの push                                     | 利用者                     | `git merge-base --is-ancestor v0.15.0 origin/main` が成功し、`publish-specdojo.yml`・`deploy.yml` が動くこと |
| 5   | npm の 3 パッケージの公開の承認                           | 利用者                     | `npm view specdojo version` が `0.15.0` を返し、provenance の出どころが新しいリポジトリであること            |
| 6   | 文書サイトの stable と `site/next`（`docs.specdojo.org`） | 利用者                     | `https://docs.specdojo.org/` が v0.15.0 の文書、`/next/` が開発中の版の帯付きで出ること                      |
| 7   | `specdojo-specdojo` の依存を `^0.15.0` にして push        | オーケストレーター・利用者 | `specdojo-specdojo` で `npm ci` 後の `npx specdojo --version` が `0.15.0` を返すこと                         |

各段の補足は次のとおり。

1. 公開の前の準備（利用者）: npmjs.com で `specdojo`・`@specdojo/docs-lint`・`@specdojo/docs-site` の trusted publisher を、新しいリポジトリの `publish-specdojo.yml`・`publish-docs-lint.yml`・`publish-docs-site.yml` に付け替える（S3PZ の作業 11）。各 `package.json` の `repository` を新しいリポジトリにしておく（provenance の検証で照合されるため。S3PZ の作業 20）。GitHub の Pages の公開元を GitHub Actions にし、`github-pages` environment の deployment branch に `v*` のタグと `site/next` を許可する。
2. `develop` の push: オーケストレーターが送る範囲を `--dry-run` で示し、利用者の承認を得て送る。`guarded-push` が新しいリポジトリの `develop` を対象にできない場合は、利用者が push する。
3. `main` の作成（利用者）: `main` は `develop` と同じ commit から作る（例: `git push origin <develop の commit>:refs/heads/main`）。別の初期 commit から作ると `develop` と共通の履歴が無くなり、2 回目のリリースの PR が作れない。`main` の保護（直接 push の禁止）は、この push の後に設定する。
4. タグの push（利用者）: `git fetch origin` の後に `git tag -a v0.15.0 origin/main -m "v0.15.0"` と `git push origin v0.15.0`。`publish-specdojo.yml` はタグの commit が `origin/main` に含まれることを、`deploy.yml` は `main` に含まれる `v*` のタグがあることを要るため、段 3 より先にタグを付けない（sol SOL-05）。`@specdojo/docs-lint`・`@specdojo/docs-site` も、npm にまだ無い版なら `docs-lint-v<版>`・`docs-site-v<版>` を同じ `main` の commit に付けて push する。npm に既にある版は同じ版で出し直せないため、版を上げるか出さない。
5. 公開の承認（利用者）: 各 workflow の成功後、表示された `stage-id` を 2FA を通した経路で `npm stage approve` する（`CONTRIBUTING.md` の「承認して公開する」）。承認前は `npm view` が前の版を返す。
6. 文書サイト（利用者）: 段 4 のタグで `deploy.yml` が stable を出す。独自ドメインは古いリポジトリの Pages から外してから新しいリポジトリに付け、DNS の CNAME を `docs.specdojo.org` に向ける（S3PZ の作業 20）。開発中の版は、`develop` の commit を `site/next` に push すると `deploy.yml` が stable と合わせて出し直す。`site/next` が無い間は stable だけが出る。タグの push から承認までの間は、npm より先に新しい版の文書が出るため空けない。
7. 依存の付け替え: npm の `latest` が `0.15.0` になったことを段 5 で確かめてから、`specdojo-specdojo` の `package.json` の `specdojo` を `^0.15.0` にして `npm install` で lock を更新し、オーケストレーターが送る範囲を示して利用者の承認を得て push する。`package.json` は保護された設定のため、agent の run には渡さない。

### 5.4. 残課題

- 今のリポジトリの `project/prj-0001/develop` での `--dry-run` の実物の確認（作業内容の No.6、利用者）。
- `SKILL.md` を直す案の反映（オーケストレーター）。

### 5.5. CHANGELOG に書く事項

- なし（`tools/release/` は配布物に含まれない、リリースの内部の道具のため）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4kje-draft-audit-results]]: 監査の No.4（AUD-06）。この項目の出どころ。
- [[prj-0001:pjr-s3pz-move-to-split-repos]]: 移行の作業 11・20・23。最初の公開の手順の前提。
- [[specdojo:branch-workflow-guide]]: 統合ブランチの運用。リリースの道具に触れていないため変えていない。
