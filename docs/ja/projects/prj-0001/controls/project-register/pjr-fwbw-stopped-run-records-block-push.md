---
specdojo:
  id: prj-0001:pjr-fwbw-stopped-run-records-block-push
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T10:19:07Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-05T11:10:46Z"
  conclusion: 止まった run（plan・result・state があり evidence がなく、段が blocked か failed で終わり running の段が無い）を記録の欠けとしないようにした。exec validate の作業ツリーと --commit の両方に入れ、pre-commit の欠けの判定（trailing-records・register-restart）は今までどおり厳しくした
---

# PJR-FWBW 止まって統合されなかった run の記録が、records-only と pre-push の検査で止まる

## 1. 課題内容

plan・result・pipeline-state はあるが evidence.json がない、止まって統合されなかった run の記録が、exec validate --records-only と v0.13.0 の pre-push の検査で ERROR になり、その記録を含む develop を push できない

## 2. 入力

- 由来: prj-0002 の PJR-5KEP（2026-12-05）。prj-0002 の develop に v0.13.0 を取り込んだ（74d11451d8）後、guarded-push の pre-push の hook が「1 pushed commit(s) have run records that fail exec validate --records-only」で止まり、prj-0002 の develop を push できなくなった。
- 止まった記録: docs/ja/projects/prj-0002/execution/runs/register/PJR-AEDP/pjr-aedp-20261129T031017Z-6c618af1/ と PJR-TC7V/pjr-tc7v-20261128T142913Z-6629249c/。どちらも plan.md・result.md・pipeline-state.json があり evidence.json がない（[missing] required run record is missing or not a regular file）。AEDP の run は executor が package.json の編集を権限で拒まれて止まり、項目は orchestrator が直接直して close した。TC7V の 1 回目の run は止まり、2 回目の run で流し直して close した。どちらも v0.10.0 の CLI のときの run で、当時の検査は通っていた。
- コマンドリファレンスの除外条件（plan・result がそろい state・evidence のない evidence 導入前の run、同じ出どころ・項目の別 run に plan・result の対がある state・evidence のみの先行試行など）のどれにも当たらない。v0.13.0 の CLI には記録を直すコマンドがない。hook の案内は、git rm --cached で commit から外すか、記録をそろえる。
- indie の判断（2026-12-05）: prj-0002 では記録を外さず、本体の検査がこうした止まった run を受け入れるのを待つ（案 C）。それまで prj-0002 の develop は push できない。直し方（止まった run を除外条件に足す、WARN にする、記録を閉じるコマンドを用意する、など）は prj-0001 で決める。

## 3. 影響範囲

| 観点         | 影響                                                                                                                                                                |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| スコープ     | 実行記録の欠けの判定（`src/exec/validate-records.ts` の `missingRunRecords`）と、それを使う `exec validate`（通常・`--records-only`・`--commit`）と pre-push の検査 |
| スケジュール | prj-0002 の develop は、この直しが入るまで push できない（prj-0002:PJR-5KEP）。期限 12/17                                                                           |
| コスト       | 判定の条件の追加と単体テスト、コマンドリファレンスの除外条件の追記                                                                                                  |
| 品質         | 止まった run の記録を受け入れつつ、成功した run の evidence の欠けは今までどおり止める                                                                              |
| 関係者       | DEV（実装）、prj-0002 のオーケストレーター（直しの取り込み）                                                                                                        |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                                                                                                    |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | v0.13.0 で pre-push の検査を `--project prj-0001` から `--all-projects` にした（PJR-BPYT）ため、これまで検査されていなかった prj-0002 の実行記録が初めて検査され、executor の段で止まって統合されなかった古い run（evidence がない）が除外条件に当たらず ERROR になった |
| 対応策   | 案 A（利用者の判断、2026-12-05）: 除外条件に「止まった run」を足す。plan・result・state があり、evidence がなく、state の段が `blocked` または `failed` で終わっている run は、記録の欠けとしない                                                                       |
| 依存事項 | prj-0002 への取り込みは、リリースを待たずに直しの commit を prj-0002 の develop へ取り込む形を利用者が検討している（prj-0002 のオーケストレーターが行う）                                                                                                               |
| 完了条件 | 下の一覧                                                                                                                                                                                                                                                                |

完了条件:

