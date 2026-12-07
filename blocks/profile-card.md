# Profile card (/blocks/profile-card)





## Preview and props [#preview-and-props]

Expand **Props** below the centered preview to change the component’s properties.

<Preview />

## Examples [#examples]

Switch presentation variants and identity options, then explore the profile actions.

<Demo />

## Usage [#usage]

```tsx
import { ProfileCardBlock, useAuthSession, useAuthSessionActions } from "@exegia/corpora-ui"

// The signed-in IAuthUser from the shared session drops straight in, and
// signOut clears the session and returns the auth flow to the login step.
const { user } = useAuthSession()
const { signOut } = useAuthSessionActions()

<ProfileCardBlock
  user={user ?? { name: "Jenny Hamilton", username: "@jennycodes", avatar: src }}
  items={[
    { type: "label", label: "Management" },
    { id: "profile", label: "Profile", icon: <UserIcon />, onSelect: () => navigate("/profile") },
    { type: "separator" },
    { id: "sign-out", label: "Log out", icon: <LogOutIcon />, variant: "destructive", onSelect: signOut },
  ]}
/>
```

## API notes [#api-notes]

| Prop                              | Type                                                       | Default                              | Description                                                                                                                                                                                                                                                                                                                                |
| --------------------------------- | ---------------------------------------------------------- | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| user (required)                   | <code>IProfileCardUser</code>                              | —                                    | Identity on the card (\{ name, username?, avatar?, initials?, presence? }). Initials fall back to the name's first and last word.                                                                                                                                                                                                          |
| items                             | <code>TProfileCardItem\[]</code>                           | <code>defaultProfileCardItems</code> | The whole menu, flat: actions (\{ id, label, icon?, shortcut?, disabled?, variant?, onSelect? }) plus \{ type: “separator” } and \{ type: “label”, label } entries. Each run between separators becomes its own group, headed by the label inside it.                                                                                      |
| onSelect                          | <code>() => void \| Promise\<void\&gt</code>               | —                                    | Per item. Returning a promise puts the card in its loading state until it settles; a rejection goes to onError.                                                                                                                                                                                                                            |
| align / side / sideOffset         | <code>"center" \| "start" \| "end" / Side / number</code>  | <code>"center" / "bottom" / 8</code> | Menu placement relative to the card.                                                                                                                                                                                                                                                                                                       |
| menuWidth                         | <code>"content" \| "card"</code>                           | <code>"content"</code>               | “content” sizes the menu to its items; “card” locks it to the trigger's width.                                                                                                                                                                                                                                                             |
| variant                           | <code>"expanded" \| "collapsed"</code>                     | —                                    | collapsed folds the card to its avatar for an icon rail — name, handle and chevron animate to zero width, the avatar stays, title names the tile on hover, the accessible name is unchanged. Controlled when passed; unset, it follows the AnimatedPanel it sits in (a SidebarBlock footer folds with ⌘B on its own), else defaultVariant. |
| defaultVariant / onVariantChange  | <code>"expanded" \| "collapsed" / (variant) => void</code> | <code>"expanded"</code>              | Uncontrolled start value, and the change report (fires for store-driven changes too).                                                                                                                                                                                                                                                      |
| profileCardId                     | <code>string</code>                                        | —                                    | Names this card's slice of the Jotai store: useProfileCardState(id) reads variant / menuOpen / busy, useProfileCardActions(id) folds it or opens its menu from anywhere under ExegiaProvider. Unnamed cards key off useId and are dropped on unmount.                                                                                      |
| presence                          | <code>"online" \| "idle" \| "offline"</code>               | —                                    | Presence badge on the avatar (presence overrides user.presence).                                                                                                                                                                                                                                                                           |
| open / defaultOpen / onOpenChange | <code>boolean / boolean / (open, details) => void</code>   | —                                    | Control the menu, or observe it.                                                                                                                                                                                                                                                                                                           |
| sound                             | <code>boolean</code>                                       | <code>true</code>                    | Press/release cues on the card plus open/close cues on the menu. Inert until the app calls bindSounds().                                                                                                                                                                                                                                   |
