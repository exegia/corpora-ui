# Keyboard shortcut (/atoms/kbd)





<Preview />

## Usage [#usage]

Import the stylesheet once at the application root: `@exegia/corpora-ui/index.css`.

```tsx
import { Kbd, KbdGroup } from "@exegia/corpora-ui/ui/kbd"

function ComponentPreview({ shortcut }: { shortcut: string }) {

  return (
    <div className="relative mx-auto w-full max-w-lg p-6">
      <KbdGroup><Kbd>⌘</Kbd><Kbd>{shortcut}</Kbd></KbdGroup>
    </div>
  )
}

<ComponentPreview shortcut={"K"} />
```

## API notes [#api-notes]

`Kbd` displays one key. `KbdGroup` groups a chord. These elements describe a shortcut; they do not register keyboard listeners.
