# Passkey manager (/blocks/passkey-manager)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Try registering, renaming and removing demo passkeys, or toggle loading and availability.

<Demo />

## Usage [#usage]

```tsx
import { PasskeyManagerBlock } from "@exegia/corpora-ui"

<PasskeyManagerBlock
  passkeys={passkeys}
  onRegister={register}
  onDelete={remove}
/>
```

## API notes [#api-notes]

| Prop                | Type                                                             | Default            | Description                                                                                                    |
| ------------------- | ---------------------------------------------------------------- | ------------------ | -------------------------------------------------------------------------------------------------------------- |
| passkeys            | <code>IPasskeyRecord\[]</code>                                   | <code>\[]</code>   | The account's passkeys (\{ id, name?, createdAt?, lastUsedAt? }), newest first.                                |
| available           | <code>boolean</code>                                             | <code>true</code>  | Whether this device can register passkeys. false swaps the panel for an explanation.                           |
| loading             | <code>boolean</code>                                             | <code>false</code> | Shows the loading row instead of the list.                                                                     |
| onRegister          | <code>() => Promise\<\{ cancelled?: boolean } \| void\&gt</code> | —                  | Reject (or throw) to show the error. Resolve with \{ cancelled: true } to return silently to idle.             |
| onRename / onDelete | <code>(id, name?) => Promise\<void\&gt</code>                    | —                  | Rename is validated to 1-120 characters before it fires; delete only fires after the confirmation is accepted. |
