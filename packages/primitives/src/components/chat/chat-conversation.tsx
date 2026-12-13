"use client";

import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "@tc96/utils";
import {
  ScrollAreaPrimitive,
  ScrollBar,
} from "@tc96/primitives/scroll-area";
import { ChatJumpToLatestButton } from "./chat-jump-to-latest-button";
import type { ChatScrollController } from "./hooks/use-chat-scroll";

export type ChatConversationProps = ComponentProps<"div"> & {
/** The controller from `useChatScroll`; it owns the viewport ref and the jump button state. */
  scroll: ChatScrollController;
/** Accessible name of the message log. */
  label: string;
/** Content of the jump-to-latest button, shown while the user is scrolled away from the end. */
  jumpLabel: ReactNode;
/** Classes for the element that wraps the messages, which has horizontal and bottom padding. */
  contentClassName?: string;
/** Content rendered over the conversation, outside the scroll area. */
  overlay?: ReactNode;
/** Makes the scroll area `inert` and hides the jump button, for a conversation that must not be used right now. */
  inactive?: boolean;
  /** "off" when the caller announces arrivals itself, e.g. so paged-in history isn't read out. */
  live?: "polite" | "off";
};

/** The scrollable message log (`role="log"`) with edge fades and a button to jump back to the latest message. The parent must give it a height. */
export function ChatConversation({
  scroll,
  label,
  jumpLabel,
  contentClassName,
  children,
  overlay,
  inactive = false,
  live,
  className,
  ...props
}: ChatConversationProps): ReactElement {
  return (
    <div
      data-slot="chat-conversation"
      className={cn("relative isolate flex min-h-0 flex-1 flex-col", className)}
      {...props}
    >
      <ScrollAreaPrimitive.Root
        inert={inactive}
        className="size-full min-h-0 touch-auto before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:z-10 before:h-6 before:bg-linear-to-b before:from-popover before:to-transparent before:opacity-0 before:content-[''] after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:z-10 after:h-6 after:bg-linear-to-t after:from-popover after:to-transparent after:opacity-0 after:content-[''] data-overflow-y-end:after:opacity-100 data-overflow-y-start:before:opacity-100"
      >
        <ScrollAreaPrimitive.Viewport
          ref={scroll.viewportRef}
          role="log"
          aria-label={label}
          aria-live={live}
          aria-relevant="additions text"
          data-slot="scroll-area-viewport"
          className="h-full rounded-[inherit] outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset data-has-overflow-y:overscroll-y-contain data-has-overflow-x:overscroll-x-contain"
          onScroll={scroll.onScroll}
        >
          <ScrollAreaPrimitive.Content
            data-slot="scroll-area-content"
            className={cn("px-4 pb-4", contentClassName)}
            style={{ minWidth: 0 }}
          >
            {children}
          </ScrollAreaPrimitive.Content>
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar orientation="vertical" />
        <ScrollBar orientation="horizontal" />
        <ScrollAreaPrimitive.Corner data-slot="scroll-area-corner" />
      </ScrollAreaPrimitive.Root>
      {scroll.showJump && !inactive && (
        <div className="pointer-events-none absolute inset-x-0 bottom-3 z-30 flex justify-center">
          <ChatJumpToLatestButton onClick={scroll.scrollToLatest}>
            {jumpLabel}
          </ChatJumpToLatestButton>
        </div>
      )}
      {overlay}
    </div>
  );
}
