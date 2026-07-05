import { useContext } from 'react';
import { AppContext } from '../context/AppContext';

/**
 * Custom hook to consume the AppContext easily.
 * @returns {object} AppContext value
 */
export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
