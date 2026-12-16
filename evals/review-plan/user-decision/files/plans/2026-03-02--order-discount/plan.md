# Add a discount to the order total

**Objective:** `orderTotalCents` accepts a fixed discount in cents and subtracts it before tax is added. Calls without a discount give the same total as today.

**Baseline (2026-03-02):** `orderTotalCents(subtotalCents, taxPercent)` in `src/order-total.js` returns `Math.round(subtotalCents * (100 + taxPercent) / 100)`. Nothing else in the repository calls it. `npm test` passes.

**Decisions:**
- The discount is a third parameter, `discountCents`, with a default of `0`.
- Discounts that are negative, or larger than the order, are out of scope.

## S.1 Subtract the discount

1. In the existing `test/order-total.test.js`, add a test named `subtracts the discount` that expects `orderTotalCents(2000, 10, 500)` to equal `1700`. Run `npm test` from the repository root: only the new test fails.
2. In `src/order-total.js`, add the parameter and return `Math.round(subtotalCents * (100 + taxPercent) / 100) - discountCents`.
3. Run `npm test` from the repository root: all tests pass.

**Rollback:** revert both files.
