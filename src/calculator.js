/**
 * AI & Cloud Credit and Subscription Cost Tracker
 */

/**
 * Deducts credit usage from an account.
 *
 * Expected behavior:
 * - Throws RangeError if usageAmount is negative or not a finite number.
 * - Credits should never drop below 0.
 * - Any usage exceeding available credits should be billed to `overageCost`
 *   using `overageRate` (USD per credit, default 1.0).
 *
 * @param {{ credits: number, overageCost?: number }} account
 * @param {number} usageAmount
 * @param {number} [overageRate=1]
 * @returns {{ credits: number, overageCost: number }}
 */
export function applyUsage(account, usageAmount, overageRate = 1) {
  const currentOverage = account.overageCost ?? 0;

  // BUG 1: Does not validate negative usageAmount, and allows credits to go negative
  // instead of clamping credits to 0 and recording overageCost.
  const remainingCredits = account.credits - usageAmount;

  return {
    credits: Number(remainingCredits.toFixed(2)),
    overageCost: Number(currentOverage.toFixed(2)),
  };
}

/**
 * Rolls over unused credits at the end of a billing cycle and adds the new monthly grant.
 *
 * Expected behavior:
 * - Only positive unused credits can roll over, capped at `maxRolloverCap`.
 * - The new `monthlyGrant` is then added on top of the capped rollover amount.
 * - `overageCost` resets to 0 for the new billing cycle.
 *
 * @param {{ credits: number, overageCost?: number }} account
 * @param {number} monthlyGrant
 * @param {number} [maxRolloverCap=50]
 * @returns {{ credits: number, overageCost: number }}
 */
export function rolloverMonth(account, monthlyGrant, maxRolloverCap = 50) {
  // BUG 2: Caps the combined total (unused + monthlyGrant) instead of capping
  // only the rolled-over unused credits before adding monthlyGrant.
  const combined = account.credits + monthlyGrant;
  const nextCredits = Math.min(combined, maxRolloverCap);

  return {
    credits: Number(nextCredits.toFixed(2)),
    overageCost: 0,
  };
}

/**
 * Summarizes active recurring AI/cloud subscriptions.
 *
 * @param {Array<{ name: string, monthlyUsd: number, active: boolean }>} subscriptions
 * @returns {{ activeCount: number, totalMonthlyUsd: number, totalAnnualUsd: number }}
 */
export function summarizeBilling(subscriptions) {
  const activeSubs = subscriptions.filter((sub) => sub.active);
  const totalMonthly = activeSubs.reduce((sum, sub) => sum + sub.monthlyUsd, 0);

  return {
    activeCount: activeSubs.length,
    totalMonthlyUsd: Number(totalMonthly.toFixed(2)),
    totalAnnualUsd: Number((totalMonthly * 12).toFixed(2)),
  };
}
