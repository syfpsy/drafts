# AI Memory Plan

## Goal

Later evolve nxyz Craft OS from a simple folders/pages document workspace into
an AI memory OS for apps, repos, clients, ideas, creative projects, and agent
workflows. This is intentionally out of the current UI scope.

## Phase 1 Memory Objects

- Block-level embeddings
- Document summaries
- Folder summaries
- User-authored project memory notes
- Repo memory imports

## Retrieval Scopes

- Current document
- Current folder
- Page tree
- Whole workspace
- Public share context
- Repo memory pack

## Supabase pgvector

Use Supabase Postgres with pgvector for embeddings. Store chunks at the block
level with document, folder, source, and visibility metadata.

## Related Docs

Related documents should combine vector similarity, explicit links, shared
folders, and recent activity.

## Agent Workflows

Generate IDE-agent-ready briefs with:

- Product goal
- Repo architecture
- Constraints
- Commands
- Known risks
- Recent change notes
- Relevant document excerpts

## Safety

Never send secrets or private credentials into prompts, logs, markdown, or model
context. Provider keys must stay in environment variables or managed secrets.
