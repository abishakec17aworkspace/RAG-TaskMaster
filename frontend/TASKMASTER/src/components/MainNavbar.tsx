
import React from "react";

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

import {
  CirclePlus,
  Bell,
  CircleUserRound,
} from "lucide-react-native";

interface MainNavbarProps {
  onAddTask: () => void;
  onNotifications: () => void;
  onProfile: () => void;
}

export default function MainNavbar({
  onAddTask,
  onNotifications,
  onProfile,
}: MainNavbarProps) {

  return (
    <View style={styles.container}>

      {/* Brand Name */}
      <View style={styles.brandContainer}>
        <Text style={styles.brandText}>
          Kry-Task
        </Text>
      </View>

      {/* Navbar Actions */}
      <View style={styles.actionsContainer}>

        {/* Add Task */}
        <Pressable
          onPress={onAddTask}
          style={styles.iconButton}
        >
          <CirclePlus size={24} color="#6C5CE7" />
        </Pressable>

        {/* Notifications */}
        <Pressable
          onPress={onNotifications}
          style={styles.iconButton}
        >
          <Bell size={24} color="#faf9f9" />
        </Pressable>

        {/* Profile */}
        <Pressable
          onPress={onProfile}
          style={styles.iconButton}
        >
          <CircleUserRound size={26} color="#fcf7f7" />
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    height: 65,
    backgroundColor: "#0603083a",

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    paddingHorizontal: 20,

    // borderBottomWidth: 1,
    // borderBottomColor: "#eeeeee27",
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  brandText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#fafafd",
  },

  actionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
  },

  iconButton: {
    padding: 5,
  },

});
