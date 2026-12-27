# Chat conversation pattern

The COSS Chat parts, unmodified in behavior: `ChatConversation` (the scrolling timeline with the jump-to-latest button and an `overlay`), `ChatMessage` with its bubble, layout and text parts, the reply, reaction, action, member, info and state parts, the timeline markers, `useChatScroll` and `useChatPopupDismissal`. There is no provider: the consumer owns the messages, the draft and every action. Until 2026-12-21 this folder was the `chat` item of `packages/primitives/ui.manifest.json` (`packages/primitives/src/components/chat/`); the owner moved it to patterns (ADR 0016, decision of 2026-12-21).

## Map

| Path | Holds |
| --- | --- |
| `chat-*.tsx` | one COSS part per file, imported by file path (`@tc96/patterns/chat/conversation/<part>`) |
| `hooks/` | `use-chat-scroll.ts`, `use-chat-popup-dismissal.ts` (exported as `@tc96/patterns/chat/conversation/hooks/*`) |
| `lib/` | `split-chat-message-preview.ts` (exported as `@tc96/patterns/chat/conversation/lib/*`) |
| `index.ts` | the barrel the patterns aggregate re-exports |
| `composition.graph.json` | the graph of the `chat-conversation` registry item |

Import direction: the parts import each other by relative path and the COSS primitives through `@tc96/primitives/<component>`; nothing in `packages/primitives` imports this folder (`bun run lint`). `motion` is a dependency of `packages/patterns/package.json`.

## Dependents

- `packages/patterns/src/index.ts` re-exports `chat/conversation/index`, so `@tc96/patterns`, `@tc96/ui/web/patterns` and `@tc96/ui/web` export every part.
- `chat/assistant` and the blocks `chat-conversation-1`, `chat-conversation-2`, `customer-conversation-1`, `customer-conversation-2` and `document-editor-5` import the parts by file path; their registry items ship the files they reach.
- `packages/registry/src/manifest.ts` lists the folder for the registry item `chat-conversation`; `manifest.test.ts` asserts what it ships.
- These files override COSS with `bg-popover` empty-state media, and with the edge fade of `ChatConversation`: COSS paints a `popover` gradient, which shows as a band on any other surface, so here `ScrollArea` fades the content itself (`scrollFade`). A `Button` here keeps the primitive's look: it takes `variant` and `size`, and `className` only for layout.

## Verify

```bash
bun run typecheck && bun run lint && bun run public-api:check
bun test --isolate packages/registry/src
bun test --isolate packages/patterns/src/chat/conversation/
cd apps/storybook && bunx vitest run --project=storybook src/patterns/chat/conversation
```

The stories are in `apps/storybook/src/patterns/chat/conversation/`, one title for every part (`Patterns/Chat/Conversation`, one file per group); the registry reference is its `Default`. What renders with no event is in `conversation.test.tsx`.
