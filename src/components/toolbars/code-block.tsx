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
import { SourceCodeIcon } from "@hugeicons/core-free-icons";

type CodeBlockToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const CodeBlockToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  CodeBlockToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isCodeBlock, canCodeBlock } = useEditorState({
    editor,
    selector: (ctx) => ({
      isCodeBlock: ctx.editor?.isActive("codeBlock") ?? false,
      canCodeBlock:
        ctx.editor?.can().chain().focus().toggleCodeBlock().run() ?? false,
    }),
  }) ?? { isCodeBlock: false, canCodeBlock: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isCodeBlock && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleCodeBlock().run();
              onClick?.(e);
            }}
            disabled={!canCodeBlock}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon icon={SourceCodeIcon} size={16} strokeWidth={2} />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Code Block</span>
      </TooltipContent>
    </Tooltip>
  );
});

CodeBlockToolbar.displayName = "CodeBlockToolbar";

export { CodeBlockToolbar };
