"use client";

import { EditorContent, Extension, useEditor } from "@tiptap/react";
import { extensions } from "@/app/(notes)/notes/[id]/page.client";
import { type SharedNote } from "./page";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  Calendar04Icon,
  CopyIcon,
  Download01FreeIcons,
  File01Icon,
  LockKeyholeFreeIcons,
  LockKeyholeIcon,
  MonitorIcon,
  Moon02Icon,
  MoreHorizontalIcon,
  Sun03Icon,
  User02Icon,
} from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import { getNoteStats, NoteStats } from "@/lib/helpers/note-stats";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useIsMobile } from "@/hooks/use-mobile";
import { useState } from "react";
import {
  Drawer,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { getAgoLabel } from "@/lib/helpers/format-date-time";

function Content({
  anonymous,
  canCopy,
  initials,
  note,
  stats,
}: {
  anonymous: boolean;
  canCopy: boolean;
  initials: string;
  note: SharedNote;
  stats: NoteStats;
}) {
  const { theme, setTheme } = useTheme();

  const { user } = note;

  const lastUpdated = getAgoLabel(note.updatedAt);

  return (
    <section className="flex-col gap-3">
      <div className="flex-start gap-1">
        <Avatar className="size-6">
          {!anonymous && user?.image && (
            <AvatarImage src={user.image} alt={user.displayUsername ?? ""} />
          )}
          <AvatarFallback>
            {anonymous ? (
              <HugeiconsIcon icon={User02Icon} size={17} strokeWidth={2} />
            ) : (
              initials
            )}
          </AvatarFallback>
        </Avatar>
        {anonymous ? (
          <span>Shared anonymously</span>
        ) : (
          <span>Shared by {note.user?.displayUsername ?? "Unknown"}</span>
        )}
      </div>

      <Separator />

      <div
        className={cn(
          "text-muted-foreground flex-col gap-1 text-sm",
          "[&>div]:flex [&>div]:items-center [&>div]:space-x-1",
        )}
      >
        <div>
          <HugeiconsIcon icon={Calendar04Icon} size={16} />
          <span>Last updated {lastUpdated}</span>
        </div>

        <div>
          <HugeiconsIcon icon={File01Icon} size={16} />
          <span>{stats.summary}</span>
        </div>

        <div>
          <HugeiconsIcon
            icon={canCopy ? CopyIcon : LockKeyholeIcon}
            size={16}
          />
          <span>
            {canCopy
              ? "You can save your own editable copy"
              : "Read-only. The owner hasn't allowed saving copies."}
          </span>
        </div>
      </div>

      <Separator />

      <div className="sm:flex-between text-muted-foreground gap-1 text-sm not-sm:flex-col">
        <span>Theme</span>
        <div className="bg-card flex gap-0.5 rounded-lg p-0.5 not-dark:border [&>button]:rounded-md not-sm:[&>button]:flex-1">
          {/* switch to light */}
          <Button
            size="sm"
            variant={theme === "light" ? "outline" : "ghost"}
            onClick={() => setTheme("light")}
          >
            <HugeiconsIcon icon={Sun03Icon} />
            Light
          </Button>

          {/* switch to dark */}
          <Button
            size="sm"
            variant={theme === "dark" ? "outline" : "ghost"}
            onClick={() => setTheme("dark")}
          >
            <HugeiconsIcon icon={Moon02Icon} />
            Dark
          </Button>

          {/* switch to system */}
          <Button
            size="sm"
            variant={theme === "system" ? "outline" : "ghost"}
            onClick={() => setTheme("system")}
          >
            <HugeiconsIcon icon={MonitorIcon} />
            System
          </Button>
        </div>
      </div>
    </section>
  );
}

function Details({
  open,
  onOpenChange,
  anonymous,
  canCopy,
  initials,
  note,
  stats,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  anonymous: boolean;
  canCopy: boolean;
  initials: string;
  note: SharedNote;
  stats: NoteStats;
}) {
  const isMobile = useIsMobile();

  if (isMobile)
    return (
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="pb-4!">
          <DrawerHeader>
            <DrawerTitle>{note.title}</DrawerTitle>
          </DrawerHeader>

          <Content
            anonymous={anonymous}
            canCopy={canCopy}
            initials={initials}
            note={note}
            stats={stats}
          />

          <DrawerFooter className="flex-col! px-0!">
            <Button
              variant="outline"
              className="w-full rounded-md"
              disabled={!note.allowCopy}
            >
              <HugeiconsIcon icon={Download01FreeIcons} /> Save to my notes
            </Button>

            <div className="text-muted-foreground text-center text-sm">
              Shared with Jottar ·{" "}
              <Link href="/new" className="underline underline-offset-2">
                Create your own notes
              </Link>
            </div>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="pb-4!">
        <DialogHeader>
          <DialogTitle>{note.title}</DialogTitle>
        </DialogHeader>

        <Content
          anonymous={anonymous}
          canCopy={canCopy}
          initials={initials}
          note={note}
          stats={stats}
        />

        <DialogFooter className="flex-col!">
          <Button
            variant="outline"
            className="w-full rounded-md"
            disabled={!note.allowCopy}
          >
            <HugeiconsIcon icon={Download01FreeIcons} /> Save to my notes
          </Button>

          <div className="text-muted-foreground text-center text-sm">
            Shared with Jottar ·{" "}
            <Link href="/new" className="underline underline-offset-2">
              Create your own notes
            </Link>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function SharedNoteClient({ note }: { note: SharedNote }) {
  const router = useRouter();

  const [open, setOpen] = useState(false);

  const editor = useEditor({
    extensions: extensions as Extension[],
    content: JSON.parse(note.content), // Initial content is set in useEffect
    immediatelyRender: false,
    editable: false,
  });

  const user = note.user;
  const initials = user?.displayUsername?.charAt(0).toUpperCase() ?? "U";

  const anonymous = note.shareLinkType === "TOKEN" ? true : false;
  const canCopy = note.allowCopy;

  const noteStats = getNoteStats(note.content);

  return (
    <>
      <header className="bg-background sticky top-0 z-1000 flex h-12 items-center justify-between gap-1 border-b px-1 py-2">
        <section className="flex-start min-w-0 flex-1 gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => router.back()}>
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={24}
              className="size-6!"
            />
          </Button>

          <div className="flex-start min-w-0 flex-1 gap-1">
            <span className="truncate text-lg font-semibold">
              {note.title ?? "Untitled Note"}
            </span>
            {!note.allowCopy && (
              <Badge variant="secondary" className="px-3">
                <HugeiconsIcon icon={LockKeyholeFreeIcons} strokeWidth={2} />
                Read-only
              </Badge>
            )}
          </div>
        </section>

        <section className="flex-between shrink-0 gap-1 md:gap-3">
          {note.shareLinkType === "USERNAME" && (
            <div className="flex-center gap-1">
              <Avatar className="size-6">
                {user?.image && (
                  <AvatarImage src={user.image} alt={user.name ?? ""} />
                )}
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className="text-muted-foreground mr-1 text-sm font-semibold not-md:hidden">
                Shared by{" "}
                <span className="text-link">
                  {note.user?.displayUsername ?? "Unknown"}
                </span>
              </span>
            </div>
          )}

          <Button
            variant="outline"
            size="sm"
            className="rounded-md not-md:hidden"
            disabled={!note.allowCopy}
          >
            <HugeiconsIcon icon={Download01FreeIcons} /> Save to my notes
          </Button>

          <Button
            size="icon-sm"
            variant="ghost"
            className="rounded-md"
            onClick={() => setOpen(true)}
          >
            <HugeiconsIcon
              icon={MoreHorizontalIcon}
              size={24}
              strokeWidth={1.5}
              className="size-6!"
            />
          </Button>
        </section>
      </header>

      <EditorContent
        editor={editor}
        className="prose dark:prose-invert max-w-none"
        contentEditable={false}
      />

      <Details
        open={open}
        onOpenChange={setOpen}
        anonymous={anonymous}
        canCopy={canCopy}
        initials={initials}
        note={note}
        stats={noteStats}
      />
    </>
  );
}

export { SharedNoteClient };
