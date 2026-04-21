import { StyleSheet,Text, View } from "react-native";
function WelcomeMessage() {
  return (
    <Text style={styles.title}>Hello NTUB.</Text>
  );
}
export default function Index() {
  return (
    <View
      style={styles.container}
    >
      <Text style={styles.title}>Hello NTUB.</Text>
    </View>
  );
}
