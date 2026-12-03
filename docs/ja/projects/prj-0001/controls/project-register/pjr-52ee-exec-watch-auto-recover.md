---
specdojo:
  id: prj-0001:pjr-52ee-exec-watch-auto-recover
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: sol-executor
  registered_at: "2026-11-13T14:08:16Z"
  completed_at: "2026-11-29T22:30:31Z"
  conclusion: 実行を見張り、失敗の種類に応じて再開か停止かを決める仕組みは、子の 4 件（40EE・3M4M・YNQG・T4E0）で入った
  commit_type: feat
  commit_scope: exec
---

# PJR-52EE 実行を見張り、失敗の種類に応じて再開するか止めるかを決める仕組みを用意する

## 1. 概要

負荷の時間切れや上限は自動で再開し、判断が要る失敗だけを止めて知らせる（orchestrator の夜間の見張りの置き換え）

## 2. 入力

- 2026-11-12〜13 の型の整備と夜間の実行で、orchestrator が手作業やシェルスクリプトで補った

## 3. 完了条件

- 実行中・延期・中断のタスクと register 項目を定期的に見て、止まったものを見つける。見る間隔は routine の設定で決める。
- 止まった理由を種類で分け、種類ごとの対応を設定（exec-defaults など）で決められる。少なくとも次を扱う。
  - 使用量の上限: 解除の時刻まで待つか、代わりの agent で流し直す。指名した agent が長い上限（例: 数日）のときは、claim を取り消して別の agent で流し直せる。
  - 親の検証の失敗のうち、負荷による時間切れと分かるもの: 同じ検査を流し直してから再開する。
  - 統合先の新しい commit が要る失敗: worktree を統合先に同期してから再開する（PJR-50CF と合わせる）。ぶつかったら止めて知らせる。
  - 判断が要るもの（型の決まりを変えないと直らない指摘、保護された設定の変更、commit の対象外の変更（PJR-1Y1M）など）: 止めたまま、理由と次にすべきことを残す。
- 自動で手を打った回数に上限を設け、同じタスクで繰り返し失敗したら止める。
- 手を打ったことと止めたものを、朝の報告（夜間の routine の朝報告と同じ置き場所）と登録簿にまとめて残す。人やオーケストレーターが、朝に読むだけで続きを判断できる。
- **agent の種類に頼らない**：Claude Code の「後ろの処理が終わったら会話を再開する」機能に頼らず、cron と routine だけで動く。オーケストレーターが Claude Code・Codex・Antigravity のどれでも、同じ設定で同じに動く。
- **立ち上げたままのオーケストレーターと共存する**：オーケストレーター（Claude Code・Codex・Antigravity のどれでも）を立ち上げたまま運用していても、見張りとぶつからない。
  - オーケストレーターや人が手で始めた run・再開・直しの途中にある worktree には触らない。見分けは、実行中のプロセスと lock、claim の actor、手で付ける「見張りの対象外」の印で行う。
  - オーケストレーターや人が、見張りをいつでも止めたり再開したりできる（全体、またはタスク単位）。
  - 別の run が lock を持っている間は何もせず、次の回に回す（PJR-KVWH と合わせる）。
  - claim の取り消し・再開・延期などの手を打ったら、見張りを actor にした event として必ず残し、オーケストレーターが登録簿と状態を読むだけで分かるようにする。
  - worktree や branch を消す操作は既定ではしない。する場合も、作業の変更が残っていないことを確かめてからにする。
  - オーケストレーターが手で run を流しているときに見張りが動いても、ぶつからないことを統合テストで確かめる。
