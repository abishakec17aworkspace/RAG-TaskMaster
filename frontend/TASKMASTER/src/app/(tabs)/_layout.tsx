
import React from "react";

import {
  Tabs,
} from "expo-router";

import {
  SafeAreaView,
} from "react-native-safe-area-context";

import {
  StyleSheet,
} from "react-native";

import TopNavbar from "../../components/Navigation/TopNavbar";

export default function TabLayout() {
  return (
    <SafeAreaView
      style={styles.container}
      edges={["top"]}
    >
      <TopNavbar />

      <Tabs
        initialRouteName="ai-generation"
        screenOptions={{
          headerShown: false,

          tabBarStyle: {
            display: "none",
          },
        }}
      >
        <Tabs.Screen
          name="ai-generation"
        />

        <Tabs.Screen
          name="tasks"
        />

        <Tabs.Screen
          name="index"
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#080808",
  },
});
