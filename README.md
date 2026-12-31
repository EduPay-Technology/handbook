# EduPay Handbook

[Founding team charter](https://edupay-handbook.vercel.app/) · [Developer setup](docs/development.md) · [Product roadmap](docs/roadmap.md) · [Contributing](CONTRIBUTING.md)

EduPay helps Moroccan schools spend less time on administration. Our first product goal is simple. A school secretary should be able to find a student, record a partial payment and print a receipt in under a minute. The accountant should be able to explain every centime at closing time.

**This repository runs the public charter site.** The school platform, its security controls and the later family services are planned work. Running this repository starts the handbook. It requires no school records, payment credentials or database.

## Run the handbook

Use Node.js 22 or 24 with npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) with JavaScript enabled. For type checks, production builds and known limitations, see the [development guide](docs/development.md).

## Find the right document

| I want to… | Start here |
| --- | --- |
| Change the charter, styles or metadata | [Repository guide](docs/development.md) |
| Pick work and understand release boundaries | [MVP and future sprints](docs/roadmap.md) |
| Design a service, data model or API | [Proposed architecture and contracts](docs/architecture.md) |
| Implement fees, payments or cash close | [Finance rules and examples](docs/finance.md) |
| Design for French and Arabic users | [Design and accessibility](docs/design.md) |
| Protect school and family information | [Security and privacy requirements](docs/security.md) |
| Verify a change | [Test plan](docs/testing.md) |
| Prepare a pilot, restore or rollback | [Operations guide](docs/operations.md) |
| Submit work or document a decision | [Contributor workflow](CONTRIBUTING.md) |

## How we work

We are a founder-led team of early collaborators. We value ownership, transparency, respect, curiosity, craftsmanship and continuous improvement. We act on small, testable ideas, favor quality over quantity and put the team ahead of individual credit.

Contributors set their availability, communicate changes early and review each other's work. The founder makes final product and technical decisions after hearing the team. We recognize contributions publicly. Any future partnership, revenue sharing or equity arrangement requires a separate discussion and agreement.

This repository is public. Use fictional examples and keep private records, credentials and sensitive reports out of commits, issues and screenshots.

© 2026 EduPay
