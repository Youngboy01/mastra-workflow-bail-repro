# Mastra workflow bail reproduction

With Node 24.19.0 and npm 12.2.1 on Windows 11, run

```sh
npm ci --ignore-scripts --no-audit --no-fund
node repro.mjs
```

The gate calls `bail('rejected')`. All three runs should return `rejected` and skip shipping.
On `@mastra/core@1.91.0`, only the sequential run does.

```text
then rejected
parallel shipped
branch shipped
```

Only the shipping step returns `shipped`. No external service is called.
