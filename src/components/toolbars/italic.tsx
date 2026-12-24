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
import { TextItalicIcon } from "@hugeicons/core-free-icons";

type ItalicToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const ItalicToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  ItalicToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isItalic, canItalic } = useEditorState({
    editor,
    selector: (ctx) => ({
      isItalic: ctx.editor?.isActive("italic") ?? false,
      canItalic:
        ctx.editor?.can().chain().focus().toggleItalic().run() ?? false,
    }),
  }) ?? { isItalic: false, canItalic: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isItalic && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleItalic().run();
              onClick?.(e);
            }}
            disabled={!canItalic}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon icon={TextItalicIcon} size={16} strokeWidth={2} />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Italic</span>
        <span className="text-gray-11 ml-1 text-xs">(cmd + i)</span>
      </TooltipContent>
    </Tooltip>
  );
});

ItalicToolbar.displayName = "ItalicToolbar";

export { ItalicToolbar };
