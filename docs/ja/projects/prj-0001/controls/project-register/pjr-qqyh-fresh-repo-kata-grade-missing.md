---
specdojo:
  id: prj-0001:pjr-qqyh-fresh-repo-kata-grade-missing
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  owner: DEV
  registered_at: "2026-12-01T19:30:54Z"
  due_on: "2026-12-10"
  derived_from:
    - PJR-G434
---

# PJR-QQYH 導入直後のリポジトリで schedule strategy generate が配布 kata の grade 不在で止まる

## 1. 課題内容

導入直後のリポジトリでは、配った kata に grade の記録が無いため、`author-deliverable` などの intent で approach が `undecided` になり、`schedule strategy generate` が止まる。入門ガイドの epic から schedule へ展開する手順は、この段を越えられない。

## 2. 入力

- 2026-12-02 の夜、G434 の確かめとして空のリポジトリ（npm pack --ignore-scripts した 0.11.0 の版を npm install）で入門ガイドの epic の手順を通した
- epic（track launch・domain glossary）、カタログの判定計画（catalog plan scaffold）、catalog scaffold --plan、dct-index.yaml、strategy の scope と `approach_rules`（intent author-deliverable）までは通った
- schedule strategy generate が「gl-lp approach を導出できない（grade がない Kata rulebook, sample）」で止まった。続けて「strategy profile の選択結果が無い」「`owner_rules` が空になる」も出る
- kata の grade は project の grade の記録か kata の frontmatter の grade から読むが、配布物にはどちらも無い（src/schedule/approach.ts の usability が unknown になる）
- 入門ガイドにも CLI の案内にも、kata を grade する段や回避の方法が書かれていない

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

直し方の案（どれにするかは決める必要がある）:

- 案 A: 配布する kata の grade の結果（verdict だけでも）を package に同梱し、project に記録が無いときの既定として読む。
- 案 B: 配布物の kata は、project の grade が無い場合に usable とみなす（利用者が eject して変えたものだけ grade を求める）。
- 案 C: 入門ガイドに `grade run --target kata` の段を足し、CLI の案内にも出す（agent の実行と時間がかかる）。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
