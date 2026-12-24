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
import { CodeSimpleIcon } from "@hugeicons/core-free-icons";

type CodeToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const CodeToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  CodeToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isCode, canCode } = useEditorState({
    editor,
    selector: (ctx) => ({
      isCode: ctx.editor?.isActive("code") ?? false,
      canCode: ctx.editor?.can().chain().focus().toggleCode().run() ?? false,
    }),
  }) ?? { isCode: false, canCode: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isCode && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleCode().run();
              onClick?.(e);
            }}
            disabled={!canCode}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon icon={CodeSimpleIcon} size={16} strokeWidth={2} />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Code</span>
      </TooltipContent>
    </Tooltip>
  );
});

CodeToolbar.displayName = "CodeToolbar";

export { CodeToolbar };
