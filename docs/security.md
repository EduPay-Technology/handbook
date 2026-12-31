# Security and privacy requirements

[Architecture](architecture.md) · [Verification](testing.md) · [Release gate](operations.md)

Security applies to every module and release. These are required controls for the planned product. This document does not attest that they are deployed. Never put school exports, personal records, credentials, tokens or sensitive incident details in the public handbook. Report suspected exposures privately to the maintainers.

## Access boundaries

| Actor | Allowed within verified scope | Must be denied |
| --- | --- | --- |
| Secretary | Maintain authorized records, post payments and print receipts | Bulk export, reversal approval and plan changes |
| Accountant | Reconcile, report and request corrections | Approving own request or changing fees |
| Director | Manage school access, approve plans and independently approve corrections | Erasing financial history or accessing another school |
| Guardian, later release | Read balances and receipts for individually authorized children | Unlinked children, staff exports or ledger changes |

Require staff MFA, password hashing with a maintained library, rate limits, session expiry and immediate revocation. Invalidate active sessions after reset. Check school membership and action permissions on every request, including downloads, queues, search, caches and background workers. Never authorize a child relationship by shared phone number.

## School data lifecycle

1. Inventory each collected field, purpose, owner, recipients, storage location, retention and deletion path. Minimize collection before adding encryption.
2. Require validated TLS on external and internal connections. Encrypt databases, replicas, snapshots, cache persistence, queues, files, backups, generated reports and temporary storage at rest.
3. Protect sensitive names, contact details, identifiers and financial references separately using a reviewed authenticated encryption library. Isolate wrapped data keys by school and environment in managed key infrastructure. Separate application access from key administration. Test rotation and historical recovery. Fail closed when keys are unavailable.
4. Use school-scoped keyed indexes for approved exact searches. Review equality leakage and normalization. Never introduce a plaintext search copy.
5. Record actor, school, operation, result and correlation ID for sensitive events. Restrict access to audit history and prevent edits by ordinary operators. Exclude names, raw payloads, credentials, tokens and financial references from diagnostic logs.
6. Reject oversized uploads and macros. Keep temporary imports encrypted and remove them within 24 hours. Neutralize spreadsheet formulas in user-controlled export cells. Reauthorize each download and expire private report access after 15 minutes.

## Communication and later services

For reminders, verify the authorized contact, channel, language, current debt and permission immediately before handoff. Suppress disputed, opted-out and recently contacted recipients. Use neutral text with only the school name and public contact as variables. Never place child details, balance, due date or bearer tokens in message links. Opening a draft, staff confirmation and verified delivery are distinct events.

For future features, revoke guardian access on the next request, clear mobile credentials after logout and omit private notification content. Keep card details outside EduPay. Verify payment events before posting. Disable AI by default, allow reviewed aggregate queries only, suppress small groups and block training on school records, individual scoring, ledger writes and direct sends. Revoke partner access when authorization ends.

## Morocco privacy review

Before live processing or international transfers, have a qualified reviewer assess Law 09-08 and applicable [CNDP procedures](https://www.cndp.ma/). Document the roles of each party, purposes, legal basis, bilingual notices, authority for minors, vendors, hosting regions, rights requests, retention and any required filings or approvals. Keep evidence private and revisit the review when a recipient, region or purpose changes.
