# Stretch · Chat with the agent

Replace `ChatScreen.tsx`. Nothing else changes. The agent is simulated: `getAgentReply` in `data.ts` matches keywords, so there is no network and no API key.

Try asking: "hello", "my list is slow", "how do I navigate between screens", "what replaces a div".

## `ChatScreen.tsx`

```tsx
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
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
import { getAgentReply, getMessages, type Message } from './data';

export default function ChatScreen() {
  const headerHeight = useHeaderHeight();
  const [messages, setMessages] = useState<Message[]>(getMessages());
  const [text, setText] = useState('');
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const send = () => {
    const trimmed = text.trim();
    if (!trimmed || typing) return;
    setMessages(prev => [{ id: `u${Date.now()}`, role: 'user', text: trimmed }, ...prev]);
    setText('');
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages(prev => [
        { id: `a${Date.now()}`, role: 'agent', text: getAgentReply(trimmed) },
        ...prev,
      ]);
      setTyping(false);
    }, 1200);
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
        ListHeaderComponent={
          typing ? (
            <View style={[styles.bubble, styles.agent, styles.typing]}>
              <ActivityIndicator />
            </View>
          ) : undefined
        }
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.user : styles.agent]}>
            <Text style={item.role === 'user' && styles.userText}>{item.text}</Text>
          </View>
        )}
      />
      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={text}
          onChangeText={setText}
          placeholder="Ask the agent"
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
  bubble: { maxWidth: '80%', padding: 10, borderRadius: 14 },
  user: { alignSelf: 'flex-end', backgroundColor: '#6c5ce7' },
  userText: { color: '#fff' },
  agent: { alignSelf: 'flex-start', backgroundColor: '#eee' },
  typing: { paddingHorizontal: 18 },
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
| loading spinner | `ActivityIndicator` (the native one) |
| keyboard resizes the viewport | `KeyboardAvoidingView` + `keyboardVerticalOffset` |

`messages` is stored newest first. With `inverted`, index 0 sits at the bottom, so a new message is `[new, ...prev]`.
`ListHeaderComponent` of an inverted list also sits at the bottom, which is where the typing indicator goes.
`useHeaderHeight` gives the header size, so the input is not hidden under the keyboard on iOS.
