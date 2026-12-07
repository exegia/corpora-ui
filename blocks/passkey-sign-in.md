# Passkey sign-in (/blocks/passkey-sign-in)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Toggle availability and try the simulated sign-in outcomes.

<Demo />

## Usage [#usage]

```tsx
import { PasskeySignInBlock } from "@exegia/corpora-ui"

<PasskeySignInBlock
  available={capability.usable}
  onSignIn={signInWithPasskey}
/>
```

## API notes [#api-notes]

| Prop         | Type                                                             | Default                               | Description                                                                                                               |
| ------------ | ---------------------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| available    | <code>boolean</code>                                             | <code>true</code>                     | Whether this device can use passkeys. false renders nothing at all — a button guaranteed to fail is worse than no button. |
| label        | <code>string</code>                                              | <code>"Sign in with a passkey"</code> | Button label.                                                                                                             |
| onSignIn     | <code>() => Promise\<\{ cancelled?: boolean } \| void\&gt</code> | —                                     | Reject (or throw) to show the inline error. Resolve with \{ cancelled: true } to return silently to idle.                 |
| fallbackHint | <code>React.ReactNode</code>                                     | —                                     | Shown under an error, pointing at the remaining sign-in methods.                                                          |
