# Unbothered UI

React components for AI products: chats, agents and the wait in between. The basics and a set of animations come with them. They need React 19 and Tailwind CSS 4, and nothing else.

Try them all, with controls, at [unbothered.studio/library](https://www.unbothered.studio/library).

## How to use it

Run one command for each piece you want. For the prompt input:

```bash
npx shadcn@latest add https://www.unbothered.studio/r/prompt-input.json
```

It adds the file to `components/unbothered` and the colours to your CSS. Swap `prompt-input` for the name of any file below, without the `.tsx`. The command uses the shadcn tool, which offers to set itself up the first time.

To do it by hand instead:

1. Paste [theme.css](theme.css) into your main CSS file, under the Tailwind import. Swap in your own colours.
2. Copy the file you want into your project and import it. Each one stands alone.

Every piece works with a keyboard and calms down for people who ask for less motion.

## For AI products

None of these call a model. You pass in the text and the state, so they work with any provider.

| Piece | What it does | Live |
| :-- | :-- | :-- |
| [Orb](ai/orb.tsx) | A sky in a ball that stands in for the assistant. It breathes, listens and speaks. | [Preview](https://www.unbothered.studio/library/orb) |
| [Prompt input](ai/prompt-input.tsx) | A message box that grows with the text. Send turns into stop while the model works. | [Preview](https://www.unbothered.studio/library/prompt-input) |
| [Thinking](ai/thinking.tsx) | Clouds drift while the model works. Then it says how long it thought, and why if you ask. | [Preview](https://www.unbothered.studio/library/thinking) |
| [Streaming text](ai/streaming-text.tsx) | A reply that clears into view as it is written, like breath leaving a window. | [Preview](https://www.unbothered.studio/library/streaming-text) |
| [Message](ai/message.tsx) | One turn in a conversation. People speak in bubbles, the assistant speaks on the page. | [Preview](https://www.unbothered.studio/library/message) |
| [Tool call](ai/tool-call.tsx) | One step the model took outside the chat. Open it to see what went in and what came out. | [Preview](https://www.unbothered.studio/library/tool-call) |
| [Steps](ai/steps.tsx) | An agent's plan. The line fills with sky as each step finishes. | [Preview](https://www.unbothered.studio/library/steps) |
| [Approval](ai/approval.tsx) | The model asks before it does something that can't be undone. | [Preview](https://www.unbothered.studio/library/approval) |
| [Citation](ai/citation.tsx) | A numbered link that shows its source before you leave the page. | [Preview](https://www.unbothered.studio/library/citation) |
| [Develop](ai/develop.tsx) | Holds the place of a picture being generated, then lets it clear out of the haze. | [Preview](https://www.unbothered.studio/library/develop) |

## The basics

| Piece | What it does | Live |
| :-- | :-- | :-- |
| [Button](ui/button.tsx) | A pill that fills with sky from below on hover and focus. | [Preview](https://www.unbothered.studio/library/button) |
| [Field](ui/field.tsx) | A text input with its label, hint and error wired together. | [Preview](https://www.unbothered.studio/library/field) |
| [Checkbox](ui/checkbox.tsx) | A native checkbox whose tick is drawn like a pen stroke. | [Preview](https://www.unbothered.studio/library/checkbox) |
| [Switch](ui/switch.tsx) | Off is a moon at night. On is the sun in a clear sky. | [Preview](https://www.unbothered.studio/library/switch) |
| [Tabs](ui/tabs.tsx) | One marker slides to the tab you choose. | [Preview](https://www.unbothered.studio/library/tabs) |
| [Accordion](ui/accordion.tsx) | Questions that open in place. | [Preview](https://www.unbothered.studio/library/accordion) |
| [Dialog](ui/dialog.tsx) | A window that lifts into place while the page behind it dims. | [Preview](https://www.unbothered.studio/library/dialog) |
| [Tooltip](ui/tooltip.tsx) | A short note on hover and on keyboard focus. | [Preview](https://www.unbothered.studio/library/tooltip) |

## Animation

| Piece | What it does | Live |
| :-- | :-- | :-- |
| [Text rise](motion/text-rise.tsx) | A headline whose words climb into place one after another. | [Preview](https://www.unbothered.studio/library/text-rise) |
| [Reveal](motion/reveal.tsx) | Brings anything in once, as you scroll to it. | [Preview](https://www.unbothered.studio/library/reveal) |
| [Word swap](motion/word-swap.tsx) | One word rolls over to the next, and the sentence makes room. | [Preview](https://www.unbothered.studio/library/word-swap) |
| [Marquee](motion/marquee.tsx) | An endless row with soft edges and no seam. | [Preview](https://www.unbothered.studio/library/marquee) |
| [Scroll ink](motion/scroll-ink.tsx) | A passage that inks itself in as it moves up the screen. | [Preview](https://www.unbothered.studio/library/scroll-ink) |
| [Tilt](motion/tilt.tsx) | Turns a card in space, with light sliding across it. | [Preview](https://www.unbothered.studio/library/tilt) |
| [Magnetic](motion/magnetic.tsx) | Leans towards the pointer and springs back. | [Preview](https://www.unbothered.studio/library/magnetic) |
| [Count up](motion/count-up.tsx) | Counts to a number the first time it is seen. | [Preview](https://www.unbothered.studio/library/count-up) |

## Licence

[MIT](LICENSE). Made by Hemanth R and [Studio Unbothered](https://unbothered.studio).
