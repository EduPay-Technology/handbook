# EduPay roadmap

[Handbook](../README.md) · [Architecture](architecture.md) · [Release checks](operations.md)

Planning snapshot from 26 December 2026. Jira is the live schedule. The table describes intended outcomes. An active sprint does not establish implementation or approval.

The current plan has **11 MVP sprints and 6 later product sprints**. MVP-01 is active in this snapshot. The remaining sprints are future work. The numbering preserves the tracker. Former MVP-03 visual identity work moved into MVP-01, with wireframes, permissions and related design work in MVP-04.

## MVP · School staff web application

| Sprint | Deliverable | Evidence to review |
| --- | --- | --- |
| MVP-01 · Trust and discovery | Audience, palette, logo concepts, staff journeys, delivery pipeline and data flows | Founder feedback, contrast measurements, transport and secret checks, data inventory and privacy review plan |
| MVP-02 · Platform and identity | Staff access, MFA, recovery, tenant boundaries and storage encryption | Revoke a session and demonstrate denial between two fictional schools |
| MVP-04 · Encryption and audit | Wireframes, components, roles, field protection, audit events and pilot offer | Exercise role restrictions, rotate keys and inspect redacted worker logs |
| MVP-05 · School setup and prototype | Academic years, classes, bilingual prototype, brand guidance and discovery | Walk through enrollment and payment in French and Arabic with sample data |
| MVP-06 · Families and imports | Students, guardians, sibling links, search, import and usability sessions | Import 300 rows atomically, repeat without duplicates and document usability findings |
| MVP-07 · Fees and schedules | Tuition, optional services, discounts, enrollment changes and recovery | Reconcile centimes across a year and demonstrate an encrypted restore |
| MVP-08 · Payment desk | Full and partial payments, cheques, retries, corrections and printable receipts | A timed-out retry yields one posting and one receipt |
| MVP-09 · Balances and cash close | Opening debt, family splits, overdue accounts, director dashboard and cash count | Reconcile a full day and explain a simulated cash shortage |
| MVP-10 · Reports and reminders | Exports, bank matching, contact preferences, privacy requests and reminder history | Export totals match the screen. Disputed and opted-out accounts stay out of drafts |
| MVP-11 · Release verification | Synthetic migration, incident drill, monitoring, rollback and approval | Run the [pilot gate](operations.md) with live onboarding disabled |
| MVP-12 · Pilot and review | Supervised pilot, month-end review, rollover rehearsal and expansion decision | Observe five payments, target a median of 60 seconds or less and reconcile five consecutive school days with no unexplained variance |

Record a proceed or hold decision after pilot review. Any unresolved mandatory control blocks expansion. Responsive staff screens belong in the MVP. Native apps, direct guardian access and online checkout have their own releases.

## Product · After the pilot

| Sprint | Deliverable | Release check |
| --- | --- | --- |
| PRODUCT-01 · Parent portal | Verified guardians, read-only balances, receipts and private disputes | Revocation blocks the next request, including downloads |
| PRODUCT-02 · Mobile apps | Bilingual guardian app and read-only director view | Test device revocation, secure storage and private notifications on iOS and Android |
| PRODUCT-03 · Online payments | Hosted MAD checkout, settlement, refunds and payouts | Replayed provider events cannot double-post or over-refund |
| PRODUCT-04 · AI assistant | Approved aggregate reporting and human-reviewed notice drafts | Compare 20 bilingual questions against source reports. Refuse unsupported or identifying queries |
| PRODUCT-05 · Education services | Optional clubs, study support and limited partner rosters | Enforce capacity under concurrent enrollment and revoke partner access |
| PRODUCT-06 · Full product release | Integrated regression, recovery, support and rollout | Verify all enabled modules across two schools and record approval and rollback triggers |
