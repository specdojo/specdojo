---
specdojo:
  id: prj-0002:pjr-5kep-run-records-missing-evidence
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-05T09:59:13Z"
  due_on: "2026-12-17"
  block_reason: prj-0001 の PJR-FWBW（止まった run の記録を検査が受け入れる）が prj-0001 の develop に入るのを待つ（indie の判断、2026-12-05）
---

# PJR-5KEP evidence.json のない 2 つの run の記録を直し、prj-0002 の記録の検査を通す

## 1. 概要

v0.13.0 の取り込みの後、exec validate --project prj-0002 --records-only が、途中で止まって統合されなかった AEDP と TC7V の run の evidence.json がないことで失敗する

## 2. 入力

- v0.13.0 を prj-0002 の develop に取り込んだ（74d11451d8、2026-12-05）後、exec validate --project prj-0002 --records-only が 2 件の ERROR（[missing] required run record is missing or not a regular file）で失敗する。対象は PJR-AEDP/pjr-aedp-20261129T031017Z-6c618af1/evidence.json と PJR-TC7V/pjr-tc7v-20261128T142913Z-6629249c/evidence.json。
- どちらも途中で止まって統合されなかった run の記録で、plan.md・result.md・pipeline-state.json だけがある。AEDP の run は executor が package.json を編集できずに止まり、orchestrator が直接直して close した。TC7V の 1 回目の run は 2 回目で流し直した。
- v0.13.0 で記録の配置の検査が厳しくなった（prj-0001 の PJR-1ZQK など）ため、前は通っていた古い記録が引っかかるようになったと見ている。push の hook と CI は --project prj-0001 で検査するため、今は push を止めない。
- 担当は DEV、期限は 2026-12-17（indie の判断、2026-12-05）。
- v0.13.0 の pre-push の hook は prj-0002 の記録も検査し、2 つの記録で guarded-push が止まった（2026-12-05）。push できないのは v0.13.0 の取り込み（74d11451d8）より後の commit すべて。v0.13.0 の CLI に記録を直すコマンドはない
- indie の判断（2026-12-05）: 記録を外さず（案 A は採らない）、本体の検査が止まった run を受け入れるのを待つ（案 C）。prj-0001 に PJR-FWBW を起票した。FWBW が prj-0001 の develop に入ったら prj-0002 へ取り込み、検査が通ることを確かめて close する。それまで prj-0002 の develop は push しない

## 3. 完了条件

- v0.13.0 の CLI に、`evidence.json` のない run の記録を直す手段（コマンドや手順）があるかを、コマンドリファレンスと `exec --help` で調べ、結果を個票の対応結果に書く。
- 2 つの run の記録（PJR-AEDP の `pjr-aedp-20261129T031017Z-6c618af1` と PJR-TC7V の `pjr-tc7v-20261128T142913Z-6629249c`）ごとに、直し方（CLI の手段で直す、記録を補う、記録を外す、など）の案と理由を個票の対応結果に書く。直し方は利用者が決める。
- run の記録は runner が守る履歴のため、executor が直接変えない。決まった直し方は、利用者の承認のもとオーケストレーターが当てる。
- 当てた後に、`exec validate --project prj-0002 --records-only` が exit 0 で通る。
- ほかの run の記録と、2 つの項目の個票は変えない。
- `CHANGELOG.md` は変えず、個票の対応結果の「CHANGELOG に書く事項」の小節には「なし」と書く。

## 4. 作業内容

| No  | 作業                                                  | 担当                  | 状態 | メモ                                                                                                |
| --- | ----------------------------------------------------- | --------------------- | ---- | --------------------------------------------------------------------------------------------------- |
| 1   | CLI に記録を直す手段があるかを調べ、直し方の案を書く  | specdojo-orchestrator | done | v0.13.0 には手段がなかった。案 A（記録を外す）・B（evidence を作る）・C（本体の直しを待つ）を示した |
| 2   | 直し方を決める                                        | indie                 | done | 案 C。prj-0001 に PJR-FWBW を起票した                                                               |
| 3   | FWBW の直しを取り込み、記録の検査が通ることを確かめる | specdojo-orchestrator | done | prj-0001 の develop を取り込んだ（`9bcfde7a28`）                                                    |

## 5. 対応結果

- 調べた結果: v0.13.0 の CLI には、`evidence.json` のない run の記録を直すコマンドはなかった。2 つの記録は、コマンドリファレンスの除外条件（evidence 導入前の run など）のどれにも当たらなかった。
- 決めた直し方: 案 C。2 つの記録は変えずに残し、本体の検査が止まった run の記録を受け入れるのを待つ（indie の判断、2026-12-05）。prj-0001 に PJR-FWBW を起票し、prj-0001 で直された。
- 当てたこと: prj-0001 の develop（`1ba752cc68`）を prj-0002 の develop へ取り込み（`9bcfde7a28`、PJR-JJ3G）、`npm ci` と `npm run build` で CLI を作り直した。2 つの run の記録とほかの記録は変えていない。
- 検証: `exec validate --project prj-0002 --records-only` が作業ツリーと `--commit HEAD` の両方で通った（`OK: run record layout validation passed`）。
- 残課題なし。

### CHANGELOG に書く事項

なし

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
