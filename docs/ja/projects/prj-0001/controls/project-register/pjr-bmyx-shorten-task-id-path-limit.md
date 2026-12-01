---
specdojo:
  id: prj-0001:pjr-bmyx-shorten-task-id-path-limit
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
  registered_at: "2026-12-01T03:21:47Z"
  due_on: "2026-12-10"
  completed_at: "2026-12-01T14:08:30Z"
  conclusion: 長い schedule のタスク ID を `T-<TRACK>-<4 桁の乱数>` にし、割り当てを track の YAML に残して作り直しでも引き継ぐ。記録とイベントのパスの長さの目安（160 文字）を exec validate に入れ、2026-12-01 より前の記録は対象から外した。Windows での注意を導入のガイドに書いた。
  derived_from:
    - PJR-ZXC8
  depends_on:
    - PJR-ZXC8
---

# PJR-BMYX 長い schedule のタスク ID を短くし、パスの長さの目安を検査に入れる

## 1. 概要

Windows のパスの上限に、clone した作業ツリーと exec の worktree の両方で収まるように、長い schedule のタスク ID を短くし、パスの長さの目安を検査に入れる。導入のガイドに Windows の長いパスの設定を書く。

## 2. 入力

- PJR-ZXC8 の移し替えの後も、exec の worktree（`<app>-workspace`/worktrees/ の下）では最長のパスが 268 文字前後になり、Windows の上限を超える（2026-12-01 の計算）。
- 利用者の配置は `C:\Users\<name>\workspaces\<app>-workspace\<app>` である（利用者の申告）。
- LongPathsEnabled は管理者の権限が要るため、管理者の権限が無い環境でも効く対策とする。UTC と rand を短くする案は、効果が小さく run ID の互換の手間が要るため採らない（2026-12-01 の会話）。

## 3. 完了条件

- schedule のタスク ID を短くする方法を決めて実装する。今の最長のタスク ID（`T-KATA-WAVE-6-PROJECT-prj-success-criteria-and-acceptance-criteria-sample-090`、89 文字）が、実行記録の置き場、exec のイベントのファイル名、exec の worktree の名前のどれにも入り、パスを長くしている。付け方（strategy の `task_suffix` や track の名前など）と、既にあるタスク ID の扱い（そのまま読めるようにするか）を executor が決め、理由を個票の対応結果に書く。
- パスの長さの目安を決め直す。clone した作業ツリー（例 `C:\Users\<name>\workspaces\<app>-workspace\<app>\`）に加え、exec の worktree（`<app>-workspace\worktrees\<project>-<項目 ID またはタスク ID>\`、リポジトリの根より長い）でも、Windows の上限（終端を除き 259 文字）に収まる長さを目安にする。目安の数字と、その根拠の計算を個票の対応結果に書く。
- 目安を `exec validate --records-only`（または同じ用途の検査）に入れ、超えたパスを誤りとして示す。対象は実行記録と exec のイベントとする。
- prj-0001 の今の記録が、新しい目安で何件超えるかを `--dry-run` などで示す。超えるものが残る場合の扱い（移し替えるか、目安の対象から外すか）を書く。
- 導入のガイドに、Windows で使うときの注意として、clone 先を浅くすること、利用者の権限でできる `git config --global core.longpaths true`、管理者の権限が要る OS の LongPathsEnabled の設定とその限界（git 以外の道具が長いパスを開けないことがある）を書く。
- 単体テストで、新しいタスク ID の付け方と、目安を超えるパスの検出を確かめる。
- 保護された設定（`.specdojo/`・`.agents/`・`.claude/`・`.codex/`・`.opencode/`・`package.json`・`lefthook.yml` など）は変えない。変更が要る場合は、案を個票の対応結果と報告の `handoff` に書く。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` を通し、親の検証を通す。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 迷った点は executor が決め、決めた内容と理由を個票の対応結果と報告の `handoff` に書く。
- 2 回目の実行（2026-12-01）: 1 回目は長いタスク ID をハッシュの形（`T-H<8 桁>-<16 桁>`）にしたが、人が読めないため、利用者と次のように決め直した。1 回目のパスの長さの目安と検査、古い記録の扱い、Windows の案内は崩さない。
  - 長いタスク ID は `T-<TRACK>-<4 桁の乱数>` にする。乱数の文字の組は登録簿の項目 ID（`PJR_ID_ALPHABET`）と同じにし、track の中で一意にする。振るときに既にある ID と重なれば引き直す。ハッシュの形は使わない。
  - 割り当ては track の YAML の `id` に残す。`schedule build`（`--force` を含む）で作り直しても、同じ成果物と段（phase・cycle・iteration を含む）の組には同じ ID を引き継ぐ。消えた組の ID は使い回さない。
  - track の中で ID が重なっていれば、`schedule build` と `exec validate` で誤りにする。
  - track の名前が長く、`T-<TRACK>-<4 桁>` でもタスク ID の上限を超える場合の扱い（strategy に短い名前を書けるようにする、または検査で止める）を executor が決め、理由を個票の対応結果に書く。
  - `exec status` と schedule の一覧（生成する Markdown を含む）で、タスク ID の横に成果物の `local_id` と段を出す。
  - 1 回目にハッシュの形で作った track やタスクが prj-0001 に残っていないかを確かめ、残っていれば扱いを個票の対応結果に書く。
  - 古い記録の名前は変えない。古い記録を含む worktree を Windows で作るには `git config --global core.longpaths true` が要ることを、導入のガイドに書く。
  - 単体テストで、ID の形・一意・作り直しでの引き継ぎ・重なりの検出・表示を確かめる。
