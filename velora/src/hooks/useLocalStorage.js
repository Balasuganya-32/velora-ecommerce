import { useState, useEffect } from 'react';

/**
 * Custom React hook to sync state with localStorage.
 * @param {string} key - LocalStorage key
 * @param {any} initialValue - Initial state value
 * @returns {[any, Function]} State and setter function
 */
export const useLocalStorage = (key, initialValue) => {
  // Retrieve stored value or fall back to initialValue
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Sync changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  }, [key, value]);

  return [value, setValue];
};
