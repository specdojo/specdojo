---
specdojo:
  id: prj-0002:pjr-7qr8-prj-0002-config-primary
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: OPS
  registered_at: "2026-12-05T04:35:37Z"
  due_on: "2026-12-17"
  block_reason: QX7H・BPYT は取り込んで動きを確かめた。反映は prj-0001 の PJR-B0R8（derived_from が external_projects の項目を確かめる）が prj-0002 の develop に入るまで待つ（indie の判断、2026-12-05）
---

# PJR-7QR8 prj-0002 の develop の設定を、prj-0002 を主にし prj-0001 を外部の project とする形に直す

## 1. 概要

prj-0002 の develop の .specdojo/specdojo.config.json が current_project を prj-0001 のままにし、prj-0001 を同じリポジトリの project として定義している。prj-0002 を主にし、prj-0001 を external_projects として宣言する形に直す

## 2. 入力

- 利用者の判断（2026-12-05）: 別の Windows の端末で、本体の作業ツリー（specdojo）に project/prj-0002/develop を checkout して prj-0002（specdojo-lp）の開発を続け、prj-0001 は必要なときに worktree（../specdojo-prj-0001）で置く。そのために prj-0002 の develop の設定を直す。担当は OPS、期限は 12/17
- オーケストレーターの調べ（2026-12-05）: prj-0002 の develop の設定は projects に prj-0001 と prj-0002 の両方を定義し、`current_project` が prj-0001、`external_projects` は無い。prj-0001 の develop の設定は projects に prj-0001 だけを定義し、`external_projects.prj-0002`（path ../specdojo-prj-0002）を宣言している。prj-0002 の作業ツリーで --project を付け忘れると prj-0001 を対象に動き、prj-0002 の作業ツリーにある古い prj-0001 の記録を相手にするおそれがある
- オーケストレーターの確認（2026-12-05）: prj-0002 の develop の設定に、手元の設定で `external_projects.prj-0001` を足すと「`external_projects.prj-0001` collides with local project id prj-0001」で止まった
- prj-0001 の側では、手元の設定を worktree ごとに持てるようにする todo（prj-0001:PJR-QX7H）を起票した
- このマシンの前提（indie、2026-12-05）: 本体の作業ツリー（`../specdojo`）が prj-0001、linked worktree の `specdojo-prj-0002` が prj-0002 を扱う。CLI は linked worktree でも `external_projects` の `path` を主の作業ツリーから解決するため、案の `../specdojo-prj-0001` はこのマシンでは存在しない置き場になる。このマシンでは手元の設定で `external_projects.prj-0001.path` を `.`（主の作業ツリー）に差し替える
- 今の CLI は linked worktree でも主の作業ツリーの手元の設定を読み、prj-0001 の作業ツリーと共有になる。そこに `external_projects.prj-0001` を足すと prj-0001 の側で local project id と衝突するため、worktree ごとの手元の設定（prj-0001:PJR-QX7H）が prj-0002 の develop に入るまで差し替えられない
- `lefthook.yml` などが `--project prj-0001` を決め打ちしており、`projects.prj-0001` を外すと pre-push の hook が止まるおそれがある。本体のファイルのため prj-0001:PJR-BPYT で直す（2026-12-05 起票）
- 設定の反映は、PJR-QX7H と PJR-BPYT が prj-0002 の develop に入ってから行う（indie の判断、2026-12-05）
- 2026-12-05 に prj-0001 の develop（1ba752cc68、QX7H・BPYT を含む）を取り込み、feature ブランチで案を試しに当てた。worktree の手元の設定で `external_projects.prj-0001.path` を `.` にでき、hook は `--all-projects` を使い、`--project` を付けないときは prj-0002 を相手に動いた
- ところが `register build --project prj-0002` が、`derived_from` で prj-0001 の項目を指す 5 件（7MB3・9GB9・JJ3G・NS33・VJK8）で「Cannot verify derived_from item: unknown project prj-0001」になり止まった。CLI の `derived_from` の確認が `external_projects` を見ないため。prj-0001 に PJR-B0R8 を起票した。試しに当てた設定は元に戻した
- 設定の反映は、prj-0001 の PJR-B0R8 が prj-0002 の develop に入ってから行う（indie の判断、2026-12-05）

## 3. 完了条件

