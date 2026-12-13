"use client";

import { Button, ListBox, Popover } from "@heroui/react";
import { Filter } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";

export function EnumSelect<T extends string>({
  label,
  options,
  value,
  renderOption,
  onSelect,
}: {
  label: string;
  options: readonly T[];
  value: T;
  renderOption?: (option: T) => ReactNode;
  onSelect: (value: T) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Popover isOpen={isOpen} onOpenChange={setIsOpen}>
      <Button
        variant="ghost"
        size="sm"
        className="text-inherit w-full! text-xs hover:bg-transparent"
      >
        {label}
        <Filter className="text-accent size-2.5" />
      </Button>
      <Popover.Content className="w-40">
        <Popover.Dialog className="flex flex-col gap-1">
          <ListBox
            aria-label={`Select ${label.toLowerCase()}`}
            selectionMode="single"
            selectedKeys={[value]}
            onSelectionChange={(keys) => {
              if (keys === "all") {
                return;
              }
              const [next] = keys;
              if (typeof next !== "string") {
                return;
              }
              onSelect(next as T);
              setIsOpen(false);
            }}
          >
            {options.map((option) => (
              <ListBox.Item
                key={option}
                id={option}
                textValue={option}
                className="pe-9"
              >
                {renderOption?.(option)}
                {option}
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}
