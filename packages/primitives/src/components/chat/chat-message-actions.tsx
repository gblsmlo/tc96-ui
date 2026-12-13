"use client";

import { ArrowElbowDownLeftIcon, DotsThreeIcon } from "@phosphor-icons/react";
import type { ComponentProps, ReactElement, ReactNode, RefObject } from "react";
import { useRef, useState } from "react";
import { Button } from "@tc96/primitives/button";
import { Menu, MenuPopup, MenuTrigger } from "@tc96/primitives/menu";
import { Toolbar, ToolbarButton } from "@tc96/primitives/toolbar";
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@tc96/primitives/tooltip";
import { useChatPopupDismissal } from "./hooks/use-chat-popup-dismissal";

export type ChatMessageActionToolbarProps = {
/** Side of the message the toolbar belongs to; the overflow menu opens aligned to the start for `outgoing` and to the end for `incoming`. */
  side: "incoming" | "outgoing";
/** Accessible name of the toolbar. */
  toolbarLabel: string;
/** Renders the reaction picker as the first toolbar item. It receives the toolbar ref so the picker can anchor to it. */
  reactionPicker?: (toolbarRef: RefObject<HTMLDivElement | null>) => ReactNode;
/** Ref to the overflow menu trigger, for a caller that needs to return focus or measure it. The toolbar uses its own ref when none is passed. */
  menuTriggerRef?: RefObject<HTMLButtonElement | null>;
/** Where focus goes when the overflow menu closes. Ignored (focus is not moved) when the menu was dismissed by a press or focus outside it. */
  menuFinalFocus?: ComponentProps<typeof MenuPopup>["finalFocus"];
} & (
  | { onReply: () => void; replyLabel: string; replyTooltip: string }
  | { onReply?: never; replyLabel?: never; replyTooltip?: never }
) &
  (
    | { menuChildren: ReactNode; moreLabel: string; moreTooltip: string }
    | { menuChildren?: never; moreLabel?: never; moreTooltip?: never }
  );

/**
 * The row of hover actions for one message: an optional reaction picker, a reply button and an overflow menu.
 * Each of reply and the menu needs its labels together with its handler or content. It renders nothing when none of the three is given.
 * It is hidden until the message group is hovered or focused, and always visible on coarse pointers or while a popup is open.
 */
export function ChatMessageActionToolbar({
  side,
  toolbarLabel,
  reactionPicker,
  replyLabel,
  replyTooltip,
  onReply,
  moreLabel,
  moreTooltip,
  menuChildren,
  menuTriggerRef: suppliedMenuTriggerRef,
  menuFinalFocus,
}: ChatMessageActionToolbarProps): ReactElement | null {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuDismissedOutside, setMenuDismissedOutside] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const ownMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuTriggerRef = suppliedMenuTriggerRef ?? ownMenuTriggerRef;

  useChatPopupDismissal(menuOpen, menuTriggerRef, () => setMenuOpen(false));

  if (!reactionPicker && !onReply && !menuChildren) return null;

  return (
    <Toolbar
      ref={toolbarRef}
      aria-label={toolbarLabel}
      data-slot="chat-message-action-toolbar"
      className="z-10 min-w-max flex-none items-center gap-0 self-center rounded-full bg-transparent p-0.5 opacity-0 pointer-coarse:opacity-100 transition-opacity group-hover/message:opacity-100 has-data-popup-open:opacity-100 has-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      {reactionPicker?.(toolbarRef)}
      {onReply && (
        <Tooltip>
          <TooltipTrigger
            render={
              <ToolbarButton
                render={
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    className="pointer-coarse:size-8 rounded-full before:rounded-full"
                    aria-label={replyLabel}
                    onMouseDown={(event) => {
                      if (event.button === 0) event.preventDefault();
                    }}
                    onClick={onReply}
                  />
                }
              />
            }
          >
            <ArrowElbowDownLeftIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipPopup>{replyTooltip}</TooltipPopup>
        </Tooltip>
      )}
      {menuChildren && (
        <Menu
          open={menuOpen}
          onOpenChange={(open, details) => {
            setMenuDismissedOutside(
              details.reason === "outside-press" ||
                details.reason === "focus-out",
            );
            setMenuOpen(open);
          }}
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <ToolbarButton
                  render={
                    <MenuTrigger
                      ref={menuTriggerRef}
                      render={
                        <Button
                          size="icon-xs"
                          variant="ghost"
                          className="pointer-coarse:size-8 rounded-full before:rounded-full"
                          aria-label={moreLabel}
                          data-message-actions=""
                        />
                      }
                    />
                  }
                />
              }
            >
              <DotsThreeIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipPopup>{moreTooltip}</TooltipPopup>
          </Tooltip>
          <MenuPopup
            anchor={toolbarRef}
            align={side === "outgoing" ? "start" : "end"}
            finalFocus={menuDismissedOutside ? false : menuFinalFocus}
          >
            {menuChildren}
          </MenuPopup>
        </Menu>
      )}
    </Toolbar>
  );
}