- prj-0002 の develop の `.specdojo/specdojo.config.json` の `current_project` を `prj-0002` にする。
- `projects` から prj-0001 の定義を外し、`external_projects.prj-0001`（`project_id: prj-0001`、`path` は既定の置き場 `../specdojo-prj-0001`）を宣言する。
- 外す前に、prj-0002 の側で prj-0001 の定義に頼っているもの（文書サイトのビルド・型の参照・`index`・routine・job・CI・`package.json` の scripts・オーケストレーターの起動の scripts など）を洗い出し、表にして個票の対応結果に書く。頼っているものがあれば、外部の project としての参照に直すか、直し方の案を書く。
- 直した後に、prj-0002 の作業ツリーで `config show`、`register build --project prj-0002`、`register add --dry-run`（prj-0002）が通り、`--project` を付けないときに prj-0002 を対象に動くことを確かめる。
- `.specdojo/` は保護された設定のため、executor が直すのではなく、変更の全文の案を個票の対応結果に書き、pipeline では報告の `handoff` にも書く。反映は利用者の承認のもとオーケストレーターが feature ブランチで行う。
- 作業を終える前に `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業                                                                          | 担当                  | 状態 | メモ                                                                                                              |
| --- | ----------------------------------------------------------------------------- | --------------------- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | prj-0001 の定義に頼るものを洗い出し、表にする                                 | OPS                   | done | 対応結果の 5.1. に記載                                                                                            |
| 2   | `.specdojo/specdojo.config.json` の変更の全文の案を書く                       | OPS                   | done | 対応結果の 5.2. に記載                                                                                            |
| 3   | 直した後の確認の手順を書く                                                    | OPS                   | done | 対応結果の 5.3. に記載                                                                                            |
| 4   | 設定の反映と反映後の確認（承認のもとオーケストレーターが feature ブランチで） | specdojo-orchestrator | done | prj-0001 の QX7H・BPYT・B0R8 を取り込んだ後に反映した（`a03552e74a`、merge `be52ae9e84`）。対応結果の 5.6. に記載 |

## 5. 対応結果

### 5.1. prj-0001 の定義に頼っているものの洗い出し

prj-0002 の作業ツリーで prj-0001 の定義（`projects.prj-0001`）に頼る箇所を `grep` で調べた結果。`docs/` 配下の文書内の言及と `tests/` は対象外とした。

| 箇所                                                                              | 頼り方                                                                       | 外した後の影響                            | 直し方の案                                                                                                    |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- | ----------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `lefthook.yml`（`git`・`register branch-guard`・push 検査）                       | `--project prj-0001` を固定で渡す                                            | あり（prj-0001 を解決できず失敗）         | `prj-0002` に直す。prj-0001 の記録も守る場合は prj-0001 側の作業ツリーの hook に任せる                        |
| `.github/workflows/deploy.yml`                                                    | prj-0001 の統合ブランチを手元に作る（`derived_from` の確認用）               | 設定には頼らない                          | 変更なし。外部の project の参照に直した後で不要になるかは別に確かめる                                         |
| `.github/workflows/onboarding.yml`                                                | `register add --project prj-0001` と `exec validate --project prj-0001`      | あり                                      | CI は onboarding 用の新規リポジトリでの検証であり、本体の設定に頼らないか確認し、頼るなら `prj-0002` に直す   |
| `.devcontainer/specdojo-routine.cron`                                             | `routine run --project prj-0001 --due`                                       | あり（prj-0002 に routine は無い）        | prj-0001 の routine は prj-0001 の作業ツリーで動かす。prj-0002 の側では cron を外すか対象を変える             |
| `.specdojo/index-config.yaml`                                                     | `docs/ja/projects/prj-0001/030-project-management/pm-review-viewpoints.yaml` | あり（ファイルが無ければ index が止まる） | prj-0001 の作業ツリーに依存するため、prj-0002 の viewpoints へ置き換えるか、外部の project の参照に直す       |
| `tools/grade/run-per-document.sh`                                                 | `--project` の既定が prj-0001                                                | あり                                      | 既定を `prj-0002` にするか、`--project` を必須にする                                                          |
| `AGENTS.md`・`CLAUDE.md`                                                          | prj-0001 のオーケストレーターが運用メモを読む記述                            | なし（記述のみ）                          | prj-0001 の記述として残す。prj-0002 用の記述の要否は別途判断する                                              |
| `package.json` の scripts                                                         | `prj-0001` を指す記述は無い                                                  | なし                                      | 変更なし                                                                                                      |
| 文書サイトのビルド・型の参照                                                      | `prj-0001` の指定を持つ scripts・設定は見つからなかった                      | なし                                      | 変更なし                                                                                                      |
| `.specdojo/exec-defaults.yaml`・`.specdojo/index-config.yaml` 以外の `.specdojo/` | `prj-0001` の指定は無い                                                      | なし                                      | 変更なし                                                                                                      |
| `.claude/`・`.agents/`・`.codex/`・`.opencode/` の agent・skill・rules            | prj-0001 のオーケストレーター・release skill が prj-0001 を前提にしている    | prj-0002 では使わない                     | 変更なし（prj-0001 専用）                                                                                     |
| `docs/ja/projects/prj-0001/`（作業ツリー内の古い記録）                            | `projects.prj-0001` の `base_path` が指す                                    | 外すと参照されなくなる                    | develop から prj-0001 の記録を取り除く扱いは別項目で判断する。外部の project は `../specdojo-prj-0001` を指す |

_ASSUMPTION_: 上の表は文字列検索による洗い出しで、`src/` が `current_project` の既定を暗黙に使う箇所までは追っていない。反映後の確認（5.3.）で `--project` 省略時の動作を確かめる。

### 5.2. `.specdojo/specdojo.config.json` の変更の案

`current_project` を `prj-0002` に変え、`external_projects` を足し、`projects.prj-0001` を外す。全文の案は次のとおり。

```json
{
  "version": 1,
  "current_project": "prj-0002",
  "external_projects": {
    "prj-0001": {
      "path": "../specdojo-prj-0001",
      "project_id": "prj-0001"
    }
  },
  "projects": {
    "prj-0002": {
      "base_path": "docs/ja/projects/prj-0002",
      "members_path": "030-project-management/pm-members.yaml",
      "project_register_path": "controls/project-register",
      "project_context": ["prj-overview"],
      "repos": [
        {
          "name": "specdojo-lp",
          "path": "../specdojo-lp",
          "integration_branch": "develop"
        },
        {
          "name": "specdojo-assets",
          "path": "../specdojo-assets",
          "integration_branch": "develop"
        }
      ],
      "run": {
        "register_date_timezone": "Asia/Tokyo",
        "exec_defaults": ".specdojo/exec-defaults.yaml",
        "parent_validations": [
          { "id": "format-check", "repo": "specdojo-lp" },
          { "id": "lint-md", "repo": "specdojo-lp" },
          { "id": "lint-ts", "repo": "specdojo-lp" },
          { "id": "typecheck", "repo": "specdojo-lp" },
          { "id": "build", "repo": "specdojo-lp" }
        ]
      }
    }
  }
}
```

注意点は次のとおり。

- `external_projects.prj-0001` は `projects.prj-0001` と同じ名前だと「collides with local project id」で止まるため、`projects` から prj-0001 を外すことが前提になる。
- prj-0001 側の develop の設定は `external_projects.prj-0002`（`../specdojo-prj-0002`）を宣言している。本設定の `path` は完了条件の既定の置き場 `../specdojo-prj-0001` とした。
- 外した後の設定では、5.1. の表で「あり」とした `lefthook.yml`・`index-config.yaml`・cron などが prj-0001 を解決できなくなる。反映と同じ feature ブランチで、表の「直し方の案」に従って直す。
- prj-0001 の `catalog_path`・`schedule_path`・`routines_path` などは prj-0002 の側では不要になる。

### 5.3. 反映後の確認手順

設定の反映後、prj-0002 の作業ツリーで次を実行し、いずれも通ること、`--project` を付けないときに prj-0002 が対象になることを確かめる。

```sh
npx specdojo config show
npx specdojo register build --project prj-0002
npx specdojo register add --project prj-0002 --dry-run --type todo --title "確認"
npx specdojo register build
```

`../specdojo-prj-0001` が無い環境では、外部の project の警告（WARN）が出るが、prj-0002 の操作は通る想定。

### 5.4. 残課題

- 設定の反映は executor では行えない（`.specdojo/` は保護）。利用者の承認のもとオーケストレーターが feature ブランチで反映し、続けて 5.1. の「あり」の箇所を直す。
- 5.3. の確認は反映後に行う。

### 5.5. CHANGELOG に書く事項

なし

### 5.6. 反映と確認（specdojo-orchestrator、2026-12-05）

- 反映の前に、prj-0001 の develop を 2 回取り込んだ（`9bcfde7a28` で QX7H・BPYT、`1305228ef8` で B0R8）。1 回目の後に試しに当てたところ、`derived_from` の確認が `external_projects` を見ず `register build` が止まったため、prj-0001 に PJR-B0R8 を起票して待った。
- indie の承認のもと、`feature/prj-0002/prj-0002-primary-config` で 5.2. の案のとおり直し（`a03552e74a`）、develop へ `--no-ff` で取り込んだ（`be52ae9e84`）。`projects.prj-0002` は変えていない。
- 本体の作業ツリー（`../specdojo`）が prj-0001 の端末のため、prj-0002 の worktree の手元の設定（git の管理外）で `external_projects.prj-0001.path` を `.` にした。運用メモの「prj-0001 との分担」に書いた。
- 5.1. の表で「あり」とした `lefthook.yml`・`index-config.yaml`・cron・`tools/grade` は、prj-0001 の PJR-BPYT で決め打ちがなくなっており、prj-0002 の側では変えていない。
- 確認: `config show`（エラー・警告なし）、`register build`（`--project` の有無とも）、`register add --dry-run`（`--project` なしで prj-0002 に起票）、`exec validate --records-only`（`--project` の有無とも）、`where playbook`、`exec run --register --dry-run` が通った。prj-0001 の作業ツリーの `config show` に影響はなかった。

## 6. 関連ドキュメント

- [[prj-0002:pjr-index]]
