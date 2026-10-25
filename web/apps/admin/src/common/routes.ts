import {
  Bookmark,
  Files,
  Library,
  MessageSquareText,
  NotebookText,
  type LucideIcon,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export const ROUTES: readonly NavItem[] = [
  {
    href: "/library",
    label: "Library",
    description: "Browse collections and their resources.",
    icon: Library,
  },
  {
    href: "/resource",
    label: "Resource",
    description: "Review saved resources and their metadata.",
    icon: Files,
  },
  {
    href: "/bookmark",
    label: "Bookmark",
    description: "Inspect reading positions saved by the extension.",
    icon: Bookmark,
  },
  {
    href: "/annotation",
    label: "Annotation",
    description: "Manage highlights and notes.",
    icon: MessageSquareText,
  },
  {
    href: "/summary",
    label: "Summary",
    description: "Read generated summaries for each page.",
    icon: NotebookText,
  },
];
