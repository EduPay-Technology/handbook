# School finance rules

[Architecture](architecture.md) · [Test plan](testing.md)

Acceptance examples for the planned MVP. All amounts below are fictional Moroccan dirhams. Confirm a school's fee policies before configuring them.

## Billing

Use integer centimes or an equivalent exact monetary type throughout. Accept unambiguous local input such as `1 250,50` and store 125050 centimes. Reject invalid precision. Store timestamps with an unambiguous instant and use `Africa/Casablanca` for business-day cutoffs.

- Keep one active school year and preserve prior receipts. Support editable préscolaire, primaire, collège and lycée levels.
- A September–June plan has ten monthly tuition charges and one registration charge in the reference case. A January entrant owes no earlier tuition. A March departure ends future tuition in April while preserving arrears.
- Treat transport, canteen, books and insurance separately. Transport enabled in November and stopped from February bills November through January only.
- Record the reason and approval for discounts. A 10% reduction on 800 leaves 720. Prevent unauthorized stacking. Never silently rewrite a settled installment.

## Posting and reconciliation

Outstanding debt equals opening debt plus charges and debit adjustments, less approved discounts, credits and net settled allocations. Count each reduction once. Overdue is the unpaid portion past its due date. Today's collections exclude opening debt. Pending instruments appear separately.

| Scenario | Required result |
| --- | --- |
| Divide 100 into thirds | 33.33 + 33.33 + 33.34 with deterministic remainder allocation |
| Pay 350 against 900 | 550 remains. Repeating the request changes nothing |
| Pay 900 for siblings | One receipt showing 500 and 400. Reject the whole payment for unauthorized children or a mismatched total |
| Submit a cheque for 600 | Pending and deposited states add no cash. Clear once or reject with the original debt intact |
| Match a bank transfer | Verify reference and amount within the school. Hold ambiguous matches and avoid duplicate imports |
| Count cash after opening at 200 and taking 1000 | Expect 1200. A count of 1190 records −10, with explanation and director review |
| Roll over the year twice | Prior documents retain their year and unpaid debt carries once |

Apply money to the oldest unpaid installments within the approved selection. Reject negative, zero or excessive allocations. A card terminal reference records an external transaction. Online checkout is deferred to PRODUCT-03.

Assign a unique receipt number per school and year. A reprint keeps its number, carries **DUPLICATA** and creates an audit event. Keep voided numbers traceable. A separate authorized director approves a correction with a reason. Post a compensating entry exactly once and preserve the original. Lock a signed close and record subsequent adjustments separately.

Compare cash, cheque and transfer totals separately. Check daily summary, ledger, dashboard and exports using the same school, time window and settlement rules. Investigate differences before approval.
