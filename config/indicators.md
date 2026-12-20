# Indicator configuration

## Indicator sources

| Name | Facts table | Conditions (daily snapshot) |
|---|---|---|
| CMDB.OperationalInScope | `cmdb_ci` | `operational_status = 1` AND `sys_class_name IN cmdb_ci_server,cmdb_ci_win_server,cmdb_ci_linux_server,cmdb_ci_appl,cmdb_ci_netgear` |
| CMDB.Findings.Open | `u_cmdb_health_finding` | `active = true` |
| HAM.InUse | `alm_hardware` | `install_status = 1` |
| HAM.Missing | `alm_hardware` | `install_status = 8` |
| SAM.LatestPositions | `u_sw_compliance_position` | `u_run_at` ON Last 7 days *(the weekly run)* |

## Automated indicators

| Indicator | Source | Aggregate | Extra condition |
|---|---|---|---|
| Operational CIs (in scope) | CMDB.OperationalInScope | Count | — |
| CIs without owner | CMDB.OperationalInScope | Count | `support_group ISEMPTY` OR `managed_by ISEMPTY` |
| CIs with completeness findings | CMDB.Findings.Open | Count distinct `cmdb_ci` | `u_kpi = completeness` |
| CIs with correctness findings | CMDB.Findings.Open | Count distinct `cmdb_ci` | `u_kpi = correctness` AND `cmdb_ci ISNOTEMPTY` |
| In-use assets | HAM.InUse | Count | — |
| In-use assets without assigned_to | HAM.InUse | Count | `assigned_to ISEMPTY` |
| In-use assets with empty ci | HAM.InUse | Count | `ci ISEMPTY` AND `model_category.cmdb_ci_class ISNOTEMPTY` |
| Assets missing (audit) | HAM.Missing | Count | — |
| Unused license value | SAM.LatestPositions | Sum of `u_unused_value` | — |

## Scripted indicator

| Indicator | Source | Script | Aggregate |
|---|---|---|---|
| License compliance % | SAM.LatestPositions | `license_compliance_pct` | Average |

The script returns **100 when a position is not "under" and 0 when it is**. Averaged over the latest positions, that gives the share of compliant products.

## Formula indicators

| Indicator | Formula |
|---|---|
| CMDB completeness % | `(1 - [[CIs with completeness findings]] / [[Operational CIs (in scope)]]) * 100` |
| CMDB correctness % | `(1 - [[CIs with correctness findings]] / [[Operational CIs (in scope)]]) * 100` |
| CI owner compliance % | `(1 - [[CIs without owner]] / [[Operational CIs (in scope)]]) * 100` |
| CMDB health score | `([[CMDB completeness %]] + [[CMDB correctness %]] + [[CI owner compliance %]]) / 3` |
| Assets without owner % | `[[In-use assets without assigned_to]] / [[In-use assets]] * 100` |
| Deployed assets without CI % | `[[In-use assets with empty ci]] / [[In-use assets]] * 100` |
| Asset health score | `100 - ([[Assets without owner %]] + [[Deployed assets without CI %]]) / 2` |
| Composite IT data health | `0.4*[[CMDB health score]] + 0.3*[[Asset health score]] + 0.3*[[License compliance %]]` |

## Weighting rationale

CMDB gets 40% because change risk, event correlation and impact analysis all depend on it (projects 2 and 4). Asset and SAM health get 30% each, since they drive cost and audit exposure. The weights sit in the formula, so they are easy to change in a review with stakeholders.
