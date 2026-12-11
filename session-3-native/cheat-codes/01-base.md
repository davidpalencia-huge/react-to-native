# Base · Fix the error, then FlatList

Run the starter. Red screen: `Text strings must be rendered within a <Text> component.`

## Step 1 · Fix the error (live, 1 min)

In `ChatList.tsx`, the row body has a loose string. Wrap it:

```tsx
<Text style={styles.name}>{chat.name}</Text>
```

The list now shows. Scroll fast with 500 rows: it works, but every row is drawn at once. That is the Android freeze from the story.

## Step 2 · ScrollView → FlatList (live, 3 min)

Replace the whole component. `styles` stays the same.

## `ChatList.tsx`

```tsx
import { FlatList, View, Text, StyleSheet } from 'react-native';
import { chats } from './data';

export default function ChatList() {
  return (
    <FlatList
      style={styles.screen}
      data={chats}
      keyExtractor={chat => chat.id}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{item.name[0]}</Text>
          </View>
          <View style={styles.body}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.last}>{item.last}</Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  row: { flexDirection: 'row', alignItems: 'center', padding: 12, gap: 12 },
  pressed: { backgroundColor: '#f0f0f5' },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#6c5ce7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  body: { flex: 1 },
  name: { fontWeight: '600', fontSize: 16 },
  last: { color: '#666', marginTop: 2 },
});
```

## Why

| Web | React Native |
|-----|--------------|
| text inside any `div` | text only inside `<Text>` |
| `<ul>` + `.map()` | `FlatList` |
| `key` on the mapped element | `keyExtractor` |
| `.map(chat => ...)` body | `renderItem={({ item }) => ...}` |

`ScrollView` draws all 500 rows. `FlatList` draws what is on screen and recycles rows.
