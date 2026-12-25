# Insurance filing workload calculator

**Actigy BPO calculated that property filings rose 15.24% while premium per filed item fell 25.10%** across 15 US surplus lines stamping office states in the first half of 2026 compared with the first half of 2025. Staffing a review queue from premium growth alone would have missed the rise in volume.

[Open the Actigy BPO online calculator](https://actigy.com/resources/surplus-lines-filings-by-line/) · [View the CSV](surplus-lines-filings.csv) · [Download ZIP](https://github.com/ActigyBPO/insurance-filing-workload-calculator/archive/refs/heads/main.zip)

**Run offline.** Open [calculator.html](calculator.html) from the extracted folder in a browser. Choose how your team measures exception time. Inputs stay on your device. Use aggregate counts only.

## How much handling time does the queue need?

The [Actigy BPO workload example](https://actigy.com/resources/surplus-lines-filings-by-line/) uses **800 items, 4 intake minutes each and 120 exceptions at 15 additional minutes each**. That is 5,000 minutes, or **83 hours 20 minutes**. Reducing exceptions to 80 at the same volume releases 10 hours.

```text
extra minutes per exception = recorded minutes − intake minutes   (if intake is included)
total hours = (items × intake minutes + exceptions × extra minutes per exception) / 60
```

Choose the timing convention that matches the sample. With ten items and two exceptions, a 15-minute **additional** review produces 70 total minutes. If 15 minutes already **includes** four minutes of intake, the same batch takes 62 minutes.

The calculator keeps the historical comparison separate from your inputs. Changing the insurance line updates the reference figures without replacing your volumes. Enter one period of aggregate data. Exclude waiting time and count an item with multiple corrections once, using its total extra handling time.

## What changed in the market?

| Property line | H1 2025 | H1 2026 | Change |
| --- | ---: | ---: | ---: |
| Filed items | 616,856 | 710,881 | +15.24% |
| Premium in USD | 15,730,959,455 | 13,579,130,529 | −13.68% |
| USD per filed item | 25,501.83 | 19,101.83 | −25.10% |

The [ten-line CSV](surplus-lines-filings.csv) includes both periods’ filing counts and premium in US dollars. Actigy BPO divided premium by filings within each line, calculated percentage changes from unrounded ratios, then rounded to two decimals. Property is separate from residential and other personal property.

**Source check.** The [WSIA 2026 midyear report, page 4](https://www.wsia.org/Common/Uploaded%20files/docs/PDF/Legislative/Stamping/MEDIA_RELEASE-2026_Surplus_Lines_Stamping_Office_Midyear_Report_with_data.pdf#page=4) uses updated Utah figures for the prior period. Its ten rows sum to 3,663,959 items in H1 2025, one below the printed total of 3,663,960. The premium rows sum to USD 2 less than each period’s printed total. This dataset preserves the published line values. Use the report’s totals for an all-lines comparison.

## Applying the model

Separate corrections to existing policies in [policy administration](https://actigy.com/services/insurance-policy-administration-outsourcing/) from missing documentation in [underwriting support](https://actigy.com/services/insurance-underwriting-support-outsourcing/). For [claims intake](https://actigy.com/services/insurance-claims-outsourcing/), measure first notices of loss separately. A surplus lines filing cannot stand in for a claim, a policy or a quote.

## Reproduce and cite

With Node.js 20 or later, run `node --test calculator.test.mjs` from the extracted folder. The [tests](calculator.test.mjs) run the calculation code embedded in the HTML and check the CSV. No packages are required.

Actigy BPO (2026). *Insurance filing workload calculator*, version 1.0.0, December 25. [Citation metadata](CITATION.cff) · [Permanent link to this dataset](https://github.com/ActigyBPO/insurance-filing-workload-calculator/blob/d656f99a173f79fac265102bbfa4ecdc42e238dd/surplus-lines-filings.csv)

Credit WSIA for the original filing and premium figures and Actigy BPO for the per-item calculations. Keep the 15-state scope and both periods with the result.
