"use client";

import { EditorContent, Extension, useEditor } from "@tiptap/react";
import { extensions } from "../../notes/[id]/page.client";
import { type SharedNote } from "./page";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft02Icon,
  Download01FreeIcons,
  InfoFreeIcons,
  LockKeyholeFreeIcons,
  MoreVerticalIcon,
} from "@hugeicons/core-free-icons";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Editor } from "@/components/editor";
import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

function SharedNoteClient({ note }: { note: SharedNote }) {
  const router = useRouter();

  // const Editor = dynamic(
  //   () => import("@/components/editor").then((mod) => mod.Editor),
  //   {
  //     ssr: false,
  //     loading: () => <div className="bg-background min-h-72 cursor-text" />,
  //   },
  // );

  const editor = useEditor({
    extensions: extensions as Extension[],
    content: JSON.parse(note.content), // Initial content is set in useEffect
    immediatelyRender: false,
    editable: false,
  });

  const user = note.user;
  const initials = user.name ? user.name.charAt(0).toUpperCase() : "U";

  return (
    <>
      <header className="bg-background sticky top-0 z-1000 flex h-12 items-center justify-between gap-1 border-b px-1 py-2">
        <section className="flex-start min-w-0 flex-1 gap-1">
          <Button variant="ghost" size="icon-sm" onClick={() => router.back()}>
            <HugeiconsIcon
              icon={ArrowLeft02Icon}
              size={24}
              // strokeWidth={2}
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
                {user.image && (
                  <AvatarImage src={user.image} alt={user.name ?? ""} />
                )}
                <AvatarFallback>{initials}</AvatarFallback>
              </Avatar>
              <span className="mr-1 text-sm not-md:hidden">
                Shared by <b>{note.user.displayUsername}</b>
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

          <DropdownMenu>
            <DropdownMenuTrigger
              render={<Button size="icon-sm" variant="ghost" />}
            >
              <HugeiconsIcon
                icon={MoreVerticalIcon}
                size={24}
                strokeWidth={1.5}
                className="size-6!"
              />
            </DropdownMenuTrigger>
          </DropdownMenu>
        </section>
      </header>

      {/*<Editor editor={editor} />*/}
      <EditorContent
        editor={editor}
        className="prose dark:prose-invert max-w-none"
        contentEditable={false}
      />
    </>
  );
}

export { SharedNoteClient };
