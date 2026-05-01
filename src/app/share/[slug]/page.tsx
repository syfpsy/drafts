import { notFound } from "next/navigation";

import { PublicDocumentView } from "@/components/editor/PublicDocumentView";
import { getPublishedDocumentBySlug } from "@/lib/data/documents";

export default async function SharePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const document = getPublishedDocumentBySlug(slug);

  if (!document) {
    notFound();
  }

  return <PublicDocumentView document={document} />;
}
