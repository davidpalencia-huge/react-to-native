import { View, Text, StyleSheet } from 'react-native';

// Mid level: read id and name from route.params.
// Stretch level: turn this into a chat with the agent.
export default function ChatScreen() {
  return (
    <View style={styles.screen}>
      <Text>Chat screen</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
