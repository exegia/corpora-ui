# User (/composed/user)







## Preview [#preview]

Use the controls to explore the component's props.

<Preview />

## Props [#props]

| Prop              | Type                                 | Default     | Description                                                                                                                                       |
| ----------------- | ------------------------------------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `user` (required) | `TUserType`                          | —           | The identity: firstName / lastName drive the name and initials, role the badge, avatarUrl the photo, status the presence dot, verified the check. |
| `description`     | `string`                             | —           | Info only — muted secondary line under the name (a handle, a status, a timestamp).                                                                |
| `size`            | `TAvatarSize`                        | `"default"` | Info only — avatar size for the row.                                                                                                              |
| `direction`       | `"sender" \| "recipient"`            | `"sender"`  | Info only — sender mirrors the row so it reads inward from a sender bubble's edge.                                                                |
| `audio`           | `"muted" \| "unmuted" \| "speaking"` | —           | Info only — story-style ring around the avatar for live voice states.                                                                             |

## Example [#example]

<Demo />

User currently uses a source import; it is not exported from the package entry point.

```tsx
import User from "@/components/composed/user"

// The identity row — also the default header content of Bubble.Header.
<User.Info user={{ firstName: "Jenny", lastName: "Hamilton", role: "Admin" }} />

// A compact mention chip.
<User.Pill user={{ firstName: "jenny" }} />

// Inside a chat bubble header:
<Bubble.Header time="10 min ago" user={user} UserInfo={User.Info} />
```
