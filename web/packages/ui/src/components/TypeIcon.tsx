import type { AnnotationType } from "api/src/enums";
import type { LucideIcon } from "lucide-react";
import {
  ArrowLeftRight,
  ArrowLeftToLine,
  ArrowRightToLine,
  MessageSquareText,
  Minus,
  Video,
} from "lucide-react";

const TYPE_ICONS = {
  replace: ArrowLeftRight,
  append: ArrowRightToLine,
  insert: ArrowLeftToLine,
  remove: Minus,
  explain: MessageSquareText,
  video: Video,
} satisfies Record<AnnotationType, LucideIcon>;

export function TypeIcon({ type }: { type: AnnotationType }) {
  const Icon = TYPE_ICONS[type];
  return <Icon aria-hidden className="size-4" />;
}
