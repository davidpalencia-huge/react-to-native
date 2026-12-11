# Bonus · Pocket Agent (on your own)

No cheat code. Finish Base, Mid and Stretch first. Then try these three.
The slides have everything you need: 16, 19, 22.

## 1 · Tabs

Two tabs: **Chats** and **Settings**. Opening a conversation must still push `Chat` on top, and back returns to the tabs.

- `@react-navigation/bottom-tabs` is already installed.
- `createBottomTabNavigator`, `Tab.Navigator`, `Tab.Screen`.
- Put the tabs inside the stack as one screen. Hide the stack header for that screen: `headerShown: false`.

## 2 · Pull to refresh

Pull down on the conversation list and show the native spinner for one second.

- `FlatList` takes `refreshing` and `onRefresh`.
- You need one `useState<boolean>`.

## 3 · Modal

In `SettingsScreen.tsx`, add a **Clear history** button. It opens a `Modal` that asks "Clear all conversations?" with Cancel and Clear.

- `Modal` takes `visible`, `transparent`, `animationType` and `onRequestClose`.
- A dim backdrop is just a `View` with `flex: 1` and `rgba(0,0,0,0.4)`.

Compare with the `solution/session-03-pocket-chat` branch when you are done.
