# Pocket Agent · Workshop 3: HTML & Navigation in React Native — SOLUTION

Solved version of the Workshop 3 exercise. The exercise branch is `session-3`;
this branch has every step completed, including the bonus.

---

## Opening in Snack

Upload this folder's files into a new project at [snack.expo.dev](https://snack.expo.dev),
or scan the Snack QR with Expo Go. The React Navigation packages are in `package.json`.
On Snack with SDK 56, pin `react-native-screens` to exactly `4.18.0`.

---

## What the app does

| Screen | What you can do |
|--------|-----------------|
| **Chats** (tab) | Scroll 500 conversations with `FlatList` · pull to refresh · open one |
| **Settings** (tab) | Clear history button that opens a confirmation `Modal` |
| **Chat** (stack) | Title in the header · inverted `FlatList` · send messages · typing indicator while the simulated agent replies |

The agent is simulated: `getAgentReply` in `data.ts` matches keywords. No network, no API key.

---

## Navigation

A native stack holds `Tabs` and `Chat`. `Tabs` is a bottom tab navigator (Chats, Settings) with
`headerShown: false` on the stack screen, so there is only one header. `Chat` sits on top of the tabs,
so back returns to them. Params carry `id` and `name`; the header title comes from `route.params.name`.

---

## Levels

| Level | Where |
|-------|-------|
| Base | `ChatList.tsx`: `<Text>` around the name, `FlatList` instead of `ScrollView` |
| Mid | `App.tsx`, `ChatList.tsx`, `ChatScreen.tsx`: stack, params, header title |
| Stretch | `ChatScreen.tsx`: inverted `FlatList`, `TextInput`, `Pressable` send, `ActivityIndicator` |
| Bonus | `App.tsx` tabs · `ChatList.tsx` refresh · `SettingsScreen.tsx` Modal |
