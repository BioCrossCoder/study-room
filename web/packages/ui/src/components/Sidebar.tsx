"use client";

import { Breadcrumbs, Button, Label, ListBox } from "@heroui/react";
import {
  ArrowLeft,
  ArrowRight,
  PanelLeft,
  type LucideIcon,
} from "lucide-react";
import { use, useState, type PropsWithChildren } from "react";
import { UiRouterContext } from "../contexts";
import { COMPACT_MEDIA, useMediaQuery } from "../hooks";
import { UserInfo, type User } from "./UserInfo";

export function Sidebar({
  items,
  user,
  onSignOut,
  children,
}: PropsWithChildren<{
  items: readonly { href: string; label: string; icon: LucideIcon }[];
  user: User | null;
  onSignOut: () => void;
}>) {
  const router = use(UiRouterContext)!;
  const [expanded, setExpanded] = useState(true);
  const [floating, setFloating] = useState(false);
  const isCompact = useMediaQuery(COMPACT_MEDIA);
  const [prevIsCompact, setPrevIsCompact] = useState(isCompact);
  if (prevIsCompact !== isCompact) {
    setPrevIsCompact(isCompact);
    if (!isCompact) {
      setFloating(false);
    }
  }

  const segments = router.pathname.split("/").slice(1);
  const activeHref = `/${segments[0]}`;
  const crumbs = segments.map((segment, index) => {
    const href = `/${segments.slice(0, index + 1).join("/")}`;
    const route = items.find((item) => item.href === href);
    return { href, label: route?.label ?? segment };
  });

  const opened = isCompact ? floating : expanded;

  const toggle = () => {
    if (isCompact) {
      setFloating((prev) => !prev);
    } else {
      setExpanded((prev) => !prev);
    }
  };

  const navigate = (href: string) => {
    router.navigate(href);
    if (isCompact) {
      setFloating(false);
    }
  };

  return (
    <div className="h-dvh flex overflow-hidden">
      <aside
        id="sidebar"
        aria-label="Navigation"
        inert={opened ? undefined : true}
        className={[
          "border-separator bg-surface flex shrink-0 flex-col border-r px-2",
          "max-md:fixed max-md:inset-y-0 max-md:left-0 max-md:z-50 max-md:w-64 max-md:shadow-lg max-md:p-2!",
          "transition-[width] duration-200 max-md:transition-transform",
          expanded ? "w-64" : "w-0 overflow-hidden border-r-0! p-0!",
          floating ? "max-md:translate-x-0" : "max-md:-translate-x-full",
        ].join(" ")}
      >
        <UserInfo user={user} onSignOut={onSignOut} />
        <nav className="flex-1 overflow-y-auto">
          <ListBox
            aria-label="Navigation"
            selectionMode="single"
            selectedKeys={activeHref ? [activeHref] : []}
          >
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <ListBox.Item
                  key={item.href}
                  id={item.href}
                  textValue={item.label}
                  className="data-[selected=true]:bg-accent-soft group"
                  onClick={() => navigate(item.href)}
                >
                  <Icon className="text-muted group-data-[selected=true]:text-accent size-4 shrink-0" />
                  <Label className="group-data-[selected=true]:text-accent-soft-foreground">
                    {item.label}
                  </Label>
                </ListBox.Item>
              );
            })}
          </ListBox>
        </nav>
      </aside>
      <div className="relative min-w-0 flex flex-1 flex-col">
        <header className="border-separator bg-surface relative z-30 flex h-14 items-center gap-1 border-b px-3">
          <Button
            isIconOnly
            size="sm"
            variant="ghost"
            className="shrink-0"
            aria-label={opened ? "Collapse sidebar" : "Expand sidebar"}
            aria-expanded={opened}
            aria-controls="sidebar"
            onPress={toggle}
          >
            <PanelLeft />
          </Button>
          <Breadcrumbs className="max-sm:hidden">
            {crumbs.map((crumb, index) => (
              <Breadcrumbs.Item
                key={crumb.href}
                href={index === crumbs.length - 1 ? undefined : crumb.href}
              >
                {crumb.label}
              </Breadcrumbs.Item>
            ))}
          </Breadcrumbs>
          <div className="ml-auto flex shrink-0 items-center gap-1">
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              isDisabled={!router.canGoBack}
              aria-label="Go back"
              onPress={router.back}
            >
              <ArrowLeft />
            </Button>
            <Button
              isIconOnly
              size="sm"
              variant="ghost"
              isDisabled={!router.canGoForward}
              aria-label="Go forward"
              onPress={router.forward}
            >
              <ArrowRight />
            </Button>
          </div>
        </header>
        {!isCompact || !floating ? null : (
          <div
            aria-hidden="true"
            className="bg-backdrop absolute inset-x-0 top-14 bottom-0 z-20 cursor-default"
            onClick={() => setFloating(false)}
          />
        )}
        <main className="bg-background flex-1 overflow-y-auto @container">
          <div className="h-full p-3">{children}</div>
        </main>
      </div>
    </div>
  );
}
