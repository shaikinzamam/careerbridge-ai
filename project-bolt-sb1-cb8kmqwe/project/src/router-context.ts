import { createContext } from 'react';

interface RouteCtx {
  path: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouteCtx>({ path: '/', navigate: () => {} });

export function currentPath() {
  const h = window.location.hash.replace(/^#/, '');
  return h || '/';
}
