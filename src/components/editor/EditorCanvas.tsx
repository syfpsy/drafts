"use client";

import { Button } from "@heroui/react";
import CharacterCount from "@tiptap/extension-character-count";
import CodeBlock from "@tiptap/extension-code-block";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import Typography from "@tiptap/extension-typography";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import { BubbleMenu } from "@tiptap/react/menus";
import StarterKit from "@tiptap/starter-kit";
import { useEffect, useState } from "react";

import { SlashCommandMenu } from "@/components/editor/SlashCommandMenu";
import { IconView } from "@/components/shared/icon-map";
import type { TiptapDocument } from "@/lib/types/domain";

type EditorCanvasProps = {
  documentId: string;
  content: TiptapDocument;
  onDebouncedSave?: (json: TiptapDocument) => void;
};

export function EditorCanvas({
  documentId,
  content,
  onDebouncedSave,
}: EditorCanvasProps) {
  const [slashOpen, setSlashOpen] = useState(false);
  const [characters, setCharacters] = useState(0);
  const editor = useEditor(
    {
      immediatelyRender: false,
      extensions: [
        StarterKit.configure({
          codeBlock: false,
        }),
        Placeholder.configure({
          placeholder:
            "Write, type / for blocks, or shape this page into a project memory...",
        }),
        TaskList,
        TaskItem.configure({
          nested: true,
        }),
        Image.configure({
          HTMLAttributes: {
            class: "my-6 w-full rounded-[calc(var(--radius)*2)] object-cover",
          },
        }),
        Link.configure({
          openOnClick: false,
          HTMLAttributes: {
            class: "text-accent no-underline",
          },
        }),
        CodeBlock.configure({
          HTMLAttributes: {
            class:
              "rounded-[calc(var(--radius)*2)] bg-foreground p-5 text-background",
          },
        }),
        Typography,
        Underline,
        Highlight,
        CharacterCount.configure({
          limit: 40_000,
        }),
      ],
      content,
      editorProps: {
        attributes: {
          class: "nxyz-editor-content",
          "data-document-id": documentId,
        },
      },
      onUpdate: ({ editor }) => {
        setCharacters(editor.storage.characterCount.characters());
      },
    },
    [documentId],
  );

  useEffect(() => {
    if (!editor || !onDebouncedSave) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const handleUpdate = () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      timeoutId = setTimeout(() => {
        onDebouncedSave(editor.getJSON() as TiptapDocument);
      }, 550);
    };

    editor.on("update", handleUpdate);
    return () => {
      editor.off("update", handleUpdate);
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [editor, onDebouncedSave]);

  return (
    <div
      className="relative"
      onKeyDownCapture={(event) => {
        if (event.key === "/") {
          setSlashOpen(true);
        }
        if (event.key === "Escape") {
          setSlashOpen(false);
        }
      }}
    >
      {editor ? (
        <BubbleMenu
          editor={editor}
          className="flex items-center gap-1 rounded-[calc(var(--radius)*2)] bg-overlay p-1 shadow-overlay"
        >
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            aria-label="Bold"
            onPress={() => editor.chain().focus().toggleBold().run()}
          >
            <IconView name="Bold" className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            aria-label="Italic"
            onPress={() => editor.chain().focus().toggleItalic().run()}
          >
            <IconView name="Italic" className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            isIconOnly
            aria-label="Highlight"
            onPress={() => editor.chain().focus().toggleHighlight().run()}
          >
            <IconView name="Palette" className="size-4" />
          </Button>
        </BubbleMenu>
      ) : null}

      <SlashCommandMenu
        editor={editor}
        isOpen={slashOpen}
        onClose={() => setSlashOpen(false)}
      />

      <EditorContent editor={editor} />

      <div className="mt-8 flex items-center justify-end text-xs text-muted">
        <span>{characters.toLocaleString()} chars</span>
      </div>
    </div>
  );
}
