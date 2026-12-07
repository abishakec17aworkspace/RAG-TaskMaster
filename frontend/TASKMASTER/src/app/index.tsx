
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
} from "react-native";
import { useRouter } from "expo-router";

import Landing from "../../assets/images/Landing.jpg";

export default function HomeScreen() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.navigate({
      pathname: "/(auth)/auth",
      params: { mode: "login" },
    });
  };

  return (
    <View style={styles.container}>

      {/* Background Image */}
      <Image
        source={Landing}
        style={styles.backgroundImage}
        resizeMode="cover"
      />

      {/* Landing Page Content */}
      <View style={styles.content}>
        <Text style={styles.title}>TASKMASTER</Text>

        <Text style={styles.subtitle}>
          Manage your tasks smarter.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Today's Tasks
          </Text>

          <Text style={styles.description}>
            Complete NativeWind configuration
          </Text>

          <Pressable
            onPress={handleGetStarted}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              Get Started
            </Text>
          </Pressable>
        </View>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0b0b14",
  },

  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#0c0202",
  },

  subtitle: {
    marginTop: 12,
    fontSize: 16,
    color: "#94A3B8",
  },

  card: {
    width: "100%",
    marginTop: 32,
    padding: 20,
    backgroundColor: "#1e293b6b",
    borderRadius: 16,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  description: {
    marginTop: 8,
    fontSize: 14,
    color: "#CBD5E1",
  },

  button: {
    marginTop: 20,
    padding: 16,
    backgroundColor: "#00000049",
    borderRadius: 12,
  },

  buttonText: {
    textAlign: "center",
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
