"use client";

import React from "react";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useEditorState, type Editor } from "@tiptap/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { LeftToRightListNumberIcon } from "@hugeicons/core-free-icons";

type OrderedListToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const OrderedListToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  OrderedListToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isOrderedList, canOrderedList } = useEditorState({
    editor,
    selector: (ctx) => ({
      isOrderedList: ctx.editor?.isActive("orderedList") ?? false,
      canOrderedList:
        ctx.editor?.can().chain().focus().toggleOrderedList().run() ?? false,
    }),
  }) ?? { isOrderedList: false, canOrderedList: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isOrderedList && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleOrderedList().run();
              onClick?.(e);
            }}
            disabled={!canOrderedList}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon
            icon={LeftToRightListNumberIcon}
            size={16}
            strokeWidth={2}
          />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Ordered list</span>
      </TooltipContent>
    </Tooltip>
  );
});

OrderedListToolbar.displayName = "OrderedListToolbar";

export { OrderedListToolbar };
