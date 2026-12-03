---
specdojo:
  id: prj-0001:pjr-04rm-prj-0001-skill-release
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
  registered_at: "2026-11-29T05:37:47Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T22:20:53Z"
  conclusion: prj-0001 のリリースの手順を、prj-0001 専用の skill prj-0001-release に移した
  derived_from:
    - PJR-R2J1
---

# PJR-04RM prj-0001 のリリースの手順を skill にする

## 1. 概要

prj-0001 だけで使う prj-0001-release を作り、運用メモのリリースの手順を置き換える

## 2. 入力

- indie の承認（2026-11-29）: PJR-R2J1 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-R2J1 の対応結果の「実装の todo の分け方」の 5 に沿って、`prj-0001-release` の skill を `.agents/skills/` に作る。配布しない（`templates/` に写さない）。prj-0001 のオーケストレーター運用メモの「リリースの手順」は呼び出しの一文に置き換える。
- オーケストレーターの本文・skill・`.claude/`・`.agents/` は保護された設定のため、executor は変えない。executor が流す場合は、変更の全文の案を個票の対応結果と報告の `handoff` に書く。反映は indie の承認のもと、オーケストレーターが feature ブランチで行う（skill `specdojo-exec-in-session` の手順）。
- 本文の正本と 4 つの環境のラッパーは、`npm run orchestrator:sync` で写し、`npm run lint:orchestrator-sync` を通す。
- `npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                | 担当         | 状態 | メモ                                                                                                                                                                                             |
| --- | ----------------------------------------------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | skill の正本 `.agents/skills/prj-0001-release/SKILL.md` の全文の案を書く            | ARC          | done | 対応結果の「skill の正本の案」                                                                                                                                                                   |
| 2   | Claude Code の入口 `.claude/skills/prj-0001-release/SKILL.md` の全文の案を書く      | ARC          | done | 対応結果の「Claude Code の入口の案」                                                                                                                                                             |
| 3   | 運用メモの「リリースの手順」を呼び出しの一文に置き換える案を書く                    | ARC          | done | 対応結果の「運用メモの置き換えの案」                                                                                                                                                             |
| 4   | 案を feature ブランチで反映し、`orchestrator:sync`・`lint:orchestrator-sync` を通す | orchestrator | open | `.agents/`・`.claude/` は保護された設定で executor は書けない。運用メモも skill と同じ commit で変えるため、indie の承認のもと skill `specdojo-exec-in-session` の手順でオーケストレーターが行う |

## 5. 対応結果

[[prj-0001:pjr-r2j1-orchestrator-skills-extraction|PJR-R2J1]] の「実装の todo の分け方」の 5 に沿って、skill `prj-0001-release` の全文の案と、運用メモの置き換えの案を作った。`.agents/`・`.claude/` は保護された設定のため、executor は skill を作らず、運用メモも変えていない（「決めた点と申し送り」を参照）。反映はオーケストレーターが feature ブランチで行う。

土台（PJR-R2J1 の 1）は入っており、`tools/validate-orchestrator-sync.mjs` は `.agents/skills`・`.claude/skills` を走査して `specdojo-` で始まる skill だけを `templates/` へ写す。`prj-0001-release` は接頭辞が違うため写されず、対の検査も受けない。写す一覧を足す作業は要らない。

### 5.1. skill の正本の案

置き場は `.agents/skills/prj-0001-release/SKILL.md`。運用メモの「リリースの手順」と「WSL の導入確認」を移し、prj-0001 の決まり（CHANGELOG・セキュリティ検査・文書サイト）は運用メモを参照する。見出しの形は既存の skill `specdojo-exec-in-session` に合わせた。

```markdown
---
name: prj-0001-release
description: パッケージ specdojo（prj-0001）の新しい版を公開するリリースの手順。リリースの todo を起票・実行するときに使う。CHANGELOG の事項の集め方、版の更新、検査、npm pack と WSL での導入確認、develop への取り込み、利用者による PR・タグ・npm stage の承認、公開後の確かめまでを扱う。prj-0001 だけで使い、配布しない。
---

# prj-0001 のリリース

