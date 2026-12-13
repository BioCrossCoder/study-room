"use client";

import { RouterProvider } from "@heroui/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { PropsWithChildren } from "react";
import { UiRouterContext, useAppHistory } from "ui";

export function UiRouterProvider({ children }: PropsWithChildren) {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams();
  const history = useAppHistory();

  return (
    <UiRouterContext
      value={{
        pathname,
        search,
        navigate: router.push,
        ...history,
      }}
    >
      <RouterProvider navigate={router.push}>{children}</RouterProvider>
    </UiRouterContext>
  );
}
