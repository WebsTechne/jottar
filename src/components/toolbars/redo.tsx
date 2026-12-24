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
import { ArrowMoveUpRightIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

type RedoToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const RedoToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  RedoToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const canRedo =
    useEditorState({
      editor,
      selector: (ctx) => ctx.editor?.can().redo() ?? false,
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
              editor?.chain().focus().redo().run();
              onClick?.(e);
            }}
            disabled={!canRedo}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon
            icon={ArrowMoveUpRightIcon}
            size={16}
            strokeWidth={2}
          />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Redo</span>
        <span className="text-gray-11 ml-1 text-xs">(cmd + y)</span>
      </TooltipContent>
    </Tooltip>
  );
});

RedoToolbar.displayName = "RedoToolbar";

export { RedoToolbar };
