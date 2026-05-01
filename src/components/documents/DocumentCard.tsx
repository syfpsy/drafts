"use client";

import { ItemCard } from "@heroui-pro/react/item-card";
import Link from "next/link";

import { IconView } from "@/components/shared/icon-map";
import { getDocumentSpace } from "@/lib/data/documents";
import type { Document } from "@/lib/types/domain";
import { formatRelativeDate } from "@/lib/utils/format";

type DocumentCardProps = {
  document: Document;
};

export function DocumentCard({ document }: DocumentCardProps) {
  const folder = getDocumentSpace(document);

  return (
    <Link href={`/app/doc/${document.id}`} className="block no-underline">
      <ItemCard variant="outline" className="min-h-18">
        <ItemCard.Icon>
          <IconView name={document.icon} className="size-5" />
        </ItemCard.Icon>
        <ItemCard.Content>
          <ItemCard.Title>{document.title}</ItemCard.Title>
          <ItemCard.Description>
            {folder?.name ?? "Folder"} - {document.excerpt}
          </ItemCard.Description>
        </ItemCard.Content>
        <ItemCard.Action>
          <span className="text-xs tabular-nums text-muted">
            {formatRelativeDate(document.updatedAt)}
          </span>
        </ItemCard.Action>
      </ItemCard>
    </Link>
  );
}
