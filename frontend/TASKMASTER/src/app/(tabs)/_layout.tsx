
import React from "react";
import { View, StyleSheet } from "react-native";
import { Tabs } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import TopNavbar from "../../components/Navigation/TopNavbar";

export default function TabLayout() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>

        {/* Static navigation - outside Tabs */}
        <TopNavbar />

        {/* Only the screen content changes */}
        <View style={styles.content}>
          <Tabs
            screenOptions={{
              headerShown: false,
              animation: "fade",
              lazy: true,
              freezeOnBlur: true,
              tabBarStyle: {
                display: "none",
              },
            }}
          >
            <Tabs.Screen name="index" />
            <Tabs.Screen name="tasks" />
            <Tabs.Screen name="ai-generation" />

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
    backgroundColor: "#100D18",
  },

  container: {
    flex: 1,
    backgroundColor: "#100D18",
  },

  content: {
    flex: 1,
  },
});
