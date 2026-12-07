# Meter (/atoms/meter)





<Preview />

## Usage [#usage]

Import the stylesheet once at the application root: `@exegia/corpora-ui/index.css`.

```tsx
import { Meter, MeterLabel, MeterTrack, MeterIndicator, MeterValue } from "@exegia/corpora-ui/ui/meter"

function ComponentPreview({ value }: { value: number }) {

  return (
    <div className="relative mx-auto w-full max-w-lg p-6">
      <Meter value={value}><div className="flex justify-between"><MeterLabel>Storage used</MeterLabel><MeterValue /></div><MeterTrack><MeterIndicator /></MeterTrack></Meter>
    </div>
  )
}

<ComponentPreview value={65} />
```

## API notes [#api-notes]

`value` sets the current amount, with `min` and `max` defining the range. Use a meter for a measurement, rather than the progress of a task.
