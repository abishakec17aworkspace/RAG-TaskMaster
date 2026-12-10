
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight, Clock3 } from "lucide-react-native";

const RED = "#F04452";

const previewTasks = [
  {
    id: "1",
    title: "Team standup",
    time: "9:30 – 10:00 AM",
    color: RED,
  },
  {
    id: "2",
    title: "Write the proposal",
    time: "11:00 AM – 12:45 PM",
    color: "#FF7A83",
  },
  {
    id: "3",
    title: "Lunch with Sam",
    time: "1:00 – 2:00 PM",
    color: "#FFFFFF",
  },
];

export default function TodayTasksTimeline() {
  const router = useRouter();

  return (
    <Pressable
      style={styles.container}
      onPress={() => router.push("/today-tasks" as any)}
    >
      {/* HEADER */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Today's Tasks</Text>
          <Text style={styles.subtitle}>
            Your schedule at a glance
          </Text>
        </View>

        <View style={styles.viewButton}>
          <Text style={styles.viewText}>View all</Text>
          <ChevronRight size={17} color={RED} />
        </View>
      </View>

      {/* TIMELINE */}

      <View style={styles.timeline}>
        {previewTasks.map((task, index) => (
          <View key={task.id} style={styles.taskRow}>
            <View style={styles.timeContainer}>
              <Text style={styles.time}>
                {task.time.split(" – ")[0]}
              </Text>
            </View>

            <View style={styles.indicatorContainer}>
              <View
                style={[
                  styles.dot,
                  { backgroundColor: task.color },
                ]}
              />

              {index !== previewTasks.length - 1 && (
                <View style={styles.line} />
              )}
            </View>

            <View style={styles.taskCard}>
              <Text style={styles.taskTitle}>
                {task.title}
              </Text>

              <View style={styles.taskTime}>
                <Clock3 size={12} color="#A1A1AA" />
                <Text style={styles.taskTimeText}>
                  {task.time}
                </Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* FOOTER */}

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Explore your complete daily schedule
        </Text>
        <ChevronRight size={16} color={RED} />
      </View>
    </Pressable>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#171719",
    borderRadius: 18,
    padding: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#38383D",
  },

  // HEADER

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  subtitle: {
    color: "#999999",
    fontSize: 12,
    marginTop: 4,
  },

  viewButton: {
    flexDirection: "row",
    alignItems: "center",
  },

  viewText: {
    color: RED,
    fontSize: 12,
    fontWeight: "600",
  },

  // TIMELINE

  timeline: {
    gap: 1,
  },

  taskRow: {
    flexDirection: "row",
    minHeight: 65,
  },

  timeContainer: {
    width: 55,
    paddingTop: 12,
  },

  time: {
    color: "#D4D4D4",
    fontSize: 11,
  },

  indicatorContainer: {
    width: 18,
    alignItems: "center",
  },

  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginTop: 13,
    zIndex: 1,
  },

  line: {
    position: "absolute",
    top: 23,
    bottom: -2,
    width: 2,
    backgroundColor: "#494949",
  },

  // TASK CARD

  taskCard: {
    flex: 1,
    backgroundColor: "#222225",
    borderRadius: 12,
    padding: 11,
    marginBottom: 9,
    marginLeft: 9,
    borderWidth: 1,
    borderColor: "#353539",
  },

  taskTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },

  taskTime: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 6,
  },

  taskTimeText: {
    color: "#A1A1AA",
    fontSize: 10,
  },

  // FOOTER

  footer: {
    borderTopWidth: 1,
    borderTopColor: "#38383D",
    marginTop: 8,
    paddingTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  footerText: {
    color: "#D4D4D4",
    fontSize: 11,
  },
});
