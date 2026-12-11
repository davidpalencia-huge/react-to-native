# Pocket Chat · Workshop 3: HTML & Navigation in React Native

You're building **Pocket Chat**, a fake chat app. A list of chats, a chat screen, and
navigation between them.

Today's focus: the markup layer. Core components instead of DOM elements, `FlatList`
instead of `.map()`, and React Navigation instead of URLs.

The app starts broken on purpose: a red error and a slow list.

---

## Opening in Snack

Upload this folder's files into a new project at [snack.expo.dev](https://snack.expo.dev),
or scan the Snack QR with Expo Go. Snack detects `.ts`/`.tsx` automatically.
The React Navigation packages are already in `package.json`. If Snack asks, click "Add dependency".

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
| Stretch | Real chat: inverted `FlatList`, `TextInput`, send button. | `ChatScreen.tsx` |
| Bonus | Tabs, pull to refresh, Modal. See `BONUS.md`. | on your own |

---

## What's already built

Fake data (500 chats, a few messages), styles and the `SettingsScreen` placeholder.
You only touch the markup and navigation layer.
