# A07 — Quantitative Accuracy
Static source review, index.html blob 3b461b9c0c77aa02fb81a1e1a72a9fabb42a8817, 2026-12-30.
## Independent arithmetic
RR = abs(target-entry)/abs(entry-stop), valid opposing sides. Example 100/95/110 => 2.
Sizing: capital 10m, risk 1%, entry 1000, stop 950, buy .15%, sell .25%: cost 1001.5, loss/share 53.875, risk cap 18 lots, cash cap 99 lots, invested 1,802,700, loss 96,975. Formula correct under disclosed exact-stop assumption.
Monte Carlo: E[R]=p*b-(1-p)-c; default .5*2-.5-.1=.4R. Equity multiplier 1+r*(outcome-c), drawdown 1-equity/peak. Valid bounds ensure worst multiplier >=.4. Percentiles use linear interpolation. Chart challenge net RR=(reward-cost)/(risk+cost), correct for symmetric total cost.
## Findings
- QUANT-01 Medium: sizing does not validate IDX tick size or model gap/slippage; explicitly disclosed. Keep educational scope; add optional execution-aware scenario only with owner approval, no false guarantee.
- QUANT-02 Medium: Monte Carlo terminal loss frequency is not probability of ruin or drawdown breach. Label terminal horizon explicitly and distinguish arithmetic expectancy from geometric growth; IID assumptions already disclosed. No claim of real-market forecast.
- QUANT-03 Low: 500 paths give sampling uncertainty; near 50% frequency standard error ~2.24 percentage points under independent path assumption. Show approximate uncertainty or avoid false precision; seeded LCG reproducibility is not independent validation.
- QUANT-04 Low: chart challenge direction uses last close > first open, not swing structure; rule explicitly states this. Preserve distinction and fixed cost assumption; do not imply predictive edge.
No core formula error established in reviewed formulas. These are model-scope and interpretation risks, not four confirmed numerical bugs. No backtest or actual JS regression run. Proposed tests: deterministic p=0/1, zero cost, fee/cash boundaries, exact threshold, seeded reproducibility, OHLC invariants, extreme inputs; distinguish historical data bias from synthetic model assumptions. No application changes. Next A08 Academic Quality.
