import { ROUTES } from '@/shared/constants';

/**
 * Reloading the page starts over from the home screen. `index.js` runs this before the router
 * reads the address. Links opened for the first time, and the back button, keep theirs.
 */
if (typeof window !== 'undefined') {
  const [entry] = window.performance.getEntriesByType('navigation');
  if (entry !== undefined && 'type' in entry && entry.type === 'reload') {
    window.history.replaceState(null, '', ROUTES.discover);
  }
}
