import { requireGuest } from "@/infra/auth";
import { use } from "react";
import { LoginCard } from "./components/LoginCard";

export default function LoginPage() {
  use(requireGuest());
  return (
    <div className="flex min-h-dvh items-center justify-center p-4">
      <LoginCard />
    </div>
  );
}
