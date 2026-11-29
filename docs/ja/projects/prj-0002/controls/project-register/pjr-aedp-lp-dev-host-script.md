---
specdojo:
  id: prj-0002:pjr-aedp-lp-dev-host-script
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: low
  difficulty: easy
  owner: DEV
  registered_at: "2026-11-29T03:00:30Z"
  block_reason: "executor reported incomplete: README と個票は更新したが、specdojo-lp の package.json への編集が権限設定で拒否され、dev:host スクリプトを足せなかった。"
---

# PJR-AEDP specdojo-lp に、devcontainer の外から開ける開発サーバーの起動コマンドを足す

## 1. 概要

devcontainer の中で起動した LP の開発サーバーを母艦のブラウザで開くたびに `--host` を付けなくて済むよう、外から開ける起動コマンドを足す。

## 2. 入力

- devcontainer の中では `npm run dev -- --host` としないと、母艦から LP を表示できない（indie、2026-11-29）。
- PO の決定により、`npm run dev` は変えず、`npm run dev:host` を足す案 A とする。`dev` を `--host` にすると、devcontainer の外で起動したときも同じネットワークの他の機器から見えるため。
- specdojo-lp のリポジトリには devcontainer の設定がない。

## 3. 完了条件

- specdojo-lp の `package.json` の scripts に `"dev:host": "astro dev --host"` を足す。`dev` とほかの scripts、依存関係は変えない。
- specdojo-lp の README の開発用サーバーの節に、devcontainer の中で起動して母艦から開くときは `npm run dev:host` を使うことと、そのときは同じネットワークの他の機器からも見えることを書く。既定の `npm run dev` の説明は残す。
- CHANGELOG は来訪者に見える変更の記録のため、足さない。画面と設定はほかに変えない。`main` への統合、`git push`、PR の作成は行わない。
- LP で `npm run format:check` と `npm run lint:md` が成功する。runner に設定された親の検証を通す。
- 変更内容と検証結果を本個票の対応結果に残す。pipeline で申し送りがあれば `handoff` にも書く。

## 4. 作業内容

| No  | 作業                                                    | 担当                  | 状態 | メモ                                                                                                        |
| --- | ------------------------------------------------------- | --------------------- | ---- | ----------------------------------------------------------------------------------------------------------- |
| 1   | `package.json` に `dev:host` を足す                     | specdojo-orchestrator | done | executor は `package.json` の編集を権限設定で拒まれたため、indie の承認（案 A）のもと orchestrator が足した |
| 2   | README の開発用サーバーの節に `npm run dev:host` を書く | specdojo-orchestrator | done | executor が worktree で書いた文をそのまま使った                                                             |
| 3   | LP の `format:check` と `lint:md` を通す                | specdojo-orchestrator | done | どちらも成功した                                                                                            |

## 5. 対応結果

- 対応経路: `exec run --register` の executor は、specdojo-lp の `package.json` への編集を権限設定（`Edit(./package.json)` を拒む規則）で拒まれて止まった。indie の承認（案 A、2026-11-29）のもと、specdojo-orchestrator が specdojo-lp の `feature/prj-0002/lp-dev-host` で直し、`develop` へ `--no-ff` で取り込んだ（`c6b50d1`、merge `5fb550e`）。
- 実施内容: `package.json` の scripts に `"dev:host": "astro dev --host"` を足した。`dev` は変えていない。README の開発用サーバーの節に、devcontainer の中で起動して母艦から開くときは `npm run dev:host` を使うことと、そのときは同じネットワークの他の機器からも見えることを書いた。CHANGELOG は変えていない。
- 検証: LP で `npm run format:check` と `npm run lint:md` が成功した。`npm run dev:host` で、開発サーバーが Network のアドレス（`http://172.17.0.3:4321/`）を示すことを確かめた。
- 残課題: executor の run の worktree（`prj-0002-PJR-AEDP`）は統合せずに残っている。片付けは利用者の承認のもとで行う。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
