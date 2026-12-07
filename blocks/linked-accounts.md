# Linked accounts (/blocks/linked-accounts)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Connect and disconnect demo identities, and explore loading and error states.

<Demo />

## Usage [#usage]

```tsx
import { LinkedAccountsBlock } from "@exegia/corpora-ui"

<LinkedAccountsBlock identities={identities} onLink={link} onUnlink={unlink} />
```

## API notes [#api-notes]

| Prop              | Type                                               | Default                                     | Description                                                                                     |
| ----------------- | -------------------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| identities        | <code>ILinkedIdentity\[]</code>                    | <code>\[]</code>                            | Identities attached to the account (\{ id, provider, email? }).                                 |
| providers         | <code>TSocialProvider\[]</code>                    | <code>\["google", "apple", "github"]</code> | Connect candidates. Already-connected providers are filtered out.                               |
| loading           | <code>boolean</code>                               | <code>false</code>                          | Shows the loading row instead of the list.                                                      |
| onLink / onUnlink | <code>(provider \| id) => Promise\<void\&gt</code> | —                                           | Reject (or throw) to show the inline error. Unlink never fires for the last remaining identity. |
