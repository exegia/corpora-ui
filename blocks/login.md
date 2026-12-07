# Login (/blocks/login)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Toggle social providers, branding and secondary actions. Submit the form to try success and error states.

<Demo />

## Usage [#usage]

```tsx
import { LoginBlock, useAuthFlow, useAuthFlowActions } from "@exegia/corpora-ui"

<LoginBlock onSubmit={async ({ email, password }) => login(email, password)} />

// Wired into the shared auth flow (needs <ExegiaProvider> at the root):
// the block keeps the password local; the flow tracks which step shows and
// what identifier is in flight, so CodeAuthBlock can pick it up masked.
const flow = useAuthFlow()
const { beginVerification, complete } = useAuthFlowActions()

{
  flow.step === "login" && (
    <LoginBlock
      onSubmit={async ({ email, password }) => {
        const result = await login(email, password)
        if (result.needsCode) beginVerification({ identifier: email })
        else complete(result.user) // signs the session in — see useAuthSession()
      }}
    />
  )
}
```

## API notes [#api-notes]

| Prop                                | Type                                     | Default                                     | Description                                                                                                                   |
| ----------------------------------- | ---------------------------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| logo                                | <code>React.ReactNode</code>             | —                                           | Brand mark rendered above the title. Omitted leaves no logo row at all.                                                       |
| accent                              | <code>"corpora" \| "exegia"</code>       | —                                           | Brand accent for the primary action — corpora is a solid #E8B124, exegia a purple gradient. Omit to keep the default primary. |
| providers                           | <code>TSocialProvider\[]</code>          | <code>\["google", "apple", "github"]</code> | Social providers; empty array hides the section.                                                                              |
| showRememberMe / showForgotPassword | <code>boolean</code>                     | <code>true</code>                           | Toggle the secondary affordances.                                                                                             |
| onSubmit                            | <code>(data) => Promise\<void\&gt</code> | —                                           | Reject (or throw) to show the shaking error state with the error message.                                                     |
