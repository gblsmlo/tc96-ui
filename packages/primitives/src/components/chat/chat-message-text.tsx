import type { ComponentProps, ReactElement } from "react";
import { cn } from "@tc96/utils";

export type ChatMessageTextProps = Omit<ComponentProps<"p">, "children"> & {
/** The message text. Line breaks are kept. */
  text: string;
/** Names to highlight, without the `@`. An `@name` in `text` that matches one is shown in medium weight; trailing `.` or `-` after a name are left outside the highlight. */
  mentions?: readonly string[];
};

/** The text of a message as a paragraph, with the mentions it is told about set in medium weight. */
export function ChatMessageText({
  text,
  mentions = [],
  className,
  ...props
}: ChatMessageTextProps): ReactElement {
  const names = new Set(mentions.map((name) => `@${name}`));
  const parts = text.split(/(@[\p{L}\p{N}_.-]+)/u);
  return (
    <p
      className={cn(
        "m-0 whitespace-pre-wrap break-words text-sm leading-[1.55]",
        className,
      )}
      {...props}
    >
      {parts.map((part, index) => {
        if (index > 0 && !/(?:^|\s)$/.test(parts[index - 1] ?? "")) return part;
        const mention = names.has(part) ? part : part.replace(/[.-]+$/, "");
        if (!names.has(mention)) return part;
        return (
          <span key={`${index}-${part}`}>
            <span className="font-medium">{mention}</span>
            {part.slice(mention.length)}
          </span>
        );
      })}
    </p>
  );
}