- **オーケストレーターを立ち上げたままにしなくても動く**：判断が要るものは止めて理由と次にすべきことを朝の報告と登録簿に残し、オーケストレーターは朝や区切りに新しく立ち上げて読めば続きを判断できる。夜に判断させたい場合は、判断が要るものを見つけたときだけ短い指示でオーケストレーターを一度起動する形（`orchestrator night` と同じ考え方）を選べる。
- 2026-11-13〜14 の夜の実例（上限・型のメニューの足し忘れ・commit の対象外・branch の食い違い・負荷の時間切れ）を、回帰テストの場面として再現している。
- 関連する設計・ガイド・CLI リファレンスを直している。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果に書いている。pipeline では報告の `handoff` にも書く。
- CHANGELOG.md は変えず、利用者に影響する変更を個票の対応結果の「CHANGELOG に書く事項」の節に書いている（PJR-EPQ3）。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run lint:md` と親の検証が通っている。

## 4. 作業内容

| No  | 作業                                                                     | 担当         | 状態 | メモ                                                                                       |
| --- | ------------------------------------------------------------------------ | ------------ | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 子の todo 4 件（PJR-40EE・PJR-3M4M・PJR-YNQG・PJR-T4E0）の完了を確かめる | sol-executor | done | 4 件とも `item_status: done`                                                               |
| 2   | 完了条件ごとに、移した先の子で満たされたことを照らし合わせる             | sol-executor | done | 対応結果の「子の完了の確認」に記載                                                         |
| 3   | 子の CHANGELOG に書く事項が CHANGELOG.md に入っていることを確かめる      | sol-executor | done | PJR-40EE・PJR-3M4M・PJR-YNQG・PJR-T4E0 の記載があることを確認。CHANGELOG.md は変えていない |

## 5. 対応結果

2026-11-23 に、利用者の決定で 4 件の子の todo に分けた（決まった手当ては規則で行い、判断が要るものは agent に診断の案だけを書かせる。立ち上げたままのオーケストレーターのために待つコマンドを足す。MCP を使う案は採らない）。この項目は親として残し、4 件が終わったら close する。

| 今の完了条件                                                                                                                      | 移した先                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 止まったものを定期的に見つける（間隔は routine の設定）                                                                           | PJR-40EE                                                                                                   |
| 止まった理由を種類で分ける                                                                                                        | PJR-40EE                                                                                                   |
| 種類ごとの対応（上限・負荷の時間切れ・統合先の同期）を設定で決める                                                                | PJR-3M4M                                                                                                   |
| 判断が要るものは止めたまま、理由と次にすべきことを残す                                                                            | PJR-40EE（残す）・PJR-YNQG（診断の案）                                                                     |
| 自動で手を打つ回数の上限                                                                                                          | PJR-3M4M                                                                                                   |
| 朝の報告と登録簿にまとめる                                                                                                        | PJR-40EE                                                                                                   |
| agent の種類に頼らず cron と routine だけで動く                                                                                   | PJR-40EE・PJR-3M4M・PJR-YNQG の共通の条件。PJR-T4E0 の `exec watch` は任意の追加で、この条件の例外ではない |
| 立ち上げたままのオーケストレーターとの共存（手で始めた run に触らない、停止と再開、lock、event、worktree を消さない、統合テスト） | PJR-T4E0（event と worktree は PJR-3M4M にも）                                                             |
| オーケストレーターを立ち上げたままにしなくても動く                                                                                | PJR-40EE・PJR-YNQG                                                                                         |
| 2026-11-13〜14 の夜の実例の回帰テスト                                                                                             | PJR-40EE（分類）・PJR-3M4M（上限と時間切れ）・PJR-T4E0（そのほか）                                         |
| 設計・ガイド・CLI リファレンス、迷った点、CHANGELOG、検証                                                                         | 4 件それぞれ                                                                                               |

順序は PJR-40EE → PJR-3M4M → PJR-YNQG、PJR-T4E0 は PJR-40EE の後に流す。

### 5.1. 子の完了の確認

2026-11-29 に、4 件の子がすべて done であることを確かめた。この項目では成果物・実装を変えていない。

- 見つける・分ける・朝報告と記録: PJR-40EE の `orchestrator watch-scan` と routine `rtn-exec-watch-scan`。朝報告 `execution/reports/watch-scan/` は 2026-11-28 まで毎日書かれており、routine が本番で動いている。
- 種類ごとの手当てと回数の上限: PJR-3M4M の exec-defaults `watch.remedies`（`max_attempts`・`attempt_window`）。
- 判断が要るものの診断の案: PJR-YNQG（既定は無効）。
- 共存（対象外の見分け、停止と再開、lock の間の扱い、event、worktree を消さない、統合テスト）と `exec watch`: PJR-T4E0。
- 夜の実例の回帰テスト: `tests/` 配下の `watch-scan-classify.test.ts`・`watch-remedy.test.ts`・`watch-coexist.integration.test.ts` ほか。
- 設計・ガイド・CLI リファレンス: 下の関連ドキュメント。CHANGELOG.md には 4 件の子の事項が入っている。

### 5.2. 迷った点と決めたこと

- 子の作業内容に残る `open` の行（統合後の `exec smoke` と routine 1 回の実行）: 子は done で close 済みであり、朝報告が毎日出ていることから本番の routine で確かめられたと判断した。親の close を止める理由にしない。
- 保護された設定の案（PJR-3M4M の `watch.remedies` の prj-0001 への適用、PJR-T4E0 の `--if-busy skip`、PJR-40EE の cron 間隔）は、子の申し送りのとおり人の判断に残す。この項目では扱わない。

### 5.3. CHANGELOG に書く事項

- なし（利用者に影響する変更は子の 4 件で記載済み）。

## 6. 関連ドキュメント

- [[specdojo:register-operation-guide|登録簿運用ガイド]]（「止まった実行を見張る」「止まった実行に手当てを打つ」「立ち上げたままのオーケストレーターと共存する」）
- [[specdojo:exec-config-guide|exec設定ガイド]]（「見張りの手当て」）
- [[specdojo:routine-operation-guide|routine運用ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[sysd-job-execution|Job実行設計]]（「止まった実行の見張り」）
- 子の項目: PJR-40EE・PJR-3M4M・PJR-YNQG・PJR-T4E0
