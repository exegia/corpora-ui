# Context cards (/composed/context-cards)







## Preview [#preview]

Use the controls to explore the component's props.

<Preview />

## Props [#props]

| Prop               | Type                    | Default | Description                                 |
| ------------------ | ----------------------- | ------- | ------------------------------------------- |
| `cards` (required) | `IContextCard[]`        | —       | title, meta, snippet, file \{ name, type }. |
| `header / count`   | `ReactNode`             | —       | Defaults to All chunks and cards.length.    |
| `onOpen`           | `(card, index) => void` | —       | File pill click.                            |

## Example [#example]

<Demo />

```tsx
import { ContextCards } from "@exegia/corpora-ui"

<ContextCards
  count={32}
  cards={[
    {
      title: "Vendor onboarding rule",
      meta: "290 characters",
      snippet: "…",
      file: { name: "SOP.pdf", type: "PDF" },
    },
  ]}
/>
```
