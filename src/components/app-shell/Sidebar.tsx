"use client";

import { Button } from "@heroui/react";
import { Sidebar as ProSidebar } from "@heroui-pro/react/sidebar";

import { WorkspaceSwitcher } from "@/components/app-shell/WorkspaceSwitcher";
import { IconView } from "@/components/shared/icon-map";
import { getFolders } from "@/lib/data/folders";
import { sortedDocuments, useWorkspaceStore } from "@/lib/state/workspace-store";
import { useUiStore } from "@/lib/state/ui-store";

type SidebarProps = {
  pathname: string;
};

function PageMenuItem({
  href,
  icon,
  label,
  active,
}: {
  href: string;
  icon: string;
  label: string;
  active: boolean;
}) {
  return (
    <ProSidebar.MenuItem href={href} isCurrent={active} textValue={label}>
      <ProSidebar.MenuItemContent>
        <ProSidebar.MenuIcon>
          <IconView name={icon} className="size-4" />
        </ProSidebar.MenuIcon>
        <ProSidebar.MenuLabel>{label}</ProSidebar.MenuLabel>
      </ProSidebar.MenuItemContent>
    </ProSidebar.MenuItem>
  );
}

export function Sidebar({ pathname }: SidebarProps) {
  const openCommand = useUiStore((state) => state.openCommand);
  const workspaceDocuments = useWorkspaceStore((state) => state.documents);
  const folders = getFolders();
  const folderEntries = folders.map((folder) => {
    const pages = sortedDocuments(
      workspaceDocuments.filter((document) => document.spaceId === folder.id),
    );
    const folderHref = `/app/space/${folder.id}`;
    const isActive =
      pathname === folderHref ||
      pages.some((page) => pathname === `/app/doc/${page.id}`);

    return { folder, folderHref, isActive, pages };
  });
  const activeFolderIds = folderEntries
    .filter((entry) => entry.isActive)
    .map((entry) => entry.folder.id);

  return (
    <ProSidebar.Root className="h-full border-r border-separator bg-background">
      <ProSidebar.Header>
        <WorkspaceSwitcher />
        <Button
          variant="outline"
          size="sm"
          fullWidth
          onPress={openCommand}
          aria-label="Find page"
        >
          <IconView name="Search" className="size-4" />
          Find page
        </Button>
      </ProSidebar.Header>

      <ProSidebar.Content>
        <ProSidebar.Group>
          <ProSidebar.GroupLabel>Workspace</ProSidebar.GroupLabel>
          <ProSidebar.Menu aria-label="Workspace">
            <PageMenuItem
              href="/app"
              icon="LibraryBig"
              label="All pages"
              active={pathname === "/app"}
            />
          </ProSidebar.Menu>
        </ProSidebar.Group>

        <ProSidebar.Group>
          <ProSidebar.GroupLabel>Folders</ProSidebar.GroupLabel>
          <ProSidebar.Menu
            aria-label="Folders"
            defaultExpandedKeys={activeFolderIds}
            showGuideLines="hover"
          >
            {folderEntries.map(({ folder, folderHref, isActive, pages }) => (
              <ProSidebar.MenuItem
                key={folder.id}
                id={folder.id}
                href={folderHref}
                isCurrent={isActive}
                textValue={folder.name}
              >
                <ProSidebar.MenuItemContent>
                  <ProSidebar.MenuIcon>
                    <IconView name={folder.icon} className="size-4" />
                  </ProSidebar.MenuIcon>
                  <ProSidebar.MenuLabel>
                    {folder.name}
                    <ProSidebar.MenuChip>{pages.length}</ProSidebar.MenuChip>
                  </ProSidebar.MenuLabel>
                  <ProSidebar.MenuTrigger>
                    <ProSidebar.MenuIndicator />
                  </ProSidebar.MenuTrigger>
                </ProSidebar.MenuItemContent>

                <ProSidebar.Submenu>
                  {pages.map((page) => (
                    <PageMenuItem
                      key={page.id}
                      href={`/app/doc/${page.id}`}
                      icon={page.icon}
                      label={page.title}
                      active={pathname === `/app/doc/${page.id}`}
                    />
                  ))}
                </ProSidebar.Submenu>
              </ProSidebar.MenuItem>
            ))}
          </ProSidebar.Menu>
        </ProSidebar.Group>
      </ProSidebar.Content>
    </ProSidebar.Root>
  );
}
