# Cap the cart discount

**Objective:** `cartTotalCents` never takes more than 50 percent off. A higher `discountPercent` counts as 50. Discounts from 0 to 50 give the same total as today.

**Baseline (2026-03-02):** `cartTotalCents(subtotalCents, discountPercent)` in `src/cart-total.js` applies any discount, so `cartTotalCents(2000, 80)` returns `400`. `npm test` passes.

**Decisions:**
- Do not throw for a discount above 50, because old coupons still carry higher values.
- Do not change `src/cart-view.js`. It calls `cartTotalCents`, so it gets the cap without changes.
- Negative and non-numeric discounts are out of scope.

## S.1 Cap the discount

1. In the existing `test/cart-total.test.js`, add a test named `caps the discount at 50 percent` that expects `cartTotalCents(2000, 80)` to equal `1000`. Run `npm test` from the repository root: only the new test fails.
2. In `src/cart-total.js`, change the returned value from `Math.round(subtotalCents * (100 - discountPercent) / 100)` to `Math.round(subtotalCents * (100 - Math.min(discountPercent, 50)) / 100)`.
3. Run `npm run check` from the repository root: all tests pass.

**Rollback:** revert both files.
