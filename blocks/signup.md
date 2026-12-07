# Signup (/blocks/signup)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Change the name, terms and password requirements, then try creating an account with either submit outcome.

<Demo />

## Usage [#usage]

```tsx
import { SignupBlock } from "@exegia/corpora-ui"

<SignupBlock onSubmit={async (data) => createAccount(data)} />
```

## API notes [#api-notes]

| Prop                                | Type                                              | Default           | Description                                                                                                                                                                               |
| ----------------------------------- | ------------------------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| logo                                | <code>React.ReactNode</code>                      | —                 | Brand mark rendered above the title. Omitted leaves no logo row at all.                                                                                                                   |
| accent                              | <code>"corpora" \| "exegia"</code>                | —                 | Brand accent for the primary action — corpora is a solid #E8B124, exegia a purple gradient. Omit to keep the default primary.                                                             |
| showNameField / showTerms           | <code>boolean</code>                              | <code>true</code> | Toggle the name field and terms checkbox.                                                                                                                                                 |
| termsChecked / onTermsCheckedChange | <code>boolean / (checked: boolean) => void</code> | —                 | Control the terms checkbox from outside — an “I agree” action in your own terms dialog, say. Omit both to let the block own it; defaultTermsChecked sets the uncontrolled starting state. |
| termsComponent                      | <code>React.ReactNode</code>                      | —                 | Replaces the built-in “terms” link inside the consent label — pass your own dialog trigger to render it inline instead of wiring onTerms.                                                 |
| enforceStrongPassword               | <code>boolean</code>                              | <code>true</code> | Block submission until all password requirements pass.                                                                                                                                    |
| onSubmit                            | <code>(data) => Promise\<void\&gt</code>          | —                 | Reject to surface the error state.                                                                                                                                                        |
