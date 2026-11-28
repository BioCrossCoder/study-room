"use client";

import { Avatar, Button, Label } from "@heroui/react";
import { authClient } from "@/infra/auth-client";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export function UserInfo() {
  const router = useRouter();
  const { data } = authClient.useSession()
  const user = data?.user;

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
    <div className="flex items-center gap-3 p-4">
      <Avatar color="accent">
        {user?.image ? <Avatar.Image src={user.image} alt="" /> : null}
        <Avatar.Fallback>{user?.name?.[0] ?? "?"}</Avatar.Fallback>
      </Avatar>
      <div className="flex min-w-0 flex-1 flex-col">
        <Label className="truncate">{user?.name ?? "Username"}</Label>
        <span className="text-muted break-all text-xs">
          {user?.email ?? "user@example.com"}
        </span>
      </div>
      <Button
        isIconOnly
        size="sm"
        variant="ghost"
        aria-label="Sign out"
        onPress={signOut}
      >
        <LogOut />
      </Button>
    </div>
  );
}
