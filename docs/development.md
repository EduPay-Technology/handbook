# Run and change the charter site

[Handbook](../README.md) · [Checks](testing.md) · [Contributing](../CONTRIBUTING.md)

The site uses the Next.js App Router, React 19, TypeScript and Tailwind CSS 4. The checked-in [manifest](../package.json) defines the scripts. Next.js 16.2.6 in the npm lockfile requires Node.js 20.9 or newer. Use a supported Node 22 or 24 release for a new checkout.

## First run

```sh
git clone https://github.com/EduPay-Technology/handbook.git
cd handbook
node --version
npm --version
npm ci
npm run dev
```

Open [the home page](http://localhost:3000). Look for the founding team charter, then scroll to the roadmap. No API key or local environment file is needed for this page. Keep school secrets out of the public site.

Both [npm](../package-lock.json) and [pnpm](../pnpm-lock.yaml) lockfiles exist. This guide uses npm for reproducibility. Use one package manager per checkout. Agree on the authoritative lockfile before changing dependencies. Avoid regenerating either lockfile for a copy edit.

## Where to edit

| File | Responsibility |
| --- | --- |
| [app/page.tsx](../app/page.tsx) | Charter sections, team principles, roadmap sequence and component rendering |
| [app/layout.tsx](../app/layout.tsx) | English document language, viewport, theme colors, icon declarations and production-only analytics |
| [app/globals.css](../app/globals.css) | Global CSS, theme variables and Tailwind imports |
| [tsconfig.json](../tsconfig.json) | TypeScript checks and module resolution |
| [next.config.mjs](../next.config.mjs) | Build settings, including type-error handling and unoptimized images |

A README edit only changes the repository documentation. Edit the page separately to change visible charter copy. For text in JavaScript strings, use actual punctuation and check the rendered result for literal HTML entities.

## Verify a site change

Stop the development server before reusing its port.

```sh
npm exec -- tsc --noEmit
npm run build
npm run start
```

Run each command separately and investigate failures. The production server needs a successful build. Check the page in a browser, including a hard refresh. Verify light and dark preferences, icon requests, keyboard navigation and console output.

- **Blank page** — The client component returns null until its mount effect runs. Check JavaScript, the browser console and failed asset loads. A successful HTTP response alone cannot verify the content.
- **Port already used** — Run `npm run dev -- --port 3001` and open port 3001.
- **Types fail but build passes** — The current configuration sets `ignoreBuildErrors: true`. Record type-check results independently.
- **Lint unavailable** — The lint script invokes ESLint, which the manifest does not declare directly. Report the gap if unavailable. Avoid relying on a global install. No automated test script is declared.
- **Install fails** — Check Node and npm versions, registry access and lockfile consistency before changing dependencies.
