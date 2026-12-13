"use client";

import type { BusinessObject } from "@/models/types";
import { Button } from "@heroui/react";
import { Eye } from "lucide-react";
import { useRouter } from "next/navigation";

export function ViewButton({
  resource,
  id,
}: {
  resource: BusinessObject;
  id: string;
}) {
  const router = useRouter();
  return (
    <Button
      isIconOnly
      size="sm"
      variant="ghost"
      className="bg-surface-secondary hover:bg-surface-tertiary size-8"
      aria-label="View details"
      onPress={() => router.push(`/${resource}/${id}`)}
    >
      <Eye />
    </Button>
  );
}