- 3 回目の実行（2026-12-01）: 2 回目の後に `schedule build --project prj-0001 --track kata-wave-6-project --dry-run` を流すと、YAML に `id` を書いていない既存の 46 件のタスクすべてに新しい乱数の ID が振られた。exec のイベントと実行記録は名前から導いた古い ID で残っているため、作り直すと終わったタスクの状態とのつながりが切れる。次を直す。
  - 既にある track のタスクで YAML に `id` が無いものは、名前から導いた古い ID を引き継ぐべき ID として扱う。作り直し（`--force` を含む）でも、同じ成果物と段の組には古い ID を使い、新しい乱数の ID は新しく足した組にだけ振る。
  - 作り直した track の YAML には、引き継いだ古い ID も `id` として書き出し、以後の作り直しで変わらないようにする。
  - prj-0001 の既存の track で `--dry-run` を流し、既にあるタスクの ID が変わらないことを確かめて、その結果を個票の対応結果に書く。
  - 単体テストで、`id` の無い既存の track の作り直しで古い ID が残ること、組を足したときだけ新しい ID が振られることを確かめる。
  - 2 回目までの変更は崩さない。

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                                                                                                        |
| --- | ---------------------------------------------- | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 長い新規タスク ID の短縮と旧 ID の読み取り互換 | DEV  | done | 3回目は明示 ID のない既存タスクも旧 ID を維持し、再生成 YAML に明記するよう修正。短縮は新しい組だけに適用する                               |
| 2   | パス長の目安と読み取り専用の件数確認           | DEV  | done | 160文字の検査と旧記録の除外を維持。今回の dry-run でも過去の超過331件、対象内の超過0件                                                      |
| 3   | テスト追加・導入ガイド・sandbox 内の検査       | DEV  | done | 旧 ID の維持・明記と直接編集の検出を修正し、回帰テストを追加。横断 pass の期待値変更の理由と検査結果は5.4節。指定済み親検証は runner が担当 |

## 5. 対応結果

### 5.1. ID の決定と互換性

2回目の実行では、基本形式が28文字を超える新規 ID を `T-<TRACK>-<4桁の乱数>` に変更した。文字集合は shared の定数を登録簿の `PJR_ID_ALPHABET` と共用し、track の既存・廃止 ID と重なれば引き直す。ハッシュ形式は新規生成しない。対象例の track は19文字なので新形式は26文字になる。

