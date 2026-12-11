# Mid · Stack navigation with params

Order: `App.tsx` first, then `ChatList.tsx`, then `ChatScreen.tsx`. `types.ts` already exists.

## `App.tsx`

```tsx
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ChatList from './ChatList';
import ChatScreen from './ChatScreen';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Chats" component={ChatList} />
        <Stack.Screen
          name="Chat"
          component={ChatScreen}
          options={({ route }) => ({ title: route.params.name })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
```

## `ChatList.tsx`

```tsx
import { FlatList, Pressable, View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { chats } from './data';
import type { RootStackParamList } from './types';

type Props = NativeStackScreenProps<RootStackParamList, 'Chats'>;

export default function ChatList({ navigation }: Props) {
  return (
    <FlatList
      style={styles.screen}
      data={chats}
      keyExtractor={chat => chat.id}
      renderItem={({ item }) => (
        <Pressable
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
          onPress={() => navigation.navigate('Chat', { id: item.id, name: item.name })}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>AI</Text>
          </View>
          <View style={styles.body}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.last}>{item.last}</Text>
          </View>
        </Pressable>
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
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  body: { flex: 1 },
  name: { fontWeight: '600', fontSize: 16 },
  last: { color: '#666', marginTop: 2 },
});
```

## `ChatScreen.tsx`

```tsx
import { View, Text, StyleSheet } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from './types';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

export default function ChatScreen({ route }: Props) {
  const { id, name } = route.params;

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>{name}</Text>
      <Text>Conversation #{id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 6 },
  title: { fontWeight: '700', fontSize: 18 },
});
```

## Why

| Web | React Native |
|-----|--------------|
| `<a href="/chat/42">` | `navigation.navigate('Chat', { id })` |
| `useParams()` | `route.params` |
| `<title>` | `options={({ route }) => ({ title: ... })}` |
| browser back button | native stack header back + swipe back |

## Traps

- Title does not change: `options` must be a function `({ route }) => ...`, not an object.
- Pass `id` and `name`, not the whole conversation object.
- `ChatList` has no `navigation` prop? It must be registered as a `Stack.Screen`, not rendered by hand.
