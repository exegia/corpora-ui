# Avatar (/atoms/avatar)





<Preview />

## Usage [#usage]

This UI module is also available from `@exegia/corpora-ui/ui/avatar`.

```tsx
import { Avatar } from "@exegia/corpora-ui"

<Avatar
  size="lg"
  user={{ firstName: "John", lastName: "Doe", status: "online" }}
/>
```

## API reference [#api-reference]

| Prop    | Type                                  | Default | Description                                                                                                 |
| ------- | ------------------------------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| user    | TUserType                             | —       | Identity: firstName/lastName drive the initials, avatarUrl the image, status the badge, verified the check. |
| size    | "sm" \| "md" \| "lg" \| "xl" \| "xxl" | "sm"    | Disc size; the badge and its offset scale with it.                                                          |
| loading | boolean                               | —       | Forces the skeleton with a dots loader, for when the identity itself is still being fetched.                |
| audio   | "muted" \| "unmuted" \| "speaking"    | —       | Story ring — "speaking" spins it, "unmuted" holds it dim, "muted" fades it. Omitted, no ring.               |