この skill は、パッケージ `specdojo`（prj-0001）の新しい版を公開するときの手順である。0.4.1 から使ってきた手順を、prj-0001 のオーケストレーター運用メモから移した。CHANGELOG の決まり、依存とコードのセキュリティ検査、文書サイトの 2 つの版は、運用メモ（`npx specdojo where playbook --project prj-0001` で引く）を正とし、ここに再掲しない。

## 前提

- 書き込みを伴う git 操作は `npx specdojo git --project prj-0001 -- <git の引数>` で流す。
- `package.json`・`package-lock.json` は保護された設定のため、版の更新は agent の run に渡さず、オーケストレーターが feature ブランチで行う。
- PR の作成と merge、タグの push、npm の公開の承認は利用者が行う。オーケストレーターが feature ブランチを送るときは、`npx specdojo guarded-push --project prj-0001 --dry-run` で範囲を示し、承認を得てから送る。

## 手順

PJR-EPQ3 以降は、各項目が `CHANGELOG.md` を書かず、個票の対応結果の「CHANGELOG に書く事項」から集める。旧方の行は `## [Unreleased]` に書かれたまま残り、リリースでそのまま版の節へ移す。

1. 範囲の項目がすべて close されていることを確かめ、リリースの todo を `register add` で起票する。
2. 集める範囲を決める。前のリリースの `## [<直近の版>] - <日付>` の日時から、このリリースの todo が `close` される直前までに `close`（register event で `close` / `complete` が記録）された項目をすべて対象とする。登録簿の一覧または register event を日時の順で読み、close の記録から項目を引く。
3. 各対象の個票の対応結果から、見出しの文言「CHANGELOG に書く事項」（連番付きで `### <n>.<m>. CHANGELOG に書く事項` のように書かれている）を探して集め、区分（追加・変更・不具合修正など）と行の文案を、CHANGELOG の `## [<版>] - <日付>` の節へまとめる。『なし』の項目は外す。`## [Unreleased]` に書かれていた行（旧方）もここへ取り込み、取り込んだ分は `## [Unreleased]` から消す。
4. 漏れを確かめる。手順 2 の範囲について、register event の `close` 件数と集めた個票の件数を照合し、未確認の項目が残っていないかを確かめる。『なし』以外の文案がすべて手順 3 の節に取り込まれたことを確かめてから手順 5 へ進む。
5. feature ブランチ（`feature/prj-0001/release-v<版>`）で `npm version <版> --no-git-tag-version --ignore-scripts` と、手順 3 の節を commit する。docs-lint に変更があれば、その版も上げる。
6. そのブランチで `npm ci`（`packages/*` も）をしてから `npm run check:release` を流す。`npm run check` と同じ検査を、静的な検査は並べて、`npm test` は並列 4 で流す（PJR-5RAY）。`npm test` が unit と integration の両方を流すため、`npm run test:integration` は重ねて流さない。`npm audit --omit=dev --audit-level=high` も流し、公開の workflow の関門で止まらないことを先に確かめる（運用メモの「依存とコードのセキュリティ検査」）。文書の公開前の確認が要る場合は `npm run docs:build` を流す。
7. `npm pack` した tarball を空のリポジトリに入れ、`init` と、その版で変えた機能（lefthook、名簿の雛形など）、`register add` と `exec run --register` を確かめる。WSL では「WSL の導入確認」に従う。
8. feature ブランチを develop へ `--no-ff` で取り込み、PR の本文を作って、push と PR 作成のコマンドを利用者に渡す。
9. 利用者が PR を merge commit でマージし、タグを付けて push し、`npm stage` で公開を承認する。stage の ID は公開の workflow のログ（`staged with id`）にある。承認は 2FA を通した経路で行う（npmjs.com、または手元の端末で `npx -y npm@^11.15.0 login` の後に `npx -y npm@^11.15.0 stage approve <stage-id>`）。npm 11.15 より前には `npm stage` が無く、2FA を迂回する token では 401 になる。
10. npm の `latest`、タグで起動した workflow の結果、npm から入れた版での導入を確かめ、リリースの todo を `register close` で close する。

## WSL の導入確認

手順 7 で、WSL2 の Linux 側のホーム配下に空の Git リポジトリを 2 つ作り、その版の `npm pack` の tarball をそれぞれ `npm install --save-dev` で導入する。Node.js 22.17 以上、Git の名前・メールと agent CLI を用意する。Dev Container も試す場合は Docker Desktop の WSL 連携を有効にする。実際の agent の認証情報は記録に残さない。

