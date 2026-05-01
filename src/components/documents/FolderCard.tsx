"use client";

import { ItemCard } from "@heroui-pro/react/item-card";
import Link from "next/link";

import { IconView } from "@/components/shared/icon-map";
import { getDocumentsBySpace } from "@/lib/data/documents";
import type { Space } from "@/lib/types/domain";

type FolderCardProps = {
  folder: Space;
};

export function FolderCard({ folder }: FolderCardProps) {
  const pageCount = getDocumentsBySpace(folder.id).length;

  return (
    <Link href={`/app/space/${folder.id}`} className="block no-underline">
      <ItemCard variant="outline" className="min-h-20">
        <ItemCard.Icon>
          <IconView name={folder.icon} className="size-5" />
        </ItemCard.Icon>
        <ItemCard.Content>
          <ItemCard.Title>{folder.name}</ItemCard.Title>
          <ItemCard.Description>{folder.description}</ItemCard.Description>
        </ItemCard.Content>
        <ItemCard.Action>
          <span className="text-xs tabular-nums text-muted">
            {pageCount} pages
          </span>
        </ItemCard.Action>
      </ItemCard>
    </Link>
  );
}
