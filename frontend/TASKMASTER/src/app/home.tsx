
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Alert,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

import {
  LayoutDashboard,
  ListChecks,
  Bot,
} from "lucide-react-native";

import MainNavbar from "../components/MainNavbar";

export default function HomeScreen() {

  // Currently selected tab
  const [activeTab, setActiveTab] = useState("Overview");

  // Navbar actions
  const handleAddTask = () => {
    Alert.alert("Add Task", "Task creation will be implemented soon.");
  };

  const handleNotifications = () => {
    Alert.alert("Notifications", "Your notifications will appear here.");
  };

  const handleProfile = () => {
    Alert.alert("Profile", "Your profile page will appear here.");
  };

  // Main content based on selected tab
  const renderContent = () => {

    switch (activeTab) {

      case "Overview":
        return (
          <View>
            <Text style={styles.heading}>Welcome Back!</Text>

            <Text style={styles.subtitle}>
              Manage your tasks and stay productive.
            </Text>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                Today's Overview
              </Text>

              <Text style={styles.cardDescription}>
                Your dashboard content will appear here.
              </Text>
            </View>
          </View>
        );

      case "My Tasks":
        return (
          <View>
            <Text style={styles.heading}>My Tasks</Text>

            <Text style={styles.subtitle}>
              Manage all your tasks in one place.
            </Text>
          </View>
        );

      case "AI Assistant":
        return (
          <View>
            <Text style={styles.heading}>AI Assistant</Text>

            <Text style={styles.subtitle}>
              Ask your AI assistant about your tasks.
            </Text>
          </View>
        );

      default:
        return null;
    }
  };

  return (

    <SafeAreaView
      style={styles.container}
      edges={["top", "bottom"]}
    >

      {/* Fixed Top Navbar */}
      <MainNavbar
        onAddTask={handleAddTask}
        onNotifications={handleNotifications}
        onProfile={handleProfile}
      />

      {/* Scrollable Main Content */}
      <ScrollView
        style={styles.content}
        contentContainerStyle={styles.contentContainer}
        showsVerticalScrollIndicator={false}
      >
        {renderContent()}
      </ScrollView>

      {/* Fixed Bottom Navigation */}
      <View style={styles.bottomNavbar}>

        {/* Overview */}
        <Pressable
          style={styles.tab}
          onPress={() => setActiveTab("Overview")}
        >
          <LayoutDashboard
            size={23}
            color={
              activeTab === "Overview"
                ? "#6C5CE7"
                : "#888888"
            }
          />

          <Text
            style={[
              styles.tabText,
              activeTab === "Overview" && styles.activeTabText,
            ]}
          >
            Overview
          </Text>
        </Pressable>

        {/* My Tasks */}
        <Pressable
          style={styles.tab}
          onPress={() => setActiveTab("My Tasks")}
        >
          <ListChecks
            size={23}
            color={
              activeTab === "My Tasks"
                ? "#6C5CE7"
                : "#888888"
            }
          />

          <Text
            style={[
              styles.tabText,
              activeTab === "My Tasks" && styles.activeTabText,
            ]}
          >
            My Tasks
          </Text>
        </Pressable>

        {/* AI Assistant */}
        <Pressable
          style={styles.tab}
          onPress={() => setActiveTab("AI Assistant")}
        >
          <Bot
            size={23}
            color={
              activeTab === "AI Assistant"
                ? "#6C5CE7"
                : "#888888"
            }
          />

          <Text
            style={[
              styles.tabText,
              activeTab === "AI Assistant" && styles.activeTabText,
            ]}
          >
            AI Assistant
          </Text>
        </Pressable>

      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F5F4FA",
  },

  content: {
    flex: 1,
  },

  contentContainer: {
    padding: 20,
    flexGrow: 1,
  },

  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#252238",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 14,
    color: "#77718B",
    marginBottom: 22,
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 15,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#252238",
    marginBottom: 8,
  },

  cardDescription: {
    fontSize: 14,
    color: "#77718B",
  },

  bottomNavbar: {
    height: 70,
    backgroundColor: "#FFFFFF",

    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",

    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },

  tabText: {
    fontSize: 11,
    color: "#888888",
  },

  activeTabText: {
    color: "#6C5CE7",
    fontWeight: "bold",
  },

});
