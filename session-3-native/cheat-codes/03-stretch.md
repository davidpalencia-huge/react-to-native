# Stretch · A real chat

Replace `ChatScreen.tsx`. Nothing else changes.

## `ChatScreen.tsx`

```tsx
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  TextInput,
  View,
  Text,
  StyleSheet,
} from 'react-native';
import { useHeaderHeight } from '@react-navigation/elements';
import { getMessages, type Message } from './data';

export default function ChatScreen() {
  const headerHeight = useHeaderHeight();
  const [messages, setMessages] = useState<Message[]>(getMessages());
  const [text, setText] = useState('');

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages(prev => [{ id: String(Date.now()), text: trimmed, mine: true }, ...prev]);
    setText('');
  };

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={headerHeight}
    >
      <FlatList
        data={messages}
        inverted
        keyExtractor={m => m.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.mine ? styles.mine : styles.theirs]}>
            <Text style={item.mine && styles.mineText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Message"
        />
        <Pressable
          onPress={send}
          style={({ pressed }) => [styles.send, pressed && styles.sendPressed]}
        >
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  list: { padding: 12, gap: 8 },
  bubble: { maxWidth: '75%', padding: 10, borderRadius: 14 },
  mine: { alignSelf: 'flex-end', backgroundColor: '#6c5ce7' },
  mineText: { color: '#fff' },
  theirs: { alignSelf: 'flex-start', backgroundColor: '#eee' },
  inputRow: {
    flexDirection: 'row',
    padding: 8,
    paddingBottom: 16,
    gap: 8,
    borderTopWidth: 1,
    borderColor: '#eee',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  send: {
    backgroundColor: '#6c5ce7',
    borderRadius: 20,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  sendPressed: { opacity: 0.6 },
  sendText: { color: '#fff', fontWeight: '600' },
});
```

## Why

| Web | React Native |
|-----|--------------|
| `<input onChange={e => set(e.target.value)}>` | `<TextInput onChangeText={set} />` (a string, not an event) |
| `<button onClick>` | `<Pressable onPress>` (no default look, you style `pressed`) |
| `column-reverse` list + scroll to bottom | `FlatList inverted` (newest first in the array) |
| keyboard resizes the viewport | `KeyboardAvoidingView` + `keyboardVerticalOffset` |

`messages` is stored newest first. With `inverted`, index 0 sits at the bottom, so a new message is `[new, ...prev]`.
`useHeaderHeight` gives the header size, so the input is not hidden under the keyboard on iOS.
