"use client";

import { createContext } from "react";

type UiRouter = {
  pathname: string;
  search: URLSearchParams;
  navigate: (href: string) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  back: () => void;
  forward: () => void;
};

export const UiRouterContext = createContext<UiRouter | null>(null);
