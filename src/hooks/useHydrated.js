import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// false pendant l'hydratation : le HTML généré au build ne connaît pas les paramètres d'URL.
export const useHydrated = () => useSyncExternalStore(subscribe, () => true, () => false);
