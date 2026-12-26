# Contributing to EduPay

Start with the [handbook setup](docs/development.md) and the [roadmap](docs/roadmap.md). The charter website and proposed school platform have different review needs.

## From task to pull request

1. Check the team's Jira board for current sprint ownership and acceptance criteria. Use GitHub Issues for public handbook tasks and discussion. Link related work without copying private tickets into public threads.
2. Agree on a small outcome and a way to prove it. Discuss dependencies on Discord and bring unresolved scope decisions to the weekly sync. Flag risks early if availability changes.
3. Branch from the current default branch. Choose a name that describes the change, such as `docs/receipt-examples`. Keep formatting, product changes and dependency upgrades separate.
4. Make focused commits. Update the relevant guide alongside any change to behavior. Use synthetic examples. Follow the [test plan](docs/testing.md) and record what you actually ran.
5. Open a pull request with the problem, proposed change, verification evidence, limitations and rollback. Include both reading directions for bilingual UI changes. Identify any new data store, vendor, permission or financial effect.
6. Obtain peer review on every pull request. Resolve findings and rerun affected tests before merge. The author should not be the only reviewer of financial, isolation or key-management changes.

## Document a decision

For changes to architecture, identity, money, privacy or release boundaries, add a short dated record under `docs/decisions/` in the relevant repository. Use one decision per file.

| Field | What to record |
| --- | --- |
| Status | Proposed, accepted or superseded, with date and decision owner |
| Context | User need, constraints, alternatives and trade-offs |
| Decision | Exact scope and reason, including affected interfaces |
| Consequences | Migration, privacy impact, tests and reversal plan |
| Evidence | Public-safe review link or a reference kept in the private tracker |

A proposal remains open until the decision owner records acceptance. Preserve the history when replacing a decision. Update the roadmap when work moves between sprints.

[Back to the handbook](README.md)
