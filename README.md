# Asset & CMDB Health Scorecard (Performance Analytics)

![ServiceNow](https://img.shields.io/badge/ServiceNow-Performance_Analytics-62d84e?style=flat-square)
![Scope](https://img.shields.io/badge/ITOM_%2B_ITAM-Scorecard-1f6feb?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square)

A single executive scorecard for **CMDB health and IT asset health**: CMDB completeness and correctness, the share of assets without an owner, and software license compliance. It brings three other projects together in one view.

| Feeds from | Repository |
|---|---|
| CMDB findings (duplicates, stale, missing fields, no owner) | snow-cmdb-health-toolkit *(coming soon)* |
| Hardware assets, lifecycle states, CI links | snow-ham-asset-lifecycle *(coming soon)* |
| License compliance positions | snow-sam-license-compliance *(coming soon)* |

> Built on a ServiceNow Personal Developer Instance (PDI) with generic demo data. It contains no client code or data.

---

## 🎯 Business problem

CMDB owners, asset managers and the SAM team each report in their own way, so nobody can answer "how healthy is our configuration and asset data?" in one sentence. This scorecard gives **one composite health score** and lets you drill into the indicators behind it.

## 🏗️ How the scorecard is built

```mermaid
flowchart TB
    subgraph CMDB[CMDB – from health toolkit]
        C1[CMDB completeness %]
        C2[CMDB correctness %]
        C3[CI owner compliance %]
    end
    subgraph HAM[Hardware assets]
        H1[Assets without owner %]
        H2[Deployed assets without CI %]
        H3[Assets missing in audit]
    end
    subgraph SAM[Software]
        S1[License compliance %]
        S2[Unused license value]
    end
    C1 & C2 & C3 --> CS[CMDB health score]
    H1 & H2 --> HS[Asset health score]
    S1 --> SS[SAM health score]
    CS & HS & SS --> TOT[Composite IT data health score<br/>weighted 40 / 30 / 30]
```

## 📐 Indicators

| Indicator | Type | Definition | Target |
|---|---|---|---|
| Operational CIs (in scope) | Automated | Count of operational CIs in the in-scope classes | — |
| CIs with completeness findings | Automated | Distinct CIs with an open `missing_field` finding | — |
| **CMDB completeness %** | Formula | `(1 - [[CIs with completeness findings]] / [[Operational CIs (in scope)]]) * 100` | ≥ 95% |
| CIs with correctness findings | Automated | Distinct CIs with an open `duplicate` or `stale` finding | — |
| **CMDB correctness %** | Formula | `(1 - [[CIs with correctness findings]] / [[Operational CIs (in scope)]]) * 100` | ≥ 98% |
| **CI owner compliance %** | Formula | `(1 - [[CIs without owner]] / [[Operational CIs (in scope)]]) * 100` | ≥ 98% |
| **Assets without owner %** | Formula | `[[In-use assets without assigned_to]] / [[In-use assets]] * 100` | ≤ 2% |
| **Deployed assets without CI %** | Formula | `[[In-use assets with empty ci]] / [[In-use assets]] * 100` | ≤ 1% |
| Assets missing (audit) | Automated | `alm_hardware.install_status = 8` | 0 |
| **License compliance %** | Scripted | Share of products whose latest position is not "under" – [script](src/pa_scripts/license_compliance_pct.js) | 100% |
| Unused license value | Automated | Sum of `u_unused_value` from the latest reconciliation run | ↓ |
| **Composite IT data health** | Formula | `0.4*[[CMDB health score]] + 0.3*[[Asset health score]] + 0.3*[[License compliance %]]` | ≥ 95 |

Full configuration is in [config/indicators.md](config/indicators.md).

## 🧭 Breakdowns

| Breakdown | Applies to |
|---|---|
| CI class | CMDB indicators |
| Support group | CMDB indicators (who has to fix it) |
| Stockroom / location | Asset indicators |
| Publisher | License indicators |

## 📊 Scorecard layout

| Row | Widgets |
|---|---|
| 1 | Composite health gauge · CMDB score · Asset score · SAM score (single scores with target and last-month comparison) |
| 2 | Completeness and correctness % trend (6 months) · Open findings by support group (breakdown bar) |
| 3 | Assets without owner by location · Deployed without CI (list widget with drill-down) |
| 4 | License compliance by publisher · Unused license value trend |

## 🚀 Setup on a PDI

1. Build at least one of the source projects (CMDB toolkit, HAM, SAM), so there is data.
2. Create the indicator sources and indicators in [config/indicators.md](config/indicators.md).
3. Create the PA script from [`src/pa_scripts/`](src/pa_scripts).
4. Add the indicators to a daily data collector job and run a historic collection.
5. Build the scorecard dashboard using the layout above.

## ✅ Validation

See [tests/validation-plan.md](tests/validation-plan.md).

## 📸 Screenshots

Screenshots of the PDI build are in [docs/screenshots](docs/screenshots).

## 🛠️ Skills shown

Performance Analytics · Formula & scripted indicators · Composite scoring · Cross-module KPI design (ITOM + ITAM) · Breakdowns · Scorecards

---
**Author:** [Suresh Kumar](https://github.com/sureshksva) · Lead ServiceNow Architect
