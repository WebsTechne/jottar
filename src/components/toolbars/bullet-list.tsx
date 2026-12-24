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
import { LeftToRightListBulletIcon } from "@hugeicons/core-free-icons";

type BulletListToolbarProps = {
  editor: Editor | null;
} & React.ComponentPropsWithoutRef<typeof Button>;

const BulletListToolbar = React.forwardRef<
  React.ComponentRef<typeof Button>,
  BulletListToolbarProps
>(({ className, editor, onClick, children, ...props }, ref) => {
  // Subscribe to editor state changes:
  const { isBulletList, canBulletList } = useEditorState({
    editor,
    selector: (ctx) => ({
      isBulletList: ctx.editor?.isActive("bulletList") ?? false,
      canBulletList:
        ctx.editor?.can().chain().focus().toggleBulletList().run() ?? false,
    }),
  }) ?? { isBulletList: false, canBulletList: false };

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className={cn(
              "size-8 rounded-md!",
              isBulletList && "bg-accent! text-accent-foreground active",
              className,
            )}
            onClick={(e) => {
              editor?.chain().focus().toggleBulletList().run();
              onClick?.(e);
            }}
            disabled={!canBulletList}
            ref={ref}
            {...props}
          />
        }
      >
        {children || (
          <HugeiconsIcon
            icon={LeftToRightListBulletIcon}
            size={16}
            strokeWidth={2}
          />
        )}
      </TooltipTrigger>
      <TooltipContent>
        <span>Bullet list</span>
      </TooltipContent>
    </Tooltip>
  );
});

BulletListToolbar.displayName = "BulletListToolbar";

export { BulletListToolbar };
