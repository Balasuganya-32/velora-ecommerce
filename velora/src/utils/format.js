/**
 * Utility helpers for formatting data in Velora E-Commerce
 */

/**
 * Formats a numeric price into a USD currency string.
 * @param {number} price - Price to format
 * @returns {string} Formatted currency string
 */
export const formatPrice = (price) => {
  if (typeof price !== 'number') return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

/**
 * Truncates a string to a specified length and appends ellipsis.
 * @param {string} text - Text to truncate
 * @param {number} limit - Character limit
 * @returns {string} Truncated string
 */
export const truncateText = (text, limit = 100) => {
  if (!text || text.length <= limit) return text;
  return `${text.substring(0, limit)}...`;
};
