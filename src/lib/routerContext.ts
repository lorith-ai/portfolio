import { createContext, useContext } from "react";

export interface RouterState {
  path: string;
  hash: string;
  navigate: (to: string) => void;
}

export const RouterContext = createContext<RouterState | null>(null);

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used inside RouterProvider");
  return ctx;
}
