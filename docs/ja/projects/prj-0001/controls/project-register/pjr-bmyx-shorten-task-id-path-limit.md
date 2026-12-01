---
specdojo:
  id: prj-0001:pjr-bmyx-shorten-task-id-path-limit
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-01T03:21:47Z"
  due_on: "2026-12-10"
  block_reason: "parent validation failed: lint-ts, test-unit"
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

## 4. 作業内容

| No  | 作業                                           | 担当 | 状態 | メモ                                                                                                                                    |
| --- | ---------------------------------------------- | ---- | ---- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | 長い新規タスク ID の短縮と旧 ID の読み取り互換 | DEV  | done | 28文字を超える新規 ID をハッシュ化。依存・phase・横断 pass・再開・dashboard の解決を対応                                                |
| 2   | パス長の目安と読み取り専用の件数確認           | DEV  | done | 160文字。実行記録とイベントの超過331件は過去の記録として除外、対象内の超過0件                                                           |
| 3   | テスト追加・導入ガイド・sandbox 内の検査       | DEV  | done | 境界・旧記録・横断 pass・commit tree のテストを追加。build、整形、Markdown、catalog、履歴リンク検査を実施。親検証の実行は runner が担当 |

## 5. 対応結果

### 5.1. ID の決定と互換性

新規生成時の基本形式が28文字を超えた場合だけ、`T-H<track の SHA-256 先頭8桁>-<基本形式全体の SHA-256 先頭16桁>`（28文字）にする。全体のハッシュには phase・cycle・iteration も含める。入力に挙がる ID は実測77文字で、`T-H5d6599f9-0384cc8701b5e796` になる。文字列の単純な切り詰めを避け、入力が同じなら同じ ID を得るため、この方式を採った。track の大文字化と `task_suffix` の意味は維持する。

短縮 ID は track YAML の `id` に明記する。成果物と phase は既存の `local_id`・`phase_suffix`・`phase_set`・`phase_id` で解決し、横断 pass は旧 ID と新 ID の両方で strategy を引けるようにした。ready の一覧から外れたタスクの再開も schedule の明示メタデータを使う。

1つの track を再生成するとき、共通 milestone から未再生成の別 track への依存は、保存済みの旧 ID を維持する。別 track の参照だけが先に新 ID へ変わって切れることを防ぐ。dashboard の成果物リンクと持ち込み plan の解決も、短縮 ID の文字列から成果物を推測せず明示メタデータを使う。

既存 track の明示 ID と、ID のないタスクの旧形式の導出、既存イベント・実行記録はそのまま読む。今回、既存 track の再生成・記録の移動は行わない。進行中の状態を失わないことを優先したためである。既存 track を `schedule build --force` で再生成すると長い ID は変わり、旧 ID の完了・中断状態は引き継がない。再生成の前に利用者が進行中のタスクの扱いを決める必要がある。

### 5.2. パス長の目安

リポジトリの根からファイル名までの相対パスを160文字以内とし、Windows の終端を除く259文字から根の配置用に99文字を残す。例ではユーザー名10文字、app 名 `specdojo`（8文字）、project ID `prj-0001`（8文字）、タスク ID は最大28文字とする。

| 配置                                                                       | 根の文字数（末尾の区切りを含む） | 160文字の相対パスを足した長さ |
| -------------------------------------------------------------------------- | -------------------------------- | ----------------------------- |
| `C:\Users\<name>\workspaces\specdojo-workspace\specdojo\`                  | 59                               | 219                           |
| `C:\Users\<name>\workspaces\specdojo-workspace\worktrees\prj-0001-<task>\` | 98                               | 258                           |

`exec validate` と `--records-only` の両方で `runs/` と `exec/events/` のファイルの超過を `[path-too-long]` のエラーにする。`--commit` の検査も同じ相対パスを使う。UTC・rand・ログのファイル名は変更しない。長いユーザー名・app 名・project ID、別の worktree 配置には一律の保証をせず、実際の根を99文字以内にするか、より浅い配置を使う。

### 5.3. 既存記録の測定と扱い

`npm start -- exec shorten-run-dirs --project prj-0001 --dry-run` による測定結果:

| 対象            | ファイル数 | 160文字超過 | 検査対象に残る超過 |
| --------------- | ---------- | ----------- | ------------------ |
| 実行記録        | 17,220     | 248         | 0                  |
| exec のイベント | 3,929      | 83          | 0                  |
| 合計            | 21,149     | 331         | 0                  |

実行記録の最長は195文字、イベントは188文字。2026-12-01 00:00:00 UTC より前の記録を、パス長の検査だけから除外する。run のディレクトリ名の日付（旧ミリ秒形式も含む）、イベントのファイル名の日付で判定し、日付のない human／job の run は result の `started_at` を使う。日付不明は除外しない。配置・欠落の検査は引き続き適用する。過去の参照と専用ブランチの追記専用イベントを維持するため、移し替えは採らない。

除外は物理パスを縮めない。過去の195文字のファイルを既定例の worktree に置くと `98 + 195 = 293` 文字なので、古い記録を含む prj-0001 は根を64文字以内に浅くするか、長いパスに対応する環境が必要になる。旧 ID の長いタスクの worktree も別途配置を確かめること。dry-run では旧 run の移動候補1件が残存 worktree により skip されたが、この記録も上記の過去の記録に含まれるため、移動・削除しなかった。

### 5.4. 検証と申し送り

- `npm run build`、Prettier、変更 Markdown の markdownlint、`node --import tsx tools/catalog-validate-if-configured.mjs`、`npm run validate:history-links` を実行し成功した。catalog の既存の re-export・未作成成果物などの警告は対象外として残す。
- 単体テストに28文字の境界、決定性、phase・反復による区別、旧 track の読み取り、メタデータ復元、横断 pass の依存と旧 ID 互換、160／161文字の境界、過去の日時の除外と境界日時・不明日時の検出を追加した。commit tree での検出は統合テストにも追加した。
- 単一 track の再生成時に別の旧 track の milestone 参照を保つ回帰テストも追加した。`kata-wave-6-project` の dry-run は成功し、実データの生成関数の確認でも46タスクの明示 ID が最大28文字、共通 milestone 76件の依存先の欠落0件を確認した。`register build` も成功した。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit` とその他の指定済み親検証は pipeline の指示に従い executor では実行せず、親 runner の結果で確認する。
- 作業ツリーの `exec validate --records-only` は今回の run の `evidence.json` 未生成だけを報告した。これは runner が executor 終了後に作る記録なので、手で作成していない。`--records-only --commit HEAD` は sandbox の `spawnSync git EPERM` により検査できず、親 runner／ホスト側での確認へ申し送る。
- result は reporter／runner が記入する。保護された設定と `CHANGELOG.md` は変更していない。

### 5.5. CHANGELOG に書く事項

- Changed: 長い schedule の新規タスク ID を最大28文字に短縮し、既存 ID の読み取りを維持した。
- Added: exec の記録・イベントの相対パス160文字の検査と過去の記録の除外件数表示、Windows の浅い配置・長いパスの設定の案内を追加した。

## 6. 関連ドキュメント

- [[specdojo:schedule-design-guide|Schedule設計ガイド]]
- [[specdojo:sch-rulebook|スケジュール作成ルール]]
- [[specdojo:plan-result-lifecycle-guide|plan/resultライフサイクルガイド]]
- [[specdojo:quick-start-guide|Quick Start ガイド]]
- [[specdojo:command-reference|CLIコマンドリファレンス]]
