# Pocket Agent · Workshop 3: HTML & Navigation in React Native

You're building **Pocket Agent**, a chat with an AI agent. A history of conversations, a chat screen,
and navigation between them. The agent is simulated: no network and no API key.

Today's focus: the markup layer. Core components instead of DOM elements, `FlatList`
instead of `.map()`, and React Navigation instead of URLs.

The app starts broken on purpose: a red error and a slow list.

---

## Opening in Snack

Upload this folder's files into a new project at [snack.expo.dev](https://snack.expo.dev),
or scan the Snack QR with Expo Go. Snack detects `.ts`/`.tsx` automatically.
The React Navigation packages are already in `package.json`. If Snack asks, click "Add dependency".

On Snack with SDK 56, pin `react-native-screens` to exactly `4.18.0`. Newer versions fail to bundle there.
Snack warns that it is not the recommended version. That is expected.

Test on **both** iOS and Android (Snack lets you switch the preview platform).

## If you need help
Paste your Snack link in the call chat and someone will jump in.

Stuck, or just want to see the answer? `cheat-codes/` has copy-paste code for
Base, Mid and Stretch (`01-base.md` … `03-stretch.md`). The bonus has none on purpose.

---

## Levels

| Level | Goal | Files |
|-------|------|-------|
| Base | Fix the `Text` error. Swap `ScrollView` for `FlatList`. | `ChatList.tsx` |
| Mid | Stack navigation Chats → Chat. Pass `id` and `name`. Name in the header. | `App.tsx`, `ChatList.tsx`, `ChatScreen.tsx` |
| Stretch | Chat with the agent: inverted `FlatList`, `TextInput`, send button, typing indicator. | `ChatScreen.tsx` |
| Bonus | Tabs, pull to refresh, Modal. See `BONUS.md`. | on your own |

---

## What's already built

Fake data (500 conversations, a few messages), the simulated agent (`getAgentReply` in `data.ts`),
styles and the `SettingsScreen` placeholder. You only touch the markup and navigation layer.