3回目の実行では、再生成時に長い旧 ID も維持するよう修正した。`local_id`・`phase_suffix`・`phase_set`・`phase_id`・`cycle`・`iteration` の組で照合し、既存タスクに `id` がなければ従来の規則で導出した ID を引き継ぐ。明示された長い旧 ID と旧ハッシュ ID も維持する。引き継いだ ID は長さによらず YAML の `id` に明記し、以後の再生成でも固定する。これは既存のイベント・実行記録と状態の対応を保つためである。乱数による短縮は、新しく追加する組の基本形式が28文字を超える場合だけに適用する。

横断 pass は既存の `phase_id` で識別する。削除した ID は同じ YAML の `retired_task_ids` に保存し、別の組にも、削除後に戻した組にも再利用しない。保存済み ID の重複を `schedule build` と `exec validate` でエラーにする。

track 名が21文字を超えると `T-<TRACK>-<4桁>` でも28文字を超えるため、新しい短縮 ID の割り当て時は短い track 名への変更を求めて生成を止める。別名フィールドは導入せず、ID と track 名の対応をそのまま読めることを優先した。既存の `kata-review-calibration` は23文字だが、既存の組だけの再生成は ID を維持でき、新しい組を追加するときに名前の見直しが必要になる。別 track の単独再生成では、この未変更 track の ID を新規割り当てせず、共通 milestone の依存を保存済み ID に対応させる。

今回は既存 track の書き換えも旧記録の改名も行っていない。2回目の確認では、prj-0001 の全 track の内容と実行記録・イベントの名前にハッシュ形式の残存は0件だった。

`exec status` と生成する ready／CPM／critical path の一覧に、ID とともに成果物と段・反復を表示する。通常タスクの実行モードなどは明示メタデータ、横断 pass は保存済み track の ID と `phase_id` から解決する。

### 5.2. パス長の目安

リポジトリの根からファイル名までの相対パスを160文字以内とし、Windows の終端を除く259文字から根の配置用に99文字を残す。例ではユーザー名10文字、app 名 `specdojo`（8文字）、project ID `prj-0001`（8文字）、タスク ID は最大28文字とする。

