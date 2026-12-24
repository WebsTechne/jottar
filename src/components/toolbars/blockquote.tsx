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
import { LeftToRightBlockQuoteIcon } from "@hugeicons/core-free-icons";

type BlockquoteToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const BlockquoteToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  BlockquoteToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isBlockquote, canBlockquote } = useEditorState({
    editor,
    selector: (ctx) => ({
      isBlockquote: ctx.editor?.isActive("blockquote") ?? false,
      canBlockquote:
        ctx.editor?.can().chain().focus().toggleBlockquote().run() ?? false,
    }),
  }) ?? { isBlockquote: false, canBlockquote: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isBlockquote && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleBlockquote().run();
              onClick?.(e);
            }}
            disabled={!canBlockquote}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon
            icon={LeftToRightBlockQuoteIcon}
            size={16}
            strokeWidth={2}
          />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Blockquote</span>
      </TooltipContent>
    </Tooltip>
  );
});

BlockquoteToolbar.displayName = "BlockquoteToolbar";

export { BlockquoteToolbar };
