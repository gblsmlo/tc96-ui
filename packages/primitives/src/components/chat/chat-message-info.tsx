"use client";

import type { ReactElement, ReactNode } from "react";
import { type ChatMemberEntry, ChatMemberSection } from "./chat-members";
import { ChatMessageFooter } from "./chat-message-layout";

export type ChatMessageInfoProps = {
/** The message to show at the top, usually a `ChatMessageBubble`. Right-aligned and at most 83% wide. */
  message: ReactNode;
/** The footer line under the message, such as the time. */
  metadata: ReactNode;
/** Sections of people below the message, such as who read it. Each shows its icon and label as a heading and is omitted when it has no members. */
  groups: readonly {
    id: string;
    label: string;
    icon?: ReactNode;
    members: readonly ChatMemberEntry[];
  }[];
};

/** The detail view of one message: the message with its metadata, then a section of members per group. */
export function ChatMessageInfo({
  message,
  metadata,
  groups,
}: ChatMessageInfoProps): ReactElement {
  return (
    <div data-slot="chat-message-info">
      <div className="mb-7 flex flex-col items-end gap-1">
        <div className="w-fit min-w-0 max-w-[83%]">{message}</div>
        <ChatMessageFooter>{metadata}</ChatMessageFooter>
      </div>
      <div className="flex flex-col gap-7">
        {groups.map((group) => (
          <ChatMemberSection
            key={group.id}
            label={group.label}
            heading={
              <>
                {group.icon}
                {group.label}
              </>
            }
            members={group.members}
          />
        ))}
      </div>
    </div>
  );
}
