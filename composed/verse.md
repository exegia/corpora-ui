# Verse (/composed/verse)







## Preview [#preview]

Use the controls to explore the component's props.

<Preview />

## Props [#props]

| Prop                                    | Type                                                         | Default    | Description                                                                                |
| --------------------------------------- | ------------------------------------------------------------ | ---------- | ------------------------------------------------------------------------------------------ |
| `chapter`                               | `ReactNode`                                                  | —          | Chapter reference rendered as a leading superscript link.                                  |
| `href`                                  | `string`                                                     | —          | Destination of the chapter link.                                                           |
| `chapterPopover / renderChapterPopover` | `ReactNode \| (props: ITextPopoverRenderProps) => ReactNode` | —          | Popover opened by clicking the chapter reference. Without it the chapter is a plain link.  |
| `size`                                  | `"small" \| "medium" \| "large" \| number`                   | `"medium"` | Type scale for the verse. Nested VerseSpan/VerseNote inherit it unless they set their own. |

Spans and notes that carry popover content are keyboard targets
(`role="button"`, Enter/Space open) and expose `aria-expanded`. The chapter
stays a plain link: Enter activates it as a link would, and a modifier or
middle click navigates instead of opening. One popover per verse renders
whichever part was activated, below it.

## Example [#example]

<Demo />

```tsx
import { Verse, VerseNote, VerseSpan } from "@exegia/corpora-ui"

<Verse chapter="1:1" href="#gen-1" chapterPopover={<p>Genesis 1</p>}>
  In the beginning{" "}
  <VerseSpan popover={<p>Hebrew bereshit.</p>}>God created</VerseSpan> the
  heavens and the earth
  <VerseNote popover={<p>Textual note.</p>}>a</VerseNote>.
</Verse>
```
