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
import { TextBoldIcon } from "@hugeicons/core-free-icons";

type BoldToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const BoldToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  BoldToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isBold, canBold } = useEditorState({
    editor,
    selector: (ctx) => ({
      isBold: ctx.editor?.isActive("bold") ?? false,
      canBold: ctx.editor?.can().chain().focus().toggleBold().run() ?? false,
    }),
  }) ?? { isBold: false, canBold: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isBold && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleBold().run();
              onClick?.(e);
            }}
            disabled={!canBold}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon icon={TextBoldIcon} size={18} strokeWidth={3} />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Bold</span>
        <span className="text-gray-11 ml-1 text-xs">(cmd + b)</span>
      </TooltipContent>
    </Tooltip>
  );
});

BoldToolbar.displayName = "BoldToolbar";

export { BoldToolbar };
