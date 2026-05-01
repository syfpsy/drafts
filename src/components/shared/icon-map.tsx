import type { ComponentType, SVGProps } from "react";
import {
  Archive,
  ArrowChevronRight,
  Bars,
  Bold,
  BookOpen,
  Briefcase,
  Calendar,
  Check,
  Ellipsis,
  FaceRobot,
  FileText,
  Filmstrip,
  Folder,
  FolderTree,
  Gear,
  Hand,
  Heading1,
  Heading2,
  House,
  Italic,
  Layers3Diagonal,
  LayoutSideContentRight,
  Link,
  ListCheck,
  ListOl,
  ListUl,
  MagicWand,
  Magnifier,
  Palette,
  Picture,
  Plus,
  Rocket,
  Route,
  Sparkles,
  SquareCheck,
  Star,
  StarFill,
  Terminal,
  Text,
  Person,
  Xmark,
} from "@gravity-ui/icons";

type GravityIcon = ComponentType<SVGProps<SVGSVGElement>>;

export const iconMap = {
  AppWindow: LayoutSideContentRight,
  Archive,
  Bell: Calendar,
  BookOpen,
  Bot: FaceRobot,
  Braces: CodeFallback,
  BriefcaseBusiness: Briefcase,
  CalendarDays: Calendar,
  CheckSquare: SquareCheck,
  ChevronRight: ArrowChevronRight,
  Clapperboard: Filmstrip,
  Command: MagicWand,
  FileText,
  GitBranch: Route,
  Handshake: Hand,
  Home: House,
  Layers3: Layers3Diagonal,
  LibraryBig: FolderTree,
  Lightbulb: Sparkles,
  Menu: Bars,
  MessagesSquare: Text,
  MoreHorizontal: Ellipsis,
  Palette,
  PanelRight: LayoutSideContentRight,
  Plus,
  Rocket,
  Route,
  Search: Magnifier,
  Settings: Gear,
  Share2: Link,
  Sparkles,
  Star,
  StarFill,
  StarOff: StarFill,
  TerminalSquare: Terminal,
  UserRound: Person,
  WandSparkles: MagicWand,
  X: Xmark,
  Bold,
  Check,
  Folder,
  Heading1,
  Heading2,
  Italic,
  ListCheck,
  ListOl,
  ListUl,
  Picture,
} satisfies Record<string, GravityIcon>;

type IconViewProps = {
  name: string;
  className?: string;
};

function CodeFallback(props: SVGProps<SVGSVGElement>) {
  return <Terminal {...props} />;
}

export function IconView({ name, className = "size-4" }: IconViewProps) {
  const Icon = iconMap[name as keyof typeof iconMap] ?? FileText;

  return <Icon className={className} aria-hidden="true" />;
}
