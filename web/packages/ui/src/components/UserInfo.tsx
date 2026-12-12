import { Avatar, Button, Label } from "@heroui/react";
import { LogOut } from "lucide-react";

export type User = {
  name?: string | null;
  email?: string | null;
  image?: string | null;
};

export function UserInfo({
  user,
  onSignOut,
}: {
  user: User | null;
  onSignOut: () => void;
}) {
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
        onPress={onSignOut}
      >
        <LogOut />
      </Button>
    </div>
  );
}
