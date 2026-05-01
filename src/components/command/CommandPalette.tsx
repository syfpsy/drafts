"use client";

import { Kbd } from "@heroui/react";
import { Command } from "@heroui-pro/react/command";
import { EmptyState } from "@heroui-pro/react/empty-state";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

import { IconView } from "@/components/shared/icon-map";
import { getFolders } from "@/lib/data/folders";
import { useUiStore } from "@/lib/state/ui-store";
import { sortedDocuments, useWorkspaceStore } from "@/lib/state/workspace-store";

type CommandItem = {
  id: string;
  title: string;
  description: string;
  icon: string;
  href: string;
  kind: "Page" | "Folder";
};

export function CommandPalette() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const isOpen = useUiStore((state) => state.isCommandOpen);
  const closeCommand = useUiStore((state) => state.closeCommand);
  const workspaceDocuments = useWorkspaceStore((state) => state.documents);

  const items = useMemo<CommandItem[]>(() => {
    const pageItems = sortedDocuments(workspaceDocuments).map((page) => ({
      id: page.id,
      title: page.title,
      description: page.excerpt,
      icon: page.icon,
      href: `/app/doc/${page.id}`,
      kind: "Page" as const,
    }));

    const folderItems = getFolders().map((folder) => ({
      id: folder.id,
      title: folder.name,
      description: folder.description,
      icon: folder.icon,
      href: `/app/space/${folder.id}`,
      kind: "Folder" as const,
    }));

    return [...pageItems, ...folderItems];
  }, [workspaceDocuments]);

  const filtered = items.filter((item) =>
    `${item.title} ${item.description} ${item.kind}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );

  const runCommand = (href: string) => {
    router.push(href);
    closeCommand();
    setQuery("");
  };

  if (!isOpen) {
    return null;
  }

  return (
    <Command>
      <Command.Backdrop
        variant="blur"
        isOpen={isOpen}
        onOpenChange={(open) => {
          if (!open) {
            closeCommand();
          }
        }}
      >
        <Command.Container size="lg" className="pt-20">
          <Command.Dialog inputValue={query} onInputChange={setQuery}>
            <Command.Header>
              <Command.InputGroup aria-label="Find pages and folders">
                <Command.InputGroup.Prefix>
                  <IconView name="Search" className="size-4 text-muted" />
                </Command.InputGroup.Prefix>
                <Command.InputGroup.Input placeholder="Find pages and folders..." />
                <Command.InputGroup.ClearButton />
              </Command.InputGroup>
            </Command.Header>

            <Command.List
              aria-label="Pages and folders"
              onAction={(key) => {
                const item = items.find((entry) => entry.id === String(key));
                if (item) {
                  runCommand(item.href);
                }
              }}
              renderEmptyState={() => (
                <EmptyState size="sm">
                  <EmptyState.Media variant="icon">
                    <IconView name="Search" className="size-5" />
                  </EmptyState.Media>
                  <EmptyState.Title>No results</EmptyState.Title>
                  <EmptyState.Description>
                    No pages or folders match this search.
                  </EmptyState.Description>
                </EmptyState>
              )}
            >
              <Command.Group heading="Pages and folders">
                {filtered.map((item) => (
                  <Command.Item key={item.id} id={item.id} textValue={item.title}>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-[calc(var(--radius)*2)] bg-surface-secondary text-foreground">
                      <IconView name={item.icon} className="size-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">
                        {item.title}
                      </span>
                      <span className="block truncate text-xs text-muted">
                        {item.kind} - {item.description}
                      </span>
                    </span>
                  </Command.Item>
                ))}
              </Command.Group>
            </Command.List>

            <Command.Footer className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-muted">
                <Kbd>Esc</Kbd>
                <span>close</span>
              </div>
              <span className="text-xs text-muted">Cmd/Ctrl K</span>
            </Command.Footer>
          </Command.Dialog>
        </Command.Container>
      </Command.Backdrop>
    </Command>
  );
}