| 配置                                                                       | 根の文字数（末尾の区切りを含む） | 160文字の相対パスを足した長さ |
| -------------------------------------------------------------------------- | -------------------------------- | ----------------------------- |
| `C:\Users\<name>\workspaces\specdojo-workspace\specdojo\`                  | 59                               | 219                           |
| `C:\Users\<name>\workspaces\specdojo-workspace\worktrees\prj-0001-<task>\` | 98                               | 258                           |

`exec validate` と `--records-only` の両方で `runs/` と `exec/events/` のファイルの超過を `[path-too-long]` のエラーにする。`--commit` の検査も同じ相対パスを使う。UTC・rand・ログのファイル名は変更しない。長いユーザー名・app 名・project ID、別の worktree 配置には一律の保証をせず、実際の根を99文字以内にするか、より浅い配置を使う。

### 5.3. 既存記録の測定と扱い

`node dist/specdojo.js exec shorten-run-dirs --project prj-0001 --dry-run` による再開時の測定結果:

| 対象            | ファイル数 | 160文字超過 | 検査対象に残る超過 |
| --------------- | ---------- | ----------- | ------------------ |
| 実行記録        | 17,264     | 248         | 0                  |
| exec のイベント | 3,929      | 83          | 0                  |
| 合計            | 21,193     | 331         | 0                  |

実行記録の最長は195文字、イベントは188文字。2026-12-01 00:00:00 UTC より前の記録を、パス長の検査だけから除外する。run のディレクトリ名の日付（旧ミリ秒形式も含む）、イベントのファイル名の日付で判定し、日付のない human／job の run は result の `started_at` を使う。日付不明は除外しない。配置・欠落の検査は引き続き適用する。過去の参照と専用ブランチの追記専用イベントを維持するため、移し替えは採らない。

除外は物理パスを縮めない。過去の195文字のファイルを既定例の worktree に置くと `98 + 195 = 293` 文字なので、古い記録を含む prj-0001 は根を64文字以内に浅くするか、長いパスに対応する環境が必要になる。旧 ID の長いタスクの worktree も別途配置を確かめること。dry-run では旧 run の移動候補1件が残存 worktree により skip されたが、この記録も上記の過去の記録に含まれるため、移動・削除しなかった。

### 5.4. 検証と申し送り

- `npm run build`、変更ファイルの Prettier、変更 Markdown の markdownlint、`node --import tsx tools/catalog-validate-if-configured.mjs`、`npm run validate:history-links`、`register build` は成功した。catalog の既存の re-export・未作成成果物などの警告は対象外として残す。
- 3回目の `node --import tsx src/specdojo.ts schedule build --project prj-0001 --track kata-wave-6-project --dry-run` は成功した。元の track から導出した既存46件の ID と出力を照合し、変更0件、46件すべてに明示 `id`、最長77文字を確認した。`--force --dry-run` も成功し、通常の dry-run と出力が完全一致した。既存 track は書き換えていない。
- 3回目は明示 ID のない旧 track・明示された長い旧 ID・旧ハッシュ ID の維持、再生成 YAML への明記、組の追加時だけの短縮、cycle／iteration ごとの引き継ぎ、依存と milestone の対応、再保存後の安定性、CLI の `--force`、長い track 名で既存組を維持する回帰テストを追加した。2回目までの乱数・衝突・廃止・重複・表示、および160／161文字の境界・旧日時除外・commit tree の検出テストは維持した。
- 親検証の失敗を受けた再開では、`findEditedGeneratedTracks` の比較で、保存済み YAML に `id` がない同じ組に限り、再生成側の従来規則で導いた `id` を省略して比較するよう修正した。旧 ID の明記だけを直接編集と誤判定せず、agent・依存・期間などの差は比較に残す。従来の4件のテストの期待値は維持し、明示された旧 ID・乱数 ID・旧ハッシュ ID での無変更／agent 編集、暗黙 ID での依存・期間の直接編集を確認する回帰テストを追加した。
- 横断 pass のテスト `uses compact IDs for cross-deliverable passes and preserves legacy pass metadata` は、再生成後の通常タスクにも旧 ID が明記されるため、全タスクを比較する期待値にその ID を追加した。初回生成で短い通常タスクの `id` を省略する仕様と、再生成で保存する仕様の違いを表し、比較するフィールドは減らしていない。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` とその他の指定済み親検証は pipeline の指示に従い executor では実行せず、親 runner の結果で確認する。
- 再開時に `exec validate --project prj-0001 --records-only` を再実行し、記録の配置・パス長検査の成功を確認した（前回の不足だった `evidence.json` は runner が生成済み）。再開後の dry-run も既存46件の ID 変更0件・すべて明記、`--force` との完全一致、パス長エラー0件・過去の超過331件を確認した。commit tree 検査と実データの `exec status` は、Git の実行・共有同期 lock の書き込みが sandbox で制約されるため親 runner／ホスト側に申し送る。
- Windows の案内、パス長の目安と旧記録の除外は維持した。result は reporter／runner が記入する。保護された設定と `CHANGELOG.md` は変更していない。

### 5.5. CHANGELOG に書く事項

- Changed: 長い schedule の新規タスク ID を track 名と4桁乱数に短縮し、再生成時の ID 引き継ぎ・廃止 ID の再利用防止・ID と成果物／段の併記に対応した。
- Fixed: 明示 ID のない既存 schedule を再生成しても旧タスク ID を維持して YAML に保存し、完了状態と実行記録の対応が切れないようにした。
- Added: exec の記録・イベントの相対パス160文字の検査と過去の記録の除外件数表示、Windows の浅い配置・長いパスの設定の案内を追加した。

## 6. 関連ドキュメント

- [[specdojo:schedule-design-guide|Schedule設計ガイド]]
- [[specdojo:sch-rulebook|スケジュール作成ルール]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
