# Unbothered UI

React components and animations to add to your own project. They need React 19 and Tailwind CSS 4, and nothing else.

See them all moving at [unbothered.studio/library](https://unbothered.studio/library).

## How to use it

Run one command for each piece you want. For the button:

```bash
npx shadcn@latest add https://www.unbothered.studio/r/button.json
```

It adds the file to `components/unbothered` and the colours to your CSS. Swap `button` for the name of any file below, without the `.tsx`. The command uses the shadcn tool, which offers to set itself up the first time.

To do it by hand instead:

1. Paste [theme.css](theme.css) into your main CSS file, under the Tailwind import. Swap in your own colours.
2. Copy the file you want into your project and import it. Each one stands alone.

Every piece works with a keyboard and calms down for people who ask for less motion.

## Components

| Piece | What it does | Live |
| :-- | :-- | :-- |
| [Button](ui/button.tsx) | A pill that fills with sky from below on hover and focus. | [Preview](https://unbothered.studio/library/button) |
| [Field](ui/field.tsx) | A text input with its label, hint and error wired together. | [Preview](https://unbothered.studio/library/field) |
| [Checkbox](ui/checkbox.tsx) | A native checkbox whose tick is drawn like a pen stroke. | [Preview](https://unbothered.studio/library/checkbox) |
| [Switch](ui/switch.tsx) | Off is a moon at night. On is the sun in a clear sky. | [Preview](https://unbothered.studio/library/switch) |
| [Tabs](ui/tabs.tsx) | One marker slides to the tab you choose. | [Preview](https://unbothered.studio/library/tabs) |
| [Accordion](ui/accordion.tsx) | Questions that open in place. | [Preview](https://unbothered.studio/library/accordion) |
| [Dialog](ui/dialog.tsx) | A window that lifts into place while the page behind it dims. | [Preview](https://unbothered.studio/library/dialog) |
| [Tooltip](ui/tooltip.tsx) | A short note on hover and on keyboard focus. | [Preview](https://unbothered.studio/library/tooltip) |

## Animation

| Piece | What it does | Live |
| :-- | :-- | :-- |
| [Text rise](motion/text-rise.tsx) | A headline whose words climb into place one after another. | [Preview](https://unbothered.studio/library/text-rise) |
| [Reveal](motion/reveal.tsx) | Brings anything in once, as you scroll to it. | [Preview](https://unbothered.studio/library/reveal) |
| [Word swap](motion/word-swap.tsx) | One word rolls over to the next, and the sentence makes room. | [Preview](https://unbothered.studio/library/word-swap) |
| [Marquee](motion/marquee.tsx) | An endless row with soft edges and no seam. | [Preview](https://unbothered.studio/library/marquee) |
| [Scroll ink](motion/scroll-ink.tsx) | A passage that inks itself in as it moves up the screen. | [Preview](https://unbothered.studio/library/scroll-ink) |
| [Tilt](motion/tilt.tsx) | Turns a card in space, with light sliding across it. | [Preview](https://unbothered.studio/library/tilt) |
| [Magnetic](motion/magnetic.tsx) | Leans towards the pointer and springs back. | [Preview](https://unbothered.studio/library/magnetic) |
| [Count up](motion/count-up.tsx) | Counts to a number the first time it is seen. | [Preview](https://unbothered.studio/library/count-up) |

## Licence

[MIT](LICENSE). Made by Hemanth R and [Studio Unbothered](https://unbothered.studio).
