import type {
  Document,
  Share,
  Space,
  TiptapDocument,
  User,
  Workspace,
} from "@/lib/types/domain";

const paragraph = (text: string) => ({
  type: "paragraph",
  content: [{ type: "text", text }],
});

const heading = (level: 1 | 2 | 3, text: string) => ({
  type: "heading",
  attrs: { level },
  content: [{ type: "text", text }],
});

const bulletList = (...items: string[]) => ({
  type: "bulletList",
  content: items.map((item) => ({
    type: "listItem",
    content: [paragraph(item)],
  })),
});

const taskList = (...items: Array<[string, boolean]>) => ({
  type: "taskList",
  content: items.map(([text, checked]) => ({
    type: "taskItem",
    attrs: { checked },
    content: [paragraph(text)],
  })),
});

export const currentUser: User = {
  id: "user_001",
  name: "Seyfi Studio",
  email: "founder@nxyz.local",
};

export const workspace: Workspace = {
  id: "workspace_nxyz",
  name: "nxyz Craft OS",
  slug: "nxyz",
  ownerId: currentUser.id,
  plan: "studio",
};

export const spaces: Space[] = [
  {
    id: "space_app_ideas",
    workspaceId: workspace.id,
    name: "App Ideas",
    icon: "Sparkles",
    color: "violet",
    description: "Concepts, product sketches, prompts, and market notes.",
    sortOrder: 1,
  },
  {
    id: "space_client_work",
    workspaceId: workspace.id,
    name: "Client Work",
    icon: "BriefcaseBusiness",
    color: "amber",
    description: "Proposals, briefs, decisions, and delivery memory.",
    sortOrder: 2,
  },
  {
    id: "space_studio",
    workspaceId: workspace.id,
    name: "Studio Knowledge",
    icon: "Layers3",
    color: "emerald",
    description: "Operating system docs for the studio and reusable process.",
    sortOrder: 3,
  },
  {
    id: "space_research",
    workspaceId: workspace.id,
    name: "Research",
    icon: "Search",
    color: "sky",
    description: "Signals, references, technical notes, and synthesis.",
    sortOrder: 4,
  },
  {
    id: "space_personal",
    workspaceId: workspace.id,
    name: "Personal",
    icon: "UserRound",
    color: "rose",
    description: "Daily notes, reflection, and private planning.",
    sortOrder: 5,
  },
];

const productBriefContent: TiptapDocument = {
  type: "doc",
  content: [
    heading(2, "North Star"),
    paragraph(
      "nxyz Craft OS is a calm document workspace for people who manage many creative and technical projects at once.",
    ),
    heading(3, "Core jobs"),
    bulletList(
      "Capture ideas before they fragment across tools.",
      "Turn rough notes into specs, briefs, tasks, and publishable docs.",
      "Keep project memory close to the documents that created it.",
    ),
    {
      type: "blockquote",
      content: [
        paragraph(
          "The product should feel like a studio desk: open, fast, and structured without becoming a database maze.",
        ),
      ],
    },
    heading(3, "MVP checklist"),
    taskList(
      ["Ship a polished single-user workspace shell", true],
      ["Connect Supabase persistence behind repository interfaces", false],
      ["Add AI memory over blocks, summaries, and project scopes", false],
    ),
  ],
};

const repoMemoryContent: TiptapDocument = {
  type: "doc",
  content: [
    heading(2, "Repo Memory Template"),
    paragraph(
      "Use this page to preserve the decisions an IDE agent needs before changing a codebase.",
    ),
    heading(3, "Sections"),
    bulletList(
      "Project purpose and active constraints",
      "Local commands and verification expectations",
      "Architecture map with ownership boundaries",
      "Known risks, migrations, and blocked work",
    ),
    {
      type: "codeBlock",
      attrs: { language: "md" },
      content: [
        {
          type: "text",
          text: "## Runbook\n- npm run typecheck\n- npm run lint\n- npm run build",
        },
      ],
    },
  ],
};

