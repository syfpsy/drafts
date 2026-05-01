"use client";

import type { Editor } from "@tiptap/react";

import { IconView } from "@/components/shared/icon-map";

type SlashCommandMenuProps = {
  editor: Editor | null;
  isOpen: boolean;
  onClose: () => void;
};

const commands = [
  {
    title: "Heading 1",
    description: "Large section title",
    icon: "Heading1",
    run: (editor: Editor) =>
      editor.chain().focus().toggleHeading({ level: 1 }).run(),
  },
  {
    title: "Heading 2",
    description: "Document section",
    icon: "Heading2",
    run: (editor: Editor) =>
      editor.chain().focus().toggleHeading({ level: 2 }).run(),
  },
  {
    title: "Bullet list",
    description: "Scannable list",
    icon: "ListUl",
    run: (editor: Editor) => editor.chain().focus().toggleBulletList().run(),
  },
  {
    title: "Numbered list",
    description: "Ordered steps",
    icon: "ListOl",
    run: (editor: Editor) => editor.chain().focus().toggleOrderedList().run(),
  },
  {
    title: "Checklist",
    description: "Track page tasks",
    icon: "ListCheck",
    run: (editor: Editor) => editor.chain().focus().toggleTaskList().run(),
  },
  {
    title: "Callout",
    description: "Emphasized note",
    icon: "Text",
    run: (editor: Editor) => editor.chain().focus().toggleBlockquote().run(),
  },
  {
    title: "Code block",
    description: "Technical note or snippet",
    icon: "TerminalSquare",
    run: (editor: Editor) => editor.chain().focus().setCodeBlock().run(),
  },
  {
    title: "Divider",
    description: "Separate sections",
    icon: "MoreHorizontal",
    run: (editor: Editor) => editor.chain().focus().setHorizontalRule().run(),
  },
  {
    title: "Image placeholder",
    description: "Upload-ready block",
    icon: "Picture",
    run: (editor: Editor) =>
      editor
        .chain()
        .focus()
        .setImage({
          src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=80",
          alt: "Workspace image placeholder",
        })
        .run(),
  },
  {
    title: "Page card",
    description: "Page-like reference",
    icon: "Folder",
    run: (editor: Editor) =>
      editor
        .chain()
        .focus()
        .insertContent({
          type: "blockquote",
          content: [
            {
              type: "paragraph",
              content: [{ type: "text", text: "Nested page: Untitled" }],
            },
          ],
        })
        .run(),
  },
];

export function SlashCommandMenu({
  editor,
  isOpen,
  onClose,
}: SlashCommandMenuProps) {
  if (!isOpen || !editor) {
    return null;
  }

  return (
    <div className="absolute left-0 top-10 z-20 w-80 rounded-[calc(var(--radius)*2)] border border-border bg-overlay p-2 shadow-overlay">
      <div className="max-h-96 overflow-y-auto">
        {commands.map((command) => (
          <button
            key={command.title}
            type="button"
            className="flex w-full items-start gap-3 rounded-[calc(var(--radius)*2)] px-3 py-3 text-left hover:bg-surface-secondary"
            onClick={() => {
              command.run(editor);
              onClose();
            }}
          >
            <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-[calc(var(--radius)*2)] bg-surface-secondary text-foreground">
              <IconView name={command.icon} className="size-4" />
            </span>
            <span>
              <span className="block text-sm font-medium text-foreground">
                {command.title}
              </span>
              <span className="block text-xs leading-5 text-muted">
                {command.description}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
