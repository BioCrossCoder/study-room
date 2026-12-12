"use client";

import { RouterProvider } from "@heroui/react";
import { usePathname, useRouter } from "next/navigation";
import type { PropsWithChildren } from "react";
import { UiRouterContext, useAppHistory } from "ui";

export function UiRouterProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const history = useAppHistory();

  return (
    <UiRouterContext
      value={{
        pathname,
        navigate: router.push,
        ...history,
      }}
    >
      <RouterProvider navigate={router.push}>{children}</RouterProvider>
    </UiRouterContext>
  );
}
