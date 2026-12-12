"use client";

import { useAppHistory } from "@/hooks/useAppHistory";
import { RouterProvider } from "@heroui/react";
import { usePathname, useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { UiRouterContext } from "ui";

export function UiRouterProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const history = useAppHistory();

  return (
    <UiRouterContext
      value={{
        pathname,
        navigate: router.push,
        canGoBack: history.canGoBack,
        canGoForward: history.canGoForward,
        back: history.back,
        forward: history.forward,
      }}
    >
      <RouterProvider navigate={router.push}>{children}</RouterProvider>
    </UiRouterContext>
  );
}
