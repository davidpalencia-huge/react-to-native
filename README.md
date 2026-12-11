# React → React Native Workshop

A 4-workshop series that bridges React fluency to React Native capability.
Each workshop has its own exercise app, focused on the layer it teaches:
Workshop 1 uses **Dev Directory**, Workshop 2 uses **Card Vault**, Workshop 3 uses **Pocket Agent**.

## Workshops

| Branch | Workshop | App | Tool | Focus |
|--------|----------|-----|------|-------|
| `main` | Workshop 1 · JS/TS | Dev Directory | Snack | Hooks, context, async patterns, first native-only API |
| `session-2` | Workshop 2 · CSS | Card Vault | Snack | StyleSheet, Flexbox, platform styles, animation |
| `session-3` | Workshop 3 · HTML | Pocket Agent | Snack + Expo Go | Components, FlatList, Navigation |
| `session-4` | Workshop 4 · Hardware | — | Local + Expo Go | Camera, location, permissions |

## Solutions

Each workshop has an exercise branch and a solution branch. Both use the same
folder name, so you can diff them directly.

| Workshop | Exercise | Solution |
|----------|----------|----------|
| 1 | `main` → `session-1-native/` | `solution/session-01-native-patterns` |
| 2 | `session-2` → `session-2-native/` | `solution/session-02-card-vault` |
| 3 | `session-3` → `session-3-native/` | `solution/session-03-pocket-chat` |

Workshop 2 also has a live-coding demo branch, `demo/session-02-card-vault`: the finished app
without the Legendary rarity, plus `cheat-codes/live-legendary.md` to add it step by step.
The exercise branch (`session-2`) starts without Legendary too.

On the exercise branch, `session-N-native/cheat-codes/` has copy-paste answers for every step.

## Facilitator material

`docs/` on `main` holds the speeches and participant toolkits for each workshop.

## Opening in Snack

Upload the workshop folder (`session-1-native/`, `session-2-native/` or `session-3-native/`) into a new
project at [snack.expo.dev](https://snack.expo.dev), or scan the Snack QR with Expo Go.