export const documents: Document[] = [
  {
    id: "doc_product_brief",
    workspaceId: workspace.id,
    spaceId: "space_app_ideas",
    parentId: null,
    title: "nxyz Craft OS Product Brief",
    icon: "FileText",
    coverUrl:
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
    excerpt:
      "Product strategy, IA, and AI memory direction for the first Craft OS build.",
    contentJson: productBriefContent,
    isFavorite: true,
    isPublished: true,
    publicSlug: "nxyz-craft-os-product-brief",
    updatedAt: "2026-04-30T16:20:00.000Z",
    createdAt: "2026-04-22T09:00:00.000Z",
  },
  {
    id: "doc_repo_memory",
    workspaceId: workspace.id,
    spaceId: "space_studio",
    parentId: null,
    title: "Repo Memory Template",
    icon: "GitBranch",
    coverUrl:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&q=80",
    excerpt:
      "A repeatable knowledge format for codebases, agents, and future contributors.",
    contentJson: repoMemoryContent,
    isFavorite: true,
    isPublished: false,
    publicSlug: null,
    updatedAt: "2026-04-29T11:45:00.000Z",
    createdAt: "2026-04-18T12:00:00.000Z",
  },
  {
    id: "doc_appsumo_launch",
    workspaceId: workspace.id,
    spaceId: "space_app_ideas",
    parentId: "doc_product_brief",
    title: "AppSumo Launch Checklist",
    icon: "Rocket",
    coverUrl:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80",
    excerpt:
      "Launch assets, positioning, offer design, support plan, and follow-up loops.",
    contentJson: {
      type: "doc",
      content: [
        heading(2, "Launch Readiness"),
        taskList(
          ["Finalize landing page and offer stack", false],
          ["Prepare founder story and demo script", false],
          ["Create support macros and onboarding docs", true],
        ),
        paragraph(
          "Keep launch work tied to product proof. Each asset should answer a concrete buyer objection.",
        ),
      ],
    },
    isFavorite: false,
    isPublished: false,
    publicSlug: null,
    updatedAt: "2026-04-28T15:10:00.000Z",
    createdAt: "2026-04-19T10:30:00.000Z",
  },
  {
    id: "doc_client_proposal",
    workspaceId: workspace.id,
    spaceId: "space_client_work",
    parentId: null,
    title: "Client Proposal Template",
    icon: "Handshake",
    coverUrl:
      "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1600&q=80",
    excerpt:
      "A sharp proposal structure for outcomes, scope, pricing, and delivery rhythm.",
    contentJson: {
      type: "doc",
      content: [
        heading(2, "Proposal Structure"),
        bulletList(
          "Outcome and commercial context",
          "Scope, milestones, and decision checkpoints",
          "Risks, assumptions, and change control",
        ),
      ],
    },
    isFavorite: false,
    isPublished: true,
    publicSlug: "client-proposal-template",
    updatedAt: "2026-04-27T09:35:00.000Z",
    createdAt: "2026-04-12T09:35:00.000Z",
  },
  {
    id: "doc_ai_agent_instructions",
    workspaceId: workspace.id,
    spaceId: "space_research",
    parentId: "doc_repo_memory",
    title: "AI Agent Instructions",
    icon: "Bot",
    coverUrl:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1600&q=80",
    excerpt:
      "Operating guidelines for IDE agents, review discipline, and workspace memory.",
    contentJson: {
      type: "doc",
      content: [
        heading(2, "Agent Contract"),
        paragraph(
          "Agents should read local instructions, inspect the code first, keep changes scoped, and record concise notes.",
        ),
        taskList(
          ["Add durable memory notes after meaningful changes", false],
          ["Prefer repository patterns over invented abstractions", true],
        ),
      ],
    },
    isFavorite: true,
    isPublished: false,
    publicSlug: null,
    updatedAt: "2026-04-26T13:55:00.000Z",
    createdAt: "2026-04-11T08:20:00.000Z",
  },
  {
    id: "doc_motion_design_brief",
    workspaceId: workspace.id,
    spaceId: "space_client_work",
    parentId: null,
    title: "Motion Design Project Brief",
    icon: "Clapperboard",
    coverUrl:
      "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1600&q=80",
    excerpt:
      "Creative direction, references, timeline, review gates, and delivery checklist.",
    contentJson: {
      type: "doc",
      content: [
        heading(2, "Creative Direction"),
        paragraph(
          "The brief keeps motion, brand, and engineering needs together so handoff does not lose intent.",
        ),
        bulletList(
          "Narrative arc and emotional tone",
          "Scene inventory and animation constraints",
          "Review cadence and file delivery rules",
        ),
      ],
    },
    isFavorite: false,
    isPublished: false,
    publicSlug: null,
    updatedAt: "2026-04-24T18:05:00.000Z",
    createdAt: "2026-04-10T15:00:00.000Z",
  },
];

export const shares: Share[] = [
  {
    id: "share_product_brief",
    documentId: "doc_product_brief",
    slug: "nxyz-craft-os-product-brief",
    visibility: "public",
    createdAt: "2026-04-30T16:30:00.000Z",
  },
  {
    id: "share_client_proposal",
    documentId: "doc_client_proposal",
    slug: "client-proposal-template",
    visibility: "public",
    createdAt: "2026-04-27T10:00:00.000Z",
  },
];
