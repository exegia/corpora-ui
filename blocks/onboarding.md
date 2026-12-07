# Onboarding (/blocks/onboarding)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Explore the configured steps, branding and completion states.

<Demo />

## Usage [#usage]

```tsx
import { OnboardingBlock } from "@exegia/corpora-ui"

<OnboardingBlock steps={steps} onComplete={saveProfile} />
```

## API notes [#api-notes]

| Prop               | Type                                               | Default                                 | Description                                                                                                                   |
| ------------------ | -------------------------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| steps              | <code>IOnboardingStepConfig\[]</code>              | <code>DEFAULT\_ONBOARDING\_STEPS</code> | Declared steps; each holds text, textarea, url, select and checkbox fields with optional required + validate rules.           |
| logo               | <code>React.ReactNode</code>                       | —                                       | Brand mark rendered above the title. Omitted leaves no logo row at all.                                                       |
| accent             | <code>"corpora" \| "exegia"</code>                 | —                                       | Brand accent for the primary action — corpora is a solid #E8B124, exegia a purple gradient. Omit to keep the default primary. |
| onStepSubmit       | <code>(stepId, values) => Promise\<void\&gt</code> | —                                       | Fires per step. Reject (or throw) to keep the user on the step and show the error.                                            |
| onComplete         | <code>(profile) => Promise\<void\&gt</code>        | —                                       | Fires once, after the final step is accepted, with the merged profile.                                                        |
| showCompleteScreen | <code>boolean</code>                               | <code>true</code>                       | Brief success screen once onboarding completes. false renders nothing instead.                                                |

`autoFocus` defaults to `true` and moves focus to step headings. Set it to `false` for embedded previews that should preserve the surrounding page’s focus.
