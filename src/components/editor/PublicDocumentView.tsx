"use client";

import { Avatar, Chip } from "@heroui/react";
import Link from "next/link";

import { RichTextRenderer } from "@/components/editor/RichTextRenderer";
import { IconView } from "@/components/shared/icon-map";
import { getDocumentSpace } from "@/lib/data/documents";
import { getWorkspace } from "@/lib/data/workspace";
import type { Document } from "@/lib/types/domain";
import { formatShortDate } from "@/lib/utils/format";

type PublicDocumentViewProps = {
  document: Document;
};

export function PublicDocumentView({ document }: PublicDocumentViewProps) {
  const workspace = getWorkspace();
  const space = getDocumentSpace(document);

  return (
    <main className="min-h-screen bg-background px-4 py-8">
      <article className="mx-auto max-w-3xl">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar size="sm" className="bg-default text-foreground">
              <Avatar.Fallback>nx</Avatar.Fallback>
            </Avatar>
            <div>
              <p className="text-sm font-semibold text-foreground">
                {workspace.name}
              </p>
              <p className="text-xs text-muted">
                Published {formatShortDate(document.updatedAt)}
              </p>
            </div>
          </div>
          {space ? (
            <Chip size="sm" variant="soft" color="default">
              <Chip.Label>{space.name}</Chip.Label>
            </Chip>
          ) : null}
        </div>

        <div className="mt-8 rounded-[calc(var(--radius)*2)] border border-border bg-surface px-6 py-9 shadow-surface md:px-10">
          <span className="mb-7 flex size-11 items-center justify-center rounded-[calc(var(--radius)*2)] bg-default text-foreground">
            <IconView name={document.icon} className="size-5" />
          </span>
          <h1 className="text-3xl font-semibold tracking-normal text-foreground md:text-4xl">
            {document.title}
          </h1>
          <p className="mt-4 text-base leading-7 text-muted">
            {document.excerpt}
          </p>
          <div className="mt-10">
            <RichTextRenderer content={document.contentJson} />
          </div>
        </div>

        <footer className="mt-6 flex flex-col items-start justify-between gap-4 rounded-[calc(var(--radius)*2)] border border-border bg-surface px-6 py-5 shadow-surface sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Built with nxyz Craft OS
            </p>
            <p className="text-sm text-muted">
              A document workspace for project memory and publishable work.
            </p>
          </div>
          <Link
            href="/app"
            className="rounded-[var(--field-radius)] bg-accent px-3 py-2 text-sm font-medium text-accent-foreground no-underline"
          >
            Open workspace
          </Link>
        </footer>
      </article>
    </main>
  );
}
