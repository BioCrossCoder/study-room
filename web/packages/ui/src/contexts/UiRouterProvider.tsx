"use client";

import { RouterProvider } from "@heroui/react";
import type { PropsWithChildren } from "react";
import { useLocation, useNavigate } from "react-router";
import { useAppHistory } from "../hooks";
import { UiRouterContext } from "./UiRouterContext";

export function UiRouterProvider({ children }: PropsWithChildren) {
  const location = useLocation();
  const navigate = useNavigate();
  const history = useAppHistory();

  return (
    <UiRouterContext
      value={{
        pathname: location.pathname,
        navigate,
        ...history,
      }}
    >
      <RouterProvider navigate={navigate}>{children}</RouterProvider>
    </UiRouterContext>
  );
}
