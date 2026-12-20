# Validation plan

| # | Indicator | Check | Pass when |
|---|---|---|---|
| 1 | Operational CIs (in scope) | List of `cmdb_ci` with the same condition | Equal |
| 2 | CMDB completeness % | Open `missing_field` findings (distinct CIs) ÷ operational CIs | Matches formula to 1 decimal |
| 3 | CMDB correctness % | Plant 1 duplicate, run scan and collection | Score drops by 1 ÷ total × 100 |
| 4 | Auto-close effect | Fix the duplicate, re-scan, collect | Score returns to previous value |
| 5 | Assets without owner % | Clear assigned_to on 1 in-use asset | Rises by 1 ÷ in-use × 100 |
| 6 | Deployed without CI % | Monitor (no CI class) deployed | **Not** counted (excluded by condition) |
| 7 | License compliance % | 4 products, 1 under-licensed | 75% |
| 8 | Composite score | Manual calculation from the three sub-scores | Equal to formula |
| 9 | Breakdown: support group | Sum over groups vs total findings | Equal, or differs only by "Empty" |
