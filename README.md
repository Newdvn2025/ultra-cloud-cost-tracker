# Cloud Cost Tracker

A lightweight, zero-dependency Node.js utility for tracking AI / Cloud monthly credit balances, rollover caps, and recurring subscription costs.

## Quick Start

Requires Node.js >= 18.

```bash
npm test
```

## API

### `applyUsage(account, usageAmount, overageRate = 1)`
Deducts `usageAmount` from `account.credits`.
- Credits cannot drop below `0`; excess usage is billed to `overageCost` at `overageRate`.
- Negative or non-finite usage values should throw a `RangeError`.

### `rolloverMonth(account, monthlyGrant, maxRolloverCap = 50)`
Starts a new billing cycle:
- Carries over positive unused credits up to `maxRolloverCap`.
- Adds the fresh `monthlyGrant` on top of the capped rollover.
- Resets `overageCost` to `0`.

### `summarizeBilling(subscriptions)`
Aggregates active subscriptions into `{ activeCount, totalMonthlyUsd, totalAnnualUsd }`.

## TODO
- Fix edge-case bugs in `applyUsage` and `rolloverMonth`.
- Expand unit test coverage for overage billing, negative inputs, rollover caps, and inactive subscriptions.
