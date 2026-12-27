# Accordion (/atoms/accordion)





<Preview />

## Usage [#usage]

Import the stylesheet once at the application root: `@exegia/corpora-ui/index.css`.

```tsx
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@exegia/corpora-ui/ui/accordion"

function ComponentPreview({ multiple }: { multiple: boolean }) {

  return (
    <div className="relative mx-auto w-full max-w-lg p-6">
      <Accordion multiple={multiple}>
      <AccordionItem value="sources"><AccordionTrigger>Which sources are included?</AccordionTrigger><AccordionContent>Published editions and their annotations.</AccordionContent></AccordionItem>
      <AccordionItem value="export"><AccordionTrigger>Can I export a passage?</AccordionTrigger><AccordionContent>Choose an export format from the passage menu.</AccordionContent></AccordionItem>
    </Accordion>
    </div>
  )
}

<ComponentPreview multiple={false} />
```

## API notes [#api-notes]

`multiple` permits more than one expanded item. Use `defaultValue` for initial values or `value` with `onValueChange` for controlled state. Every item needs a stable `value`.
