# HeroUI Setup

The MVP runs with `@heroui/react` v3 primitives and `@heroui-pro/react` for the
workspace shell, sidebar, command palette, item cards, and empty states.

Do not commit `.env.local`. Keep it local, in IDE secrets, CI/CD secret storage,
or MCP configuration.

## Environment Variables

Use placeholders in committed files only:

```bash
HEROUI_PERSONAL_TOKEN=replace_with_your_heroui_personal_token
HEROUI_CICD_TOKEN=replace_with_your_heroui_cicd_token
NEXT_PUBLIC_APP_NAME="nxyz Craft OS"
```

## HeroUI MCP Guidance

```json
{
  "mcpServers": {
    "heroui-pro": {
      "url": "https://mcp.heroui.pro/mcp",
      "headers": {
        "x-heroui-personal-token": "HEROUI_PERSONAL_TOKEN"
      }
    }
  }
}
```

## Install Guidance

```bash
curl -fsSL https://heroui.pro/docs/install | HEROUI_PERSONAL_TOKEN=$HEROUI_PERSONAL_TOKEN bash -s -- heroui-react-pro
curl -fsSL https://heroui.pro/docs/install | HEROUI_PERSONAL_TOKEN=$HEROUI_PERSONAL_TOKEN bash -s -- heroui-pro-design-taste
```

HeroUI Pro is already installed in this workspace. Inspect available components
through the HeroUI Pro MCP before adding new Pro patterns.
