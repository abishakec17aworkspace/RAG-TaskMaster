
import React from "react";
import { View, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import TopNavbar from "../../components/Navigation/TopNavbar";

export default function TabLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <TopNavbar />

        <View style={styles.content}>
          <Tabs
            screenOptions={{
              headerShown: false,
              animation: "fade",
              lazy: true,
              freezeOnBlur: true,
              sceneStyle: {
                backgroundColor: "#FFFFFF",
              },
              tabBarStyle: {
                display: "none",
              },
            }}
          >
            <Tabs.Screen name="ai-generation" />
            <Tabs.Screen name="index" />
            <Tabs.Screen name="tasks" />

            <Tabs.Screen
              name="groups"
              options={{
                href: null,
              }}
            />
          </Tabs>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  content: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
