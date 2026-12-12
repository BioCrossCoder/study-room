"use client";

import { ROUTES } from "@/common/routes";
import { UiRouterProvider } from "@/contexts/UiRouterProvider";
import { authClient } from "@/infra/auth-client";
import { Toast } from "@heroui/react";
import { useRouter } from "next/navigation";
import { Sidebar } from "ui";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  const router = useRouter();
  const { data: session } = authClient.useSession();

  const signOut = () =>
    authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
          router.refresh();
        },
      },
    });

  return (
    <UiRouterProvider>
      <Toast.Provider placement="bottom" />
      <Sidebar items={ROUTES} user={session?.user ?? null} onSignOut={signOut}>
        {children}
      </Sidebar>
    </UiRouterProvider>
  );
}
