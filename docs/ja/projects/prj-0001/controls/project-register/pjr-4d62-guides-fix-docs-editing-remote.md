---
specdojo:
  id: prj-0001:pjr-4d62-guides-fix-docs-editing-remote
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: BA
  registered_at: "2026-11-29T05:23:04Z"
  due_on: "2026-12-31"
  completed_at: "2026-11-29T21:15:02Z"
  conclusion: docs-editing-guide と remote-host-development-guide の導入手順を今の版に合わせた
  derived_from:
    - PJR-X250
---

# PJR-4D62 docs-editing-guide と remote-host-development-guide の導入手順と検査の記述を直す

## 1. 概要

docs-editing-guide と remote-host-development-guide の導入手順・lint・見張り・doctor の記述を今の実装に合わせる

## 2. 入力

- indie の承認（2026-11-29）: PJR-X250 の結果から、オーケストレーターがまとめた修正・実装の todo の 1 つとして起票した
- 担当は種類から入れた。期限は未定

## 3. 完了条件

- PJR-X250 の対応結果の T6（E2〜E6）と T7（R1〜R5）を、`docs-editing-guide`・`remote-host-development-guide` で直す。E6・R5 のように版や突き合わせが要る点は、確かめてから直す。
- 直す前に、根拠を今の `--help`・コマンドリファレンス・設定リファレンス・実装で確かめ直す。洗い出しの判定と今の実装が食い違う点は直さず、個票の対応結果に書く。
- 「実践の型」「遂行の技」「実践の進め方」の言い方は変えない（PJR-SV58 で決める）。
- 変えた箇所の文書へのリンクは wikilink（`[[id]]` または `[[id|表示名]]`）で書く（indie の決定、2026-11-29）。
- 対象に挙げた文書のほかは変えない。英語版（`docs/en/`）は変えない（翻訳の古さは `index stale-translations` で追う）。
- `npm run -s lint:md` と `npm run validate:history-links` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。影響がなければ「なし」と書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。

## 4. 作業内容

| No  | 作業                                                                                            | 担当 | 状態 | メモ                                  |
| --- | ----------------------------------------------------------------------------------------------- | ---- | ---- | ------------------------------------- |
| 1   | 根拠の確かめ直し（`--help`・`package.json`・`lefthook.yml`・workflow・各 provider の settings） | BA   | done | E2〜E6・R1〜R5 の判定は今の実装と一致 |
| 2   | `docs-editing-guide` の修正（E2〜E5）                                                           | BA   | done | E6 は確認の結果、直す点なし           |
| 3   | `remote-host-development-guide` の修正（R1〜R4）                                                | BA   | done | R5 は確認の結果、直す点なし           |

## 5. 対応結果

### 5.1. 実施内容

`docs-editing-guide`:

- E2: VSIX の手順が SpecDojo 本体のリポジトリでだけ動くと明記した。本体を持たない利用者向けの手順は Marketplace 公開まで無いと書いた。
- E3: D2 の検査の段落を、`lint:d2`・`check`・`lefthook.yml`・`exec-defaults.yaml`・`deploy.yml` へ反映済みの記述に直した。
- E4: 参照を章名「Markdown 表フォーマットガイド」の章に直し、Prettier の記述を「使っているリポジトリ」に限定した。
- E5: markdownlint（記法）と remark（frontmatter・文書構成の schema）の使い分けを足し、検証コマンドを `specdojo-docs-lint` の `markdownlint`・`remark`・`glossary-references` に揃えた。remark は schema 検査の唯一の手段なので、推奨は維持した。
- E6: `packages/docs-site/package.json` の `@mermaid-js/mermaid-cli ^12.0.0` と `mermaid-config.json` の `layout: elk` を確認した。記述と一致するため変更なし。

`remote-host-development-guide`:

- R1: 既定は人が再開し、`watch.remedies` で選んだ種類は見張りが自動で再開すると追記した。
- R2: `doctor --devcontainer --tmux` の案内を足した。
- R3: 2 節（`remoteEnv`・`shutdownAction`）は削らず、旧版向けと冒頭に明記して残した。
- R4: E2E の節を SpecDojo 本体の開発者向けと明示した。
- R5: `templates/claude/settings.{edit,report,review}.json` は `gh` を拒否し、`settings.orchestrator.json` は読み取りだけ許可する。`.codex/rules/specdojo.rules` は全 `gh` を禁止する。記述と一致するため変更なし。

### 5.2. 判断した点

- remark を今も推奨するか: 推奨を維持した（`lint:fm` が remark で frontmatter と構成を検査しているため）。
- 旧版向けの節（R3）: 旧版で生成した環境の利用者が参照するため、削らずに残した。
- Marketplace の公開状況: 外部の状態は確かめられないため、既存の「公開していない」の記述を維持した。公開時は手順の差し替えが要る。

### 5.3. CHANGELOG に書く事項

なし（文書の記述修正のみで、コマンド・設定・挙動の変更はない）。

### 5.4. 検証

親の検証（`lint:md` など）と `validate:history-links` は親 runner の結果を正とする。

## 6. 関連ドキュメント

- [[specdojo:docs-editing-guide]]
- [[specdojo:remote-host-development-guide]]
- [[specdojo:register-operation-guide]]
- [[specdojo:command-reference]]
