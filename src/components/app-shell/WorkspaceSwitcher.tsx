import { Avatar } from "@heroui/react";

import { getCurrentUser, getWorkspace } from "@/lib/data/workspace";
import { cn } from "@/lib/utils/cn";

type WorkspaceSwitcherProps = {
  collapsed?: boolean;
};

export function WorkspaceSwitcher({ collapsed = false }: WorkspaceSwitcherProps) {
  const user = getCurrentUser();
  const workspace = getWorkspace();

  return (
    <div
      className={cn(
        "flex items-center gap-3 px-1 py-1",
        collapsed && "justify-center",
      )}
    >
      <Avatar size="sm" className="bg-default text-foreground">
        <Avatar.Fallback>nx</Avatar.Fallback>
      </Avatar>
      {!collapsed ? (
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">
            {workspace.name}
          </p>
          <p className="truncate text-xs text-muted">{user.email}</p>
        </div>
      ) : null}
    </div>
  );
}
