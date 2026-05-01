"use client";

import { Button } from "@heroui/react";
import { AppLayout } from "@heroui-pro/react/app-layout";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

import { Sidebar } from "@/components/app-shell/Sidebar";
import { CommandPalette } from "@/components/command/CommandPalette";
import { IconView } from "@/components/shared/icon-map";
import { useUiStore } from "@/lib/state/ui-store";
import { useWorkspaceStore } from "@/lib/state/workspace-store";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const openCommand = useUiStore((state) => state.openCommand);
  const closeCommand = useUiStore((state) => state.closeCommand);

  useEffect(() => {
    void useWorkspaceStore.persist.rehydrate();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const modifier = event.metaKey || event.ctrlKey;

      if (modifier && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openCommand();
      }

      if (event.key === "Escape") {
        closeCommand();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeCommand, openCommand]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <AppLayout
        navigate={(href) => router.push(href)}
        sidebar={<Sidebar pathname={pathname} />}
        sidebarCollapsible="offcanvas"
        sidebarVariant="sidebar"
        toggleShortcut={false}
        navbar={
          <div className="flex h-14 items-center justify-between border-b border-separator bg-background/90 px-4 backdrop-blur lg:hidden">
            <AppLayout.MenuToggle tooltip="Open folders" />
            <div className="text-sm font-semibold">Pages</div>
            <Button
              variant="ghost"
              isIconOnly
              onPress={openCommand}
              aria-label="Find page"
            >
              <IconView name="Search" className="size-4" />
            </Button>
          </div>
        }
      >
        {children}
      </AppLayout>

      <CommandPalette />
    </div>
  );
}
