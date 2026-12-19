/**
 * Format a numeric dollar value as a USD currency string.
 * @param {number} amount
 * @returns {string}
 */
export function formatCurrency(amount) {
  return `$${Number(amount).toFixed(2)}`;
}
