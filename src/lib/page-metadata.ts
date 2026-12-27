// Titles and descriptions for pages with fixed text. In each page file:
//   export const metadata = pageMetadata.notes;
// Titles become "Notes · Jottar" through the template in the root layout.
import type { Metadata } from "next";

export const pageMetadata = {
  home: { title: "Home", description: "Your recent notes and folders." },
  notes: { title: "Notes", description: "All your notes in one place." },
  newNote: { title: "New note", description: "Start a new note." },
  archive: { title: "Archive", description: "Notes you've archived." },
  favorites: { title: "Favorites", description: "Your starred notes." },
  trash: { title: "Trash", description: "Deleted notes you can restore." },
  folders: {
    title: "Folders",
    description: "Organize your notes into folders.",
  },
  newFolder: {
    title: "New folder",
    description: "Create a folder for your notes.",
  },
  signIn: {
    title: "Sign in",
    description: "Sign in to Jottar to get to your notes.",
  },
  signUp: {
    title: "Create your account",
    description: "Join Jottar and start jotting things down.",
  },
  notFound: {
    title: "Page not found",
    description: "This page doesn't exist.",
  }, // nts: Haven't set up notFound page or metadata yet.

  // Welcome inherits the title, description and social card from the root
  // layout. The canonical tag stops /welcome?returnTo=... from being indexed.
  welcome: { alternates: { canonical: "/welcome" } },
} satisfies Record<string, Metadata>;
