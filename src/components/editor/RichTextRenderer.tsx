import type { TiptapDocument } from "@/lib/types/domain";

type RichNode = {
  type?: string;
  text?: string;
  attrs?: Record<string, unknown>;
  content?: RichNode[];
  marks?: Array<{ type?: string; attrs?: Record<string, unknown> }>;
};

function children(node: RichNode, keyPrefix: string) {
  return (node.content ?? []).map((child, index) =>
    renderNode(child, `${keyPrefix}-${index}`),
  );
}

function renderText(node: RichNode, key: string) {
  let output: React.ReactNode = node.text ?? "";

  for (const mark of node.marks ?? []) {
    if (mark.type === "bold") {
      output = <strong key={`${key}-bold`}>{output}</strong>;
    }
    if (mark.type === "italic") {
      output = <em key={`${key}-italic`}>{output}</em>;
    }
    if (mark.type === "link") {
      const href =
        typeof mark.attrs?.href === "string" ? mark.attrs.href : undefined;
      output = (
        <a key={`${key}-link`} href={href} className="text-accent no-underline">
          {output}
        </a>
      );
    }
  }

  return <span key={key}>{output}</span>;
}

function renderNode(node: RichNode, key: string): React.ReactNode {
  if (node.type === "text") {
    return renderText(node, key);
  }

  if (node.type === "heading") {
    const level = node.attrs?.level === 1 ? 1 : node.attrs?.level === 3 ? 3 : 2;
    const Heading = `h${level}` as "h1" | "h2" | "h3";
    const className =
      level === 1
        ? "mt-10 text-4xl font-semibold tracking-normal"
        : level === 2
          ? "mt-9 text-2xl font-semibold tracking-normal"
          : "mt-7 text-xl font-semibold tracking-normal";
    return (
      <Heading key={key} className={className}>
        {children(node, key)}
      </Heading>
    );
  }

  if (node.type === "bulletList") {
    return (
      <ul key={key} className="mt-4 list-disc space-y-2 pl-6">
        {children(node, key)}
      </ul>
    );
  }

  if (node.type === "orderedList") {
    return (
      <ol key={key} className="mt-4 list-decimal space-y-2 pl-6">
        {children(node, key)}
      </ol>
    );
  }

  if (node.type === "listItem") {
    return (
      <li key={key} className="leading-7">
        {children(node, key)}
      </li>
    );
  }

  if (node.type === "taskList") {
    return (
      <ul key={key} className="mt-4 space-y-2 pl-0">
        {children(node, key)}
      </ul>
    );
  }

  if (node.type === "taskItem") {
    const checked = node.attrs?.checked === true;
    return (
      <li key={key} className="flex list-none items-start gap-3 leading-7">
        <span className="mt-1.5 size-4 rounded-[var(--radius)] border border-border bg-surface">
          {checked ? (
            <span className="block size-full rounded-[var(--radius)] bg-foreground" />
          ) : null}
        </span>
        <span>{children(node, key)}</span>
      </li>
    );
  }

  if (node.type === "blockquote") {
    return (
      <blockquote
        key={key}
        className="mt-6 rounded-[calc(var(--radius)*2)] bg-surface-secondary px-5 py-4 text-foreground"
      >
        {children(node, key)}
      </blockquote>
    );
  }

  if (node.type === "codeBlock") {
    const text = (node.content ?? [])
      .map((child) => child.text ?? "")
      .join("\n");
    return (
      <pre
        key={key}
        className="mt-6 overflow-x-auto rounded-[calc(var(--radius)*2)] bg-foreground p-5 text-sm leading-6 text-background"
      >
        <code>{text}</code>
      </pre>
    );
  }

  if (node.type === "horizontalRule") {
    return <hr key={key} className="my-8 border-separator" />;
  }

  if (node.type === "image") {
    const src = typeof node.attrs?.src === "string" ? node.attrs.src : "";
    const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
    return (
      <div
        key={key}
        role="img"
        aria-label={alt}
        className="mt-6 aspect-[16/9] w-full rounded-[calc(var(--radius)*2)] bg-surface-secondary bg-cover bg-center"
        style={{ backgroundImage: `url(${src})` }}
      />
    );
  }

  return (
    <p key={key} className="mt-4 text-base leading-8 text-foreground">
      {children(node, key)}
    </p>
  );
}

export function RichTextRenderer({ content }: { content: TiptapDocument }) {
  return (
    <div className="rich-text text-foreground">
      {(content.content ?? []).map((node, index) =>
        renderNode(node as RichNode, `node-${index}`),
      )}
    </div>
  );
}
