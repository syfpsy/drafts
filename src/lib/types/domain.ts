import { z } from "zod";

export type Id = string;

export type JsonPrimitive = string | number | boolean | null;
export type JsonValue = JsonPrimitive | JsonObject | JsonValue[];
export type JsonObject = { [key: string]: JsonValue };

export type TiptapDocument = {
  type: "doc";
  content?: JsonObject[];
};

export type User = {
  id: Id;
  name: string;
  email: string;
  avatarUrl?: string;
};

export type Workspace = {
  id: Id;
  name: string;
  slug: string;
  ownerId: Id;
  plan: "starter" | "studio" | "pro";
};

export type Space = {
  id: Id;
  workspaceId: Id;
  name: string;
  icon: string;
  color: string;
  description: string;
  sortOrder: number;
};

export type Document = {
  id: Id;
  workspaceId: Id;
  spaceId: Id;
  parentId: Id | null;
  title: string;
  icon: string;
  coverUrl: string;
  excerpt: string;
  contentJson: TiptapDocument;
  isFavorite: boolean;
  isPublished: boolean;
  publicSlug: string | null;
  updatedAt: string;
  createdAt: string;
};

export type Share = {
  id: Id;
  documentId: Id;
  slug: string;
  visibility: "public" | "private-link";
  createdAt: string;
};

export const documentSchema = z.object({
  id: z.string(),
  workspaceId: z.string(),
  spaceId: z.string(),
  parentId: z.string().nullable(),
  title: z.string().min(1),
  icon: z.string().min(1),
  coverUrl: z.string(),
  excerpt: z.string(),
  contentJson: z.custom<TiptapDocument>(),
  isFavorite: z.boolean(),
  isPublished: z.boolean(),
  publicSlug: z.string().nullable(),
  updatedAt: z.string(),
  createdAt: z.string(),
}) satisfies z.ZodType<Document>;
