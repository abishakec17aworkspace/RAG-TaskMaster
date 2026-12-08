
import React from "react";
import { Tabs } from "expo-router";

import {
  LayoutDashboard,
  ListChecks,
  Users,
  Sparkles,
} from "lucide-react-native";

import { Alert, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import MainNavbar from "../../components/MainNavbar";

export default function TabLayout() {
  const handleAddTask = () => {
    Alert.alert("Add Task", "Create a new task.");
  };

  const handleNotifications = () => {
    Alert.alert("Notifications", "Your notifications will appear here.");
  };

  const handleProfile = () => {
    Alert.alert("Profile", "Your profile will appear here.");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Tabs
        screenOptions={{
          headerShown: true,

          animation: "fade",
          lazy: true,
          freezeOnBlur: true,

          // Transparent header
          headerTransparent: true,
          header: () => (
            <View style={styles.header}>
              <MainNavbar
                onAddTask={handleAddTask}
                onNotifications={handleNotifications}
                onProfile={handleProfile}
              />
            </View>
          ),

          // Tab bar
          tabBarActiveTintColor: "#6C5CE7",
          tabBarInactiveTintColor: "#888888",

          tabBarStyle: {
            height: 120,
            backgroundColor: "#FFFFFF",
            borderTopWidth: 1,
            borderTopColor: "#EEEEEE",
            paddingTop: 8,
            paddingBottom: 5,
          },

          tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: "600",
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Overview",
            tabBarIcon: ({ color }) => (
              <LayoutDashboard size={23} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="tasks"
          options={{
            title: "My Tasks",
            tabBarIcon: ({ color }) => (
              <ListChecks size={23} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="groups"
          options={{
            title: "Groups",
            tabBarIcon: ({ color }) => (
              <Users size={23} color={color} />
            ),
          }}
        />

        <Tabs.Screen
          name="ai-generation"
          options={{
            title: "AI Generation",
            tabBarIcon: ({ color }) => (
              <Sparkles size={23} color={color} />
            ),
          }}
        />
      </Tabs>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },

  header: {
    backgroundColor: "transparent",
  },
});