- `missingRunRecords`（`src/exec/validate-records.ts`）に、止まった run の除外を足す。条件は、`plan.md`・`result.md`・`pipeline-state.json` が通常のファイルとしてあり、`evidence.json` がなく、`pipeline-state.json` を読んで、いずれかの段の `status` が `blocked` または `failed` で、`running` の段が無いこと。読めない・形の違う `pipeline-state.json` は除外しない（今までどおり欠けとする）。`--commit <rev>` の検査（commit の tree の内容を読む経路）でも同じ判定になるようにする。
- 単体テストで次を確かめる。
  - prj-0002 の PJR-AEDP・PJR-TC7V と同じ形（executor が `blocked`、reporter が `pending`、prepare が `succeeded`、evidence なし）の記録は欠けとしない。
  - 段がすべて `succeeded` で evidence だけがない記録は、今までどおり欠けとして ERROR になる。
  - `failed` で止まった記録は欠けとしない。`running` の段が残る記録と、`pipeline-state.json` が壊れている記録は欠けとする。
  - `exec validate --records-only` と `--records-only --commit <rev>` の両方で同じ結果になる（後者は commit の tree を使う既存のテストの形に合わせる）。
- コマンドリファレンスの `exec validate` の除外条件の段落に、止まった run の条件を足す。
- 作業を終える前に `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` を通し、親の検証を通す。
- `CHANGELOG.md` は変えず、個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。

## 5. 対応結果

### 5.1. 解決内容

- `missingRunRecords`（`src/exec/validate-records.ts`）に止まった run の除外を足した。`plan.md`・`result.md`・`pipeline-state.json` が通常のファイルとしてあり、`evidence.json` がなく、`pipeline-state.json` の `stages` のいずれかの `status` が `blocked` か `failed` で、`running` の段がない run は欠けとしない。JSON として読めない、`stages` がない・空、`status` が文字列でない段を含む state は除外しない。
- 除外は `acceptStoppedRuns` の指定で有効にし、`validateRunRecordLayout`（`exec validate` の通常・`--records-only`・`--commit`、pre-push の検査が使う）だけで有効にした。`trailing-records.ts` と `register-restart.ts` は Git 上の有無で判定し state の中身を作業ツリーから読めないため、今までどおりの判定のままとした。
- `--commit <rev>` の検査（`src/exec/validate-records-commit.ts`）は、`result.md` に加えて `pipeline-state.json` の中身も commit の tree から書き出すようにし、作業ツリーと同じ判定にした。
- コマンドリファレンスの `exec validate` の除外条件の段落と、plan・result ライフサイクルガイドの配置の検査の除外の一覧に、止まった run の条件を足した。

### 5.2. 確認結果

- 単体テスト（`tests/src/exec/validate-records.test.ts`）: prj-0002 の PJR-AEDP・PJR-TC7V と同じ形（prepare `succeeded`・executor `blocked`・reporter `pending`・evidence なし）と `failed` で止まった記録は欠けとしない。段がすべて `succeeded`、`running` の段が残る、state が壊れている、`stages` がない記録は `evidence.json` の欠けとする。plan か result が欠けた記録は除外しない。`exec validate --records-only` で止まった run は終了コード 0、成功した run の evidence の欠けは `ERROR:` と終了コード 1 になる。
- 統合テスト（`tests/src/exec/validate-records-commit.integration.test.ts`）: `--records-only --commit <rev>` と同じ経路の `validateRunRecordLayoutAtCommit` で、止まった state の commit は通り、成功した state の commit は `evidence.json` の欠けになる。作業ツリーの state ではなく commit の tree の state で判定することも確かめた。
- `npm run typecheck`・`npm run lint:ts`・`npm run test:unit`・`npm run -s lint:md` は親の runner の検証で通す。

### 5.3. 再発防止策

- 止まった run の形を単体テストと commit の tree の統合テストに固定した。成功した run の evidence の欠けは今までどおり止める。

### 5.4. CHANGELOG に書く事項

- 区分: 不具合修正
- 文案: `exec validate`（通常・`--records-only`・`--commit`）と pre-push の検査が、段が `blocked` か `failed` で止まって統合されなかった run（plan・result・pipeline-state があり evidence がない記録）を記録の欠けとして止めないようにしました。段がすべて成功した run の evidence の欠けと、読めない pipeline-state の run は今までどおり報告します（PJR-FWBW）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|コマンドリファレンス]]（`exec validate` の除外条件）
- [[specdojo:plan-result-lifecycle-guide|plan・result ライフサイクルガイド]]（配置の検査）
- 由来: prj-0002 の PJR-5KEP
