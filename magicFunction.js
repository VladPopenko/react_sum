"use strict";

/**
 * MagicFunction that remembers the last returned value and adds it on each subsequent call.
 *
 * Behavior:
 * - Accepts any number of parameters per call.
 * - Any parameter that cannot be recognized as a finite number is treated as 0.
 * - Returns the sum of all normalized parameters plus the previously returned value.
 * - The first call uses 0 as the previous value.
 */
const MagicFunction = (() => {
  let lastReturnValue = 0;

  function normalizeToNumber(value) {
    if (typeof value === "number") {
      return Number.isFinite(value) ? value : 0;
    }

    if (typeof value === "bigint") {
      const asNumber = Number(value);
      return Number.isFinite(asNumber) ? asNumber : 0;
    }

    const coerced = Number(value);
    return Number.isFinite(coerced) ? coerced : 0;
  }

  function magic(...args) {
    const argsSum = args.reduce((sum, current) => sum + normalizeToNumber(current), 0);
    const result = argsSum + lastReturnValue;
    lastReturnValue = result;
    return result;
  }

  return magic;
})();

module.exports = MagicFunction;

