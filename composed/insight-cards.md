# Insight cards (/composed/insight-cards)







## Preview [#preview]

Use the controls to explore the component's props.

<Preview />

## Props [#props]

| Prop                                   | Type             | Default | Description                                                                                                                |
| -------------------------------------- | ---------------- | ------- | -------------------------------------------------------------------------------------------------------------------------- |
| `insights` (required)                  | `IInsight[]`     | —       | summary, stats (IStatProps\[]), snapshot \{ data, series }, allocation \{ label, value, initials, segments\[] }, followUp. |
| `index / defaultIndex / onIndexChange` | `number`         | —       | Which insight is shown.                                                                                                    |
| `onFollowUp`                           | `(text) => void` | —       | Follow-up pill.                                                                                                            |

## Example [#example]

<Demo />

```tsx
import { InsightCards, InsightEntity } from "@exegia/corpora-ui"

<InsightCards insights={[{ summary: <>Worst performer in <InsightEntity>Creamery</InsightEntity>…</>, stats: [...], snapshot: { data, series } }]} />
```
