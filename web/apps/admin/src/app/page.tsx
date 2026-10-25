import { LoginCard } from "@/components/LoginCard";
import { requireAnonymous } from "@/infra/session";

export default async function Home() {
  await requireAnonymous();
  return <LoginCard />;
}
