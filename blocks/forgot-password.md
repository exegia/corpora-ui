# Forgot Password (/blocks/forgot-password)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Submit an email address to try the inbox confirmation or simulated error.

<Demo />

## Usage [#usage]

```tsx
import { ForgotPasswordBlock } from "@exegia/corpora-ui"

<ForgotPasswordBlock onSubmit={({ email }) => sendResetLink(email)} />
```

## API notes [#api-notes]

| Prop          | Type                                           | Default | Description                                                                                                                   |
| ------------- | ---------------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------- |
| logo          | <code>React.ReactNode</code>                   | —       | Brand mark rendered above the title. Omitted leaves no logo row at all.                                                       |
| accent        | <code>"corpora" \| "exegia"</code>             | —       | Brand accent for the primary action — corpora is a solid #E8B124, exegia a purple gradient. Omit to keep the default primary. |
| onSubmit      | <code>(\{ email }) => Promise\<void\&gt</code> | —       | Reject to surface the error state.                                                                                            |
| onBackToLogin | <code>() => void</code>                        | —       | Footer back-link handler.                                                                                                     |
