
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Image,
} from "react-native";
import { useRouter } from "expo-router";

import Landing from "../../assets/images/Kry-Task.png";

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

      {/* Login Button */}
      <Pressable
        onPress={handleGetStarted}
        style={styles.loginButton}
      >
        <Text style={styles.loginText}>Login</Text>
      </Pressable>

      {/* Bottom Content */}
<View style={styles.content}>

  <Text style={styles.subtitle}>
    Manage your tasks smarter.
  </Text>

  <View style={styles.descriptionContainer}>

    <Text style={styles.description}>
      Plan smarter. Stay organized. Get things done.
      TaskMaster brings your tasks, projects, and
      priorities together in one place so you can
      focus on what truly matters.
    </Text>

    <Pressable
      onPress={handleGetStarted}
      style={styles.arrowButton}
    >
      <Text style={styles.arrowText}>↗</Text>
    </Pressable>

  </View>

</View>

    </View>
  );
}


  /* Paragraph + Arrow Side by Side */
  const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#070707",
  },

  backgroundImage: {
    position: "absolute",
    width: "100%",
    height: "100%",
  },

  /* Login Button */
  loginButton: {
    position: "absolute",
    top: 55,
    right: 24,
    zIndex: 2,
    paddingVertical: 10,
    paddingHorizontal: 22,
    borderRadius: 22,
    backgroundColor: "rgb(20, 20, 20)",
  },

  loginText: {
    color: "#ec0f0faf",
    fontSize: 14,
    fontWeight: "600",
  },

  /* Bottom Content */
  content: {
    position: "absolute",
    bottom: 60,
    left: 10,
    right: 10,
    paddingHorizontal: 22,
    paddingVertical: 28,
    borderRadius: 24,
  },

  subtitle: {
    marginTop: 6,
    fontSize: 14,
    color: "#E2E8F0",
  },

  /* Paragraph + Arrow Side by Side */
  descriptionContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 15,
    marginTop: 12,
  },

  description: {
    flex: 1,
    fontSize: 12,
    lineHeight: 19,
    color: "#CBD5E1",
  },

  /* Circular Arrow Button */
  arrowButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#f70606",
    justifyContent: "center",
    alignItems: "center",
    elevation: 6,
  },

  arrowText: {
    color: "#FFFFFF",
    fontSize: 36,
    fontWeight: "bold",
  },

});