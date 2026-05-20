import type { ReactNode } from "react";

function parseInline(text: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /(\*\*(.+?)\*\*|\*(.+?)\*)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    if (match[2]) {
      nodes.push(
        <strong key={`${keyPrefix}-b${i++}`} className="font-semibold">
          {match[2]}
        </strong>
      );
    } else if (match[3]) {
      nodes.push(
        <em key={`${keyPrefix}-i${i++}`} className="italic">
          {match[3]}
        </em>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes.length > 0 ? nodes : [text];
}

interface ChatMarkdownProps {
  content: string;
  className?: string;
}

export function ChatMarkdown({ content, className }: ChatMarkdownProps) {
  const lines = content.split("\n");
  const elements: ReactNode[] = [];
  let listItems: string[] = [];
  let listType: "ul" | "ol" | null = null;

  const flushList = () => {
    if (listItems.length === 0) return;

    const listClass =
      listType === "ol"
        ? "my-2 list-decimal space-y-1.5 pl-5"
        : "my-2 list-disc space-y-1.5 pl-5";

    const ListTag = listType === "ol" ? "ol" : "ul";
    elements.push(
      <ListTag key={`list-${elements.length}`} className={listClass}>
        {listItems.map((item, i) => (
          <li key={i} className="leading-relaxed">
            {parseInline(item, `li-${elements.length}-${i}`)}
          </li>
        ))}
      </ListTag>
    );

    listItems = [];
    listType = null;
  };

  for (const line of lines) {
    const ulMatch = line.match(/^\s*[*\-]\s+(.+)$/);
    const olMatch = line.match(/^\s*\d+\.\s+(.+)$/);

    if (ulMatch) {
      if (listType === "ol") flushList();
      listType = "ul";
      listItems.push(ulMatch[1]);
      continue;
    }

    if (olMatch) {
      if (listType === "ul") flushList();
      listType = "ol";
      listItems.push(olMatch[1]);
      continue;
    }

    flushList();

    if (!line.trim()) continue;

    elements.push(
      <p key={`p-${elements.length}`} className="my-1.5 leading-relaxed first:mt-0 last:mb-0">
        {parseInline(line, `p-${elements.length}`)}
      </p>
    );
  }

  flushList();

  return <div className={className}>{elements}</div>;
}
