import { notFound } from "next/navigation";

import { FolderWorkspace } from "@/components/workspace/FolderWorkspace";
import { getFolderById } from "@/lib/data/folders";

export default async function FolderPage({
  params,
}: {
  params: Promise<{ spaceId: string }>;
}) {
  const { spaceId } = await params;
  const folder = getFolderById(spaceId);

  if (!folder) {
    notFound();
  }

  return <FolderWorkspace folder={folder} />;
}
