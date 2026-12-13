"use client";

import { HeartIcon } from "@phosphor-icons/react";
import type { ComponentProps, ReactElement } from "react";
import { useRef, useState } from "react";
import { Button } from "@tc96/primitives/button";
import {
  Popover,
  PopoverPopup,
  PopoverTrigger,
} from "@tc96/primitives/popover";
import { ToolbarButton } from "@tc96/primitives/toolbar";
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "@tc96/primitives/tooltip";
import { useChatPopupDismissal } from "./hooks/use-chat-popup-dismissal";

export type ChatReactionPickerProps = {
/** Set when the picker renders inside a `Toolbar`, so its trigger joins the toolbar's keyboard navigation. Defaults to `false`. */
  inToolbar?: boolean;
/** The emojis offered, each with the label that names its button for assistive technology. */
  options: readonly { emoji: string; label: string }[];
/** Emojis the current user already picked; their buttons get `aria-pressed`. */
  selectedEmojis: readonly string[];
/** Accessible name of the button that opens the picker. */
  triggerLabel: string;
/** Tooltip text of that button. */
  triggerTooltip: string;
/** Accessible name of the picker popup. */
  popupLabel: string;
/** How the popup aligns with its anchor. */
  popupAlign?: ComponentProps<typeof PopoverPopup>["align"];
/** Element the popup is positioned against, instead of the trigger. */
  popupAnchor?: ComponentProps<typeof PopoverPopup>["anchor"];
/** Called with the emoji of the button pressed; the popup closes afterwards. */
  onSelect: (emoji: string) => void;
};

/** A heart button that opens a popup of emoji buttons above it, for reacting to a message. */
export function ChatReactionPicker({
  inToolbar = false,
  options,
  selectedEmojis,
  triggerLabel,
  triggerTooltip,
  popupLabel,
  popupAlign,
  popupAnchor,
  onSelect,
}: ChatReactionPickerProps): ReactElement {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useChatPopupDismissal(open, triggerRef, () => setOpen(false));

  const trigger = (
    <PopoverTrigger
      ref={triggerRef}
      render={
        <Button
          size="icon-xs"
          variant="ghost"
          className="pointer-coarse:size-8 rounded-full before:rounded-full"
          aria-label={triggerLabel}
          onMouseDown={(event) => {
            if (event.button === 0) event.preventDefault();
          }}
        />
      }
    />
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <Tooltip>
        <TooltipTrigger
          render={inToolbar ? <ToolbarButton render={trigger} /> : trigger}
        >
          <HeartIcon aria-hidden="true" className="size-3.5" />
        </TooltipTrigger>
        <TooltipPopup>{triggerTooltip}</TooltipPopup>
      </Tooltip>
      <PopoverPopup
        anchor={popupAnchor}
        side="top"
        align={popupAlign}
        aria-label={popupLabel}
        initialFocus={(interaction) => interaction === "keyboard"}
        finalFocus={(interaction) => interaction === "keyboard"}
        className="transform-gpu rounded-full before:rounded-full **:data-[slot=popover-viewport]:p-1"
      >
        <div className="flex">
          {options.map(({ emoji, label }) => (
            <Button
              key={emoji}
              aria-label={label}
              aria-pressed={selectedEmojis.includes(emoji)}
              variant="ghost"
              size="icon-lg"
              className="rounded-full before:rounded-full"
              onMouseDown={(event) => {
                if (event.button === 0) event.preventDefault();
              }}
              onClick={() => {
                onSelect(emoji);
                setOpen(false);
              }}
            >
              <span aria-hidden="true" className="text-lg leading-none">
                {emoji}
              </span>
            </Button>
          ))}
        </div>
      </PopoverPopup>
    </Popover>
  );
}
