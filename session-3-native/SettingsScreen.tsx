import { View, Text, StyleSheet } from 'react-native';

// BONUS 3: add a "Log out" button that opens a Modal asking for confirmation.
export default function SettingsScreen() {
  return (
    <View style={styles.screen}>
      <Text>Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
