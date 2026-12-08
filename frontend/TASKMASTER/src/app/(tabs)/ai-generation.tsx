
import React from "react";
import { View, Text, StyleSheet } from "react-native";

export default function AIGenerationScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>AI Generation</Text>
      <Text>Generate tasks using AI.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F4FA",
    padding: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#252238",
  },
});