- [ ] 手元: `npx specdojo doctor`、`npx specdojo init --yes --provider claude --no-tmux`、`npx specdojo register add --project prj-0001 --type todo --title "WSL check"` を実行する。
- [ ] tmux: 別の空リポジトリで `npx specdojo doctor --tmux`、`npx specdojo init --yes --provider claude --tmux`、同じ `register add` を実行する。`tmux new -s specdojo-check` で入り、`Ctrl-b`、`d` で離脱し、`tmux attach -t specdojo-check` で再接続できることを確かめる。
- [ ] 両方で各コマンドが成功し、生成された個票に指定したタイトルがあることを確かめる。WSL の版、package の版、実施日と結果をリリースの個票に記録し、失敗時は直して流し直す。
```

### 5.2. Claude Code の入口の案

Claude Code は `.claude/skills/` だけを読むため、既存の skill と同じ形の入口を `.claude/skills/prj-0001-release/SKILL.md` に置く。frontmatter は正本と同じにする。

```markdown
---
name: prj-0001-release
description: （正本と同じ文）
---

# prj-0001 のリリース

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/prj-0001-release/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

### 5.3. 運用メモの置き換えの案

対象は [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]。

- 「リリースの手順」の本文（前書き・手順 1〜10）と小節「WSL の導入確認」を消し、章の本文を次の一文にする。

  ```markdown
  リリースの todo を起票・実行するときは、skill `prj-0001-release`（`.agents/skills/prj-0001-release/SKILL.md`）に従う。
  ```

- 小節「文書サイトの 2 つの版」は残し、番号を `### 9.1.` に繰り上げる。本文は変えない。
- 「実行の列の組み方」の「`## [Unreleased]` へまとめた後（第 9 節）」を「`## [Unreleased]` へまとめた後（skill `prj-0001-release`）」に直す。章番号での参照をやめ、移した先を指す。
- 本文（`.agents/specdojo-orchestrator.agent.md`）は配布するため、`prj-0001-release` を呼ばない。`lint:orchestrator-sync` は配らない skill を本文から呼ぶと失敗にする。呼び出しは運用メモだけに書く。

反映の後に、`npm run orchestrator:sync` で `templates/` に `prj-0001-release` が写されないこと、`npm run lint:orchestrator-sync` と `npm run -s lint:md` が通ることを確かめる。

### 5.4. 決めた点と申し送り

- 運用メモは executor でも書けるが、この run では変えなかった。skill が無いまま呼び出しの一文だけが develop に入ると手順を引けなくなるため、skill と同じ feature ブランチで一緒に反映する。
- Claude Code の入口も作る案にした。完了条件は `.agents/skills/` だけを挙げるが、Claude Code は `.claude/skills/` しか読まず、主な環境で native に呼べなくなるため。
- 「文書サイトの 2 つの版」は運用メモに残す。`site/next` への push はリリース以外でも行うため。
- 手順は運用メモの内容を移し、意味は変えていない。足したのは、git 操作を `npx specdojo git` で流すこと、feature ブランチの push に `guarded-push --dry-run` を使うこと、起票・close のコマンド名の 3 点で、どれも本文と `CLAUDE.md` の決まりに合わせたもの。
- 反映（作業内容の 4）は、オーケストレーターが indie の承認のもと skill `specdojo-exec-in-session` の手順で行う。

### 5.5. CHANGELOG に書く事項

- 区分: 変更
- 行の文案: prj-0001 のリリースの手順を、運用メモから prj-0001 専用の skill `prj-0001-release` に移した。配布しないため、利用者への影響はない。
- 利用者に影響しないため、リリースで集めるときに外してもよい。

## 6. 関連ドキュメント

- [[prj-0001:pjr-r2j1-orchestrator-skills-extraction|PJR-R2J1]]: 切り出しの基準と実装の todo の分け方（5 がこの項目）
- [[prj-0001:pm-orchestrator-playbook|prj-0001 のオーケストレーター運用メモ]]: 置き換える「リリースの手順」の元
- [[specdojo:orchestrator-operation-guide|オーケストレーター運用ガイド]]: 本文の正本とラッパー、skill の写しの同期の決まり
