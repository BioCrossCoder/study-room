import { ROUTES } from "@/common/routes";
import { requireSession } from "@/infra/auth";
import { use } from "react";
import { RouteCard } from "./components/RouteCard";

export default function Home() {
  use(requireSession());
  return (
    <main className="flex min-h-dvh items-center justify-center p-4">
      <div className="flex w-full max-w-8xl flex-col gap-6">
        <header className="flex flex-col gap-1">
          <h1 className="text-xl font-semibold">Study Room</h1>
          <p className="text-muted text-sm">
            Pick a section to manage your knowledge.
          </p>
        </header>
        <nav aria-label="Dashboard navigation">
          <ul className="-m-1.5 flex flex-wrap">
            {ROUTES.map((item) => (
              <li
                key={item.href}
                className="p-1.5 max-xs:w-full w-1/2 lg:w-1/3 xl:w-1/4 2xl:w-1/5"
              >
                <RouteCard {...item} />
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
