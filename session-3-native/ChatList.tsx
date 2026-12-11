import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { chats } from './data';

export default function ChatList() {
  return (
    <ScrollView style={styles.screen}>
      {chats.map(chat => (
        <View key={chat.id} style={styles.row}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{chat.name[0]}</Text>
          </View>
          <View style={styles.body}>
            {chat.name}
            <Text style={styles.last}>{chat.last}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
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
