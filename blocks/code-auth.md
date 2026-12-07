# Code Authentication (/blocks/code-auth)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Switch channels, code length and resend behavior, then enter a code to try verification.

<Demo />

## Usage [#usage]

```tsx
import {
  CodeAuthBlock,
  useAuthFlow,
  useAuthFlowActions,
} from "@exegia/corpora-ui"

<CodeAuthBlock channel="sms" destination="•••-1234" onVerify={verifyCode} />

// From the shared auth flow: after beginVerification({ identifier, channel })
// the flow exposes the identifier already masked (y•••@example.com, •••4567).
const flow = useAuthFlow()
const { complete } = useAuthFlowActions()

{
  flow.step === "verify-code" && (
    <CodeAuthBlock
      channel={flow.channel}
      destination={flow.maskedIdentifier ?? undefined}
      onVerify={async (code) => complete(await api.verify(code))}
    />
  )
}
```

## API notes [#api-notes]

| Prop          | Type                                     | Default              | Description                                                                                                                   |
| ------------- | ---------------------------------------- | -------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| logo          | <code>React.ReactNode</code>             | —                    | Brand mark rendered above the title. Omitted leaves no logo row at all.                                                       |
| accent        | <code>"corpora" \| "exegia"</code>       | —                    | Brand accent for the primary action — corpora is a solid #E8B124, exegia a purple gradient. Omit to keep the default primary. |
| channel       | <code>"email" \| "sms"</code>            | <code>"email"</code> | Where the code was sent; drives copy and icon.                                                                                |
| length        | <code>number</code>                      | <code>6</code>       | Code length.                                                                                                                  |
| autoSubmit    | <code>boolean</code>                     | <code>true</code>    | Verify as soon as all digits are entered.                                                                                     |
| resendSeconds | <code>number</code>                      | <code>30</code>      | Countdown before resend becomes available.                                                                                    |
| onVerify      | <code>(code) => Promise\<void\&gt</code> | —                    | Reject to shake, clear the code and show the error.                                                                           |
