import { useState } from 'react';
import { Modal, Pressable, View, Text, StyleSheet } from 'react-native';

export default function SettingsScreen() {
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <View style={styles.screen}>
      <Pressable onPress={() => setConfirmOpen(true)}>
        <Text style={styles.danger}>Clear history</Text>
      </Pressable>

      <Modal
        visible={confirmOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmOpen(false)}
      >
        <View style={styles.backdrop}>
          <View style={styles.card}>
            <Text style={styles.title}>Clear all conversations?</Text>
            <View style={styles.actions}>
              <Pressable onPress={() => setConfirmOpen(false)}>
                <Text style={styles.cancel}>Cancel</Text>
              </Pressable>
              <Pressable onPress={() => setConfirmOpen(false)}>
                <Text style={styles.danger}>Clear</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  danger: { color: '#d63031', fontSize: 18, fontWeight: '600' },
  cancel: { color: '#333', fontSize: 18 },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 14, gap: 20, minWidth: 260 },
  title: { fontWeight: '700', fontSize: 18 },
  actions: { flexDirection: 'row', justifyContent: 'space-between' },
});
