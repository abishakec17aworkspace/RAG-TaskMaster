
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import { useRouter, usePathname } from "expo-router";

import {
  LayoutDashboard,
  ListChecks,
  Sparkles,
  CirclePlus,
  Bell,
  CircleUserRound,
} from "lucide-react-native";

export default function TopNavbar() {
  const router = useRouter();
  const pathname = usePathname();

  const activeTab = pathname.endsWith("/tasks")
    ? "tasks"
    : pathname.endsWith("/ai-generation")
    ? "ai"
    : "dashboard";

  const navigationItems = [
    {
      id: "dashboard",
      title: "Dashboard",
      icon: LayoutDashboard,
      route: "/(tabs)",
    },
    {
      id: "tasks",
      title: "All Tasks",
      icon: ListChecks,
      route: "/(tabs)/tasks",
    },
    {
      id: "ai",
      title: "AI Assistant",
      icon: Sparkles,
      route: "/(tabs)/ai-generation",
    },
  ];

  const handleNotifications = () => {
    Alert.alert("Notifications", "Your notifications will appear here.");
  };

  const handleProfile = () => {
    Alert.alert("Profile", "Your profile will appear here.");
  };

  return (
    <View style={styles.container}>

      {/* Brand and Action Icons */}
      <View style={styles.topRow}>
        <View style={styles.brandContainer}>
          <Text style={styles.brand}>Kry-Task</Text>
          <Text style={styles.tagline}>PRODUCTIVITY WORKSPACE</Text>
        </View>

        <View style={styles.actionsContainer}>
          {/* Add Task */}
          <Pressable
            style={styles.iconButton}
            onPress={() => router.push("/add-task")}
          >
            <CirclePlus size={22} color="#FFFFFF" />
          </Pressable>

          {/* Notifications */}
          <Pressable
            style={styles.iconButton}
            onPress={handleNotifications}
          >
            <Bell size={21} color="#FFFFFF" />
          </Pressable>

          {/* Profile */}
          <Pressable
            style={styles.iconButton}
            onPress={handleProfile}
          >
            <CircleUserRound size={23} color="#FFFFFF" />
          </Pressable>
        </View>
      </View>

      {/* Navigation Tabs */}
      <View style={styles.navigationContainer}>
        {navigationItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;

          return (
            <Pressable
              key={item.id}
              onPress={() => router.navigate(item.route as any)}
              style={[
                styles.navItem,
                isActive && styles.activeNavItem,
              ]}
            >
              <Icon
                size={17}
                color={isActive ? "#FFFFFF" : "#A9A1B7"}
              />

              <Text
                style={[
                  styles.navText,
                  isActive && styles.activeNavText,
                ]}
              >
                {item.title}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#100D18",
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#292236",
  },

  topRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  brandContainer: {
    flex: 1,
  },

  brand: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: 0.3,
  },

  tagline: {
    color: "#827A90",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginTop: 3,
  },

  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
  },

  iconButton: {
    padding: 5,
  },

  navigationContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#211A30",
    borderRadius: 12,
    padding: 4,
    gap: 3,
  },

  navItem: {
    flex: 1,
    minHeight: 39,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 9,
    paddingHorizontal: 5,
  },

  activeNavItem: {
    backgroundColor: "#7654D6",
  },

  navText: {
    color: "#A9A1B7",
    fontSize: 11,
    fontWeight: "600",
  },

  activeNavText: {
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
