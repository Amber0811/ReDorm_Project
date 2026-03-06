import { StyleSheet, Text, View } from "react-native";

export default function Cart() {
  return (
    <View style={styles.container}>
      <Text>This is gonna be the cart screen of the app.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
