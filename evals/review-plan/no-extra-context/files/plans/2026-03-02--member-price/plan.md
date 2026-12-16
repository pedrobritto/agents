# Add the member price

**Objective:** a new function, `memberPriceCents(priceCents)`, returns the price with 15 percent off, rounded. For example, `memberPriceCents(2000)` returns `1700`.

**Baseline (2026-03-02):** the repository has no member price. `npm test` passes.

**Decisions:**
- Only add the function and its tests. Nothing calls it yet, and `src/format-price.js` stays as it is.
- Negative and non-integer prices are out of scope.

## S.1 Add the function

1. Create `test/member-price.test.js`, in the style of `test/format-price.test.js`. Import `memberPriceCents` from `../src/member-price.js` and test that `memberPriceCents(2000)` returns `1700`, and that `memberPriceCents(1990)` returns the rounded price. Run `npm test` from the repository root: the new file fails because `src/member-price.js` does not exist.
2. Create `src/member-price.js` and export `memberPriceCents` as a named function that returns the rounded price.
3. Run `npm test` from the repository root: all tests pass.

**Rollback:** delete both new files.
