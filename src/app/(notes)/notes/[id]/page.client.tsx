"use client";

import { useTheme } from "next-themes";
import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { useEditor, type Extension, type JSONContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { toast } from "sonner";

import { toggleFavorite, updateNote } from "@/lib/actions/note-actions";
import { Button } from "@/components/ui/button";
import { HugeiconsIcon } from "@hugeicons/react";
import { type FolderDropdownItem } from "@/lib/fetch/get-folders";
import { type TagWithNoteTags } from "@/lib/fetch/get-tags";
import {
  ArrowLeft02Icon,
  Edit04Icon,
  Folder01Icon,
  Moon02Icon,
  MoreVerticalIcon,
  StarIcon,
  Sun03Icon,
} from "@hugeicons/core-free-icons";
import { NoteDetails } from "@/components/toolbars/note-details";
import { NoteWithNoteTags } from "./page";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

const Editor = dynamic(
  () => import("@/components/editor").then((mod) => mod.Editor),
  {
    ssr: false,
    loading: () => <div className="bg-background min-h-72 cursor-text" />,
  },
);

export const extensions = [
  StarterKit.configure({
    orderedList: {
      HTMLAttributes: {
        class: "list-decimal",
      },
    },
    bulletList: {
      HTMLAttributes: {
        class: "list-disc",
      },
    },
    code: {
      HTMLAttributes: {
        class: "bg-accent rounded-md p-1",
      },
    },
    horizontalRule: {
      HTMLAttributes: {
        class: "my-2",
      },
    },
    codeBlock: {
      HTMLAttributes: {
        class:
          "bg-primary/80 text-primary-foreground p-2 text-sm rounded-md p-1",
      },
    },
    heading: {
      levels: [1, 2, 3, 4],
      HTMLAttributes: {
        class: "tiptap-heading",
      },
    },
  }),
];

interface NotePageClientProps {
  note: NoteWithNoteTags;
  folders: FolderDropdownItem[];
  tags: TagWithNoteTags[];
}

const NotePageClient = ({ note, folders, tags }: NotePageClientProps) => {
  const [isSaving, setIsSaving] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(note.favorite);

  const folder = folders.find((f) => f.id === note.folderId);

  const { resolvedTheme: theme, setTheme } = useTheme();

  const router = useRouter();

  const editor = useEditor({
    extensions: extensions as Extension[],
    content: "", // Initial content is set in useEffect
    immediatelyRender: false,
  });

  useEffect(() => {
    if (!editor) {
      return;
    }

    let initialContent: JSONContent | string = "";
    let unsaved = false;

    const localDraftRaw = localStorage.getItem(`draft:note:${note.id}`);
    if (localDraftRaw) {
      try {
        const localDraft = JSON.parse(localDraftRaw);
        const dbUpdatedAt = new Date(note.updatedAt);
        const localLastModified = localDraft.lastModified
          ? new Date(localDraft.lastModified)
          : null;

        if (localLastModified && localLastModified > dbUpdatedAt) {
          unsaved = true;
          initialContent = localDraft.content;
        }
      } catch (e) {
        // ignore
      }
    }

    if (!initialContent) {
      try {
        initialContent = JSON.parse(note.content);
      } catch (e) {
        initialContent = note.content;
      }
    }

    editor.commands.setContent(initialContent, { emitUpdate: false });
    setHasUnsavedChanges(unsaved);
  }, [editor, note]);

  const [, setTick] = useState(0);
  const forceUpdate = useCallback(() => setTick((tick) => tick + 1), []);

  useEffect(() => {
    if (!editor) return;
    editor.on("selectionUpdate", forceUpdate);

    return () => {
      editor.off("selectionUpdate", forceUpdate);
    };
  }, [editor, forceUpdate]);

  useEffect(() => {
    if (editor) {
      const saveContent = () => {
        const localDraftRaw = localStorage.getItem(`draft:note:${note.id}`);
        const localDraft = localDraftRaw ? JSON.parse(localDraftRaw) : {};

        const newDraft = {
          ...localDraft,
          content: editor.getJSON(),
          lastModified: new Date().toISOString(),
        };

        localStorage.setItem(`draft:note:${note.id}`, JSON.stringify(newDraft));
        setHasUnsavedChanges(true);
      };
      editor.on("update", saveContent);
      return () => {
        editor.off("update", saveContent);
      };
    }
  }, [editor, note.id]);

  const handleSave = async () => {
    if (!editor) return;

    setIsSaving(true);
    try {
      const content = editor.getJSON();
      const result = await updateNote(note.id, JSON.stringify(content));

      if (result.error) {
        toast.error(result.error);
      } else if (result.data) {
        const localDraftRaw = localStorage.getItem(`draft:note:${note.id}`);
        const localDraft = localDraftRaw ? JSON.parse(localDraftRaw) : {};
        const newDraft = {
          ...localDraft,
          content,
          updatedAt: result.data.updatedAt,
        };
        delete newDraft.lastModified;
        localStorage.setItem(`draft:note:${note.id}`, JSON.stringify(newDraft));
        setHasUnsavedChanges(false);
        toast.success("Note updated!");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleFavorite = async () => {
    const previous = isFavorite;
    setIsFavorite(!previous); // optimistic

    try {
      const result = await toggleFavorite(note.id);
      if (result?.error) {
        setIsFavorite(previous);
        toast.error(result.error);
      }
    } catch {
      setIsFavorite(previous);
      toast.error("Couldn't update favorite");
    }
  };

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
            <span
              className="cursor-pointer truncate text-lg font-semibold"
              onClick={() => {
                setDetailsOpen((p) => !p);
              }}
            >
              {note.title ?? "Untitled Note"}
            </span>
            <Badge variant="secondary" className="hidden px-3 sm:inline-flex">
              <HugeiconsIcon icon={Folder01Icon} strokeWidth={2} />
              {folder?.name ?? "No folder"}
            </Badge>
          </div>
        </section>

        <section className="flex-between shrink-0 gap-1">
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

            <DropdownMenuContent>
              {/* Edit Details*/}
              <DropdownMenuItem onClick={() => setDetailsOpen((p) => !p)}>
                <HugeiconsIcon icon={Edit04Icon} className="size-4.5!" />
                Edit details
              </DropdownMenuItem>

              {/* Toggle Favorite*/}
              <DropdownMenuItem onClick={handleToggleFavorite}>
                {isFavorite ? (
                  <>
                    <HugeiconsIcon icon={StarIcon} fill="currentColor" />
                    Remove from favorites
                  </>
                ) : (
                  <>
                    <HugeiconsIcon icon={StarIcon} strokeWidth={2} />
                    Add to favorites
                  </>
                )}
              </DropdownMenuItem>

              {/* Toggle Theme */}
              <DropdownMenuItem
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              >
                {theme === "dark" ? (
                  <span className="group">
                    <HugeiconsIcon
                      icon={Sun03Icon}
                      strokeWidth={2}
                      className="size-4.5!"
                    />
                  </span>
                ) : (
                  <span className="group">
                    <HugeiconsIcon
                      icon={Moon02Icon}
                      strokeWidth={2}
                      className="size-4.5!"
                    />
                  </span>
                )}
                Toggle theme
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </section>
      </header>
      <Editor
        editor={editor}
        onSave={handleSave}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
      />

      <NoteDetails
        open={detailsOpen}
        setOpen={setDetailsOpen}
        note={note}
        folders={folders}
        tags={tags}
      />
    </>
  );
};

export default NotePageClient;
