
import React from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { ChevronRight, Clock3 } from "lucide-react-native";

const previewTasks = [
  {
    id: "1",
    title: "Team standup",
    time: "9:30 – 10:00 AM",
    color: "#A78BFA",
  },
  {
    id: "2",
    title: "Write the proposal",
    time: "11:00 AM – 12:45 PM",
    color: "#A78BFA",
  },
  {
    id: "3",
    title: "Lunch with Sam",
    time: "1:00 – 2:00 PM",
    color: "#22C3EE",
  },
];

export default function TodayTasksTimeline() {
  const router = useRouter();

  return (
    <Pressable
      style={styles.container}
      onPress={() => router.push("/today-tasks" as any)}
    >
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Today's Tasks</Text>
          <Text style={styles.subtitle}>Your schedule at a glance</Text>
        </View>

        <View style={styles.viewButton}>
          <Text style={styles.viewText}>View all</Text>
          <ChevronRight size={17} color="#A78BFA" />
        </View>
      </View>

      <View style={styles.timeline}>
        {previewTasks.map((task, index) => (
          <View key={task.id} style={styles.taskRow}>
            <View style={styles.timeContainer}>
              <Text style={styles.time}>{task.time.split(" – ")[0]}</Text>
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
              <Text style={styles.taskTitle}>{task.title}</Text>
              <View style={styles.taskTime}>
                <Clock3 size={12} color="#B8B2C5" />
                <Text style={styles.taskTimeText}>{task.time}</Text>
              </View>
            </View>
          </View>
        ))}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Explore your complete daily schedule
        </Text>
        <ChevronRight size={16} color="#A78BFA" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(28, 20, 43, 0.32)",
    borderRadius: 18,
    padding: 16,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },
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
    color: "#B8B2C5",
    fontSize: 12,
    marginTop: 4,
  },
  viewButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  viewText: {
    color: "#A78BFA",
    fontSize: 12,
    fontWeight: "600",
  },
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
    color: "#D1CADB",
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
    backgroundColor: "#51416D",
  },
  taskCard: {
    flex: 1,
    backgroundColor: "rgba(22, 9, 9, 0.28)",
    borderRadius: 12,
    padding: 11,
    marginBottom: 9,
    marginLeft: 9,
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
    color: "#B8B2C5",
    fontSize: 10,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.10)",
    marginTop: 8,
    paddingTop: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  footerText: {
    color: "#C7B8E8",
    fontSize: 11,
  },
});
