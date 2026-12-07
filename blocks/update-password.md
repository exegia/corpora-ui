# Update password (/blocks/update-password)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Adjust password strength requirements and try matching or mismatched passwords.

<Demo />

## Usage [#usage]

```tsx
import { UpdatePasswordBlock } from "@exegia/corpora-ui"

<UpdatePasswordBlock
  onSubmit={async ({ password }) => updatePassword(password)}
/>
```

## API notes [#api-notes]

| Prop        | Type                                              | Default        | Description                                                                                                                   |
| ----------- | ------------------------------------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| logo        | <code>React.ReactNode</code>                      | —              | Brand mark rendered above the title. Omitted leaves no logo row at all.                                                       |
| accent      | <code>"corpora" \| "exegia"</code>                | —              | Brand accent for the primary action — corpora is a solid #E8B124, exegia a purple gradient. Omit to keep the default primary. |
| minStrength | <code>number</code>                               | <code>4</code> | Strength (0-4) the new password must reach before the confirm field is revealed. 0 disables the gate.                         |
| onSubmit    | <code>(\{ password }) => Promise\<void\&gt</code> | —              | Reject (or throw) to show the error state with the error message.                                                             |
| onDone      | <code>() => void</code>                           | —              | Adds a Continue link to the success panel. Omit to end on the panel.                                                          |
