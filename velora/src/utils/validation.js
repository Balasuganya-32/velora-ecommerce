/**
 * Validation utilities for forms.
 */

/**
 * Validates email format using a standard regular expression.
 * @param {string} email - The email input value.
 * @returns {boolean} True if format is valid, otherwise false.
 */
export const validateEmail = (email) => {
  if (!email) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validates password length.
 * @param {string} password - The password input value.
 * @param {number} [minLength=6] - Minimum password characters.
 * @returns {boolean} True if password meets minimum length, otherwise false.
 */
export const validatePassword = (password, minLength = 6) => {
  if (!password) return false;
  return password.length >= minLength;
};

/**
 * Validates full name.
 * @param {string} name - The name input value.
 * @returns {boolean} True if name is valid, otherwise false.
 */
export const validateName = (name) => {
  if (!name) return false;
  return name.trim().length >= 2;
};

/**
 * Validates phone number format.
 * @param {string} phone - The phone input value.
 * @returns {boolean} True if phone format is valid, otherwise false.
 */
export const validatePhone = (phone) => {
  if (!phone) return false;
  // Basic check: only digits, spaces, hyphens, plus and parentheses, at least 7 chars
  const cleanPhone = phone.replace(/[\s\-\(\)\+]/g, '');
  return cleanPhone.length >= 7 && /^\d+$/.test(cleanPhone);
};
