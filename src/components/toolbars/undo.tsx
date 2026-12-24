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
import { ArrowMoveUpLeftIcon } from "@hugeicons/core-free-icons";

type UndoToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const UndoToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  UndoToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const canUndo =
    useEditorState({
      editor,
      selector: (ctx) => ctx.editor?.can().undo() ?? false,
    }) ?? false;

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn("size-8 rounded-md!", className)}
            onClick={(e) => {
              editor?.chain().focus().undo().run();
              onClick?.(e);
            }}
            disabled={!canUndo}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon icon={ArrowMoveUpLeftIcon} size={16} strokeWidth={2} />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Undo</span>
        <span className="text-gray-11 ml-1 text-xs">(cmd + x)</span>
      </TooltipContent>
    </Tooltip>
  );
});

UndoToolbar.displayName = "UndoToolbar";

export { UndoToolbar };
