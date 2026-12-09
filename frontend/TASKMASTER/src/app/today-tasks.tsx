
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  Clock3,
  Circle,
  CheckCircle2,
  Sparkles,
  CalendarDays,
  Flag,
} from "lucide-react-native";

const initialTasks = [
  {
    id: "1",
    title: "Team standup",
    time: "9:30 – 10:00 AM",
    category: "Meeting",
    priority: "Medium",
    color: "#A78BFA",
    completed: true,
  },
  {
    id: "2",
    title: "Write the proposal",
    time: "11:00 AM – 12:45 PM",
    category: "Work",
    priority: "High",
    color: "#A78BFA",
    completed: false,
  },
  {
    id: "3",
    title: "Lunch with Sam",
    time: "1:00 – 2:00 PM",
    category: "Personal",
    priority: "Low",
    color: "#22C3EE",
    completed: false,
  },
  {
    id: "4",
    title: "Get my prescription",
    time: "2:30 – 2:45 PM",
    category: "Personal",
    priority: "High",
    color: "#22C3EE",
    completed: false,
  },
  {
    id: "5",
    title: "Expense report",
    time: "3:00 – 3:30 PM",
    category: "Work",
    priority: "Medium",
    color: "#22C3EE",
    completed: false,
  },
  {
    id: "6",
    title: "Finish the pitch deck",
    time: "4:00 – 5:30 PM",
    category: "Project",
    priority: "High",
    color: "#A78BFA",
    completed: false,
  },
];

export default function TodayTasksScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState(initialTasks);

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const toggleTask = (id: string) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <ArrowLeft size={21} color="#FFFFFF" />
            </Pressable>

            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>
                Today's Schedule
              </Text>
              <Text style={styles.headerSubtitle}>
                Your complete daily timeline
              </Text>
            </View>
          </View>

          {/* Date */}
          <View style={styles.dateCard}>
            <View style={styles.dateIcon}>
              <CalendarDays size={21} color="#A78BFA" />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.dateTitle}>
                {new Date().toLocaleDateString("en-IN", {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </Text>
              <Text style={styles.dateSubtitle}>
                Stay focused and make today productive.
              </Text>
            </View>
          </View>

          {/* Summary */}
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryNumber}>
                {tasks.length}
              </Text>
              <Text style={styles.summaryLabel}>Total Tasks</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryNumber}>
                {completedCount}
              </Text>
              <Text style={styles.summaryLabel}>Completed</Text>
            </View>

            <View style={styles.summaryCard}>
              <Text style={styles.summaryNumber}>
                {tasks.length - completedCount}
              </Text>
              <Text style={styles.summaryLabel}>Remaining</Text>
            </View>
          </View>

          {/* Timeline heading */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Task Timeline
            </Text>
            <Text style={styles.sectionCaption}>
              {tasks.length} scheduled
            </Text>
          </View>

          {/* Timeline */}
          <View style={styles.timeline}>
            {tasks.map((task, index) => (
              <View
                key={task.id}
                style={[
                  styles.timelineRow,
                  !task.completed && styles.pendingTask,
                  task.completed && styles.completedTask,
                ]}
              >
                {/* Time column */}
                <View style={styles.timeColumn}>
                  <Text style={styles.timeText}>
                    {task.time.split(" – ")[0]}
                  </Text>
                </View>

                {/* Timeline column */}
                <View style={styles.indicatorColumn}>
                  <View
                    style={[
                      styles.timelineDot,
                      { borderColor: task.color },
                      task.completed && {
                        backgroundColor: task.color,
                      },
                    ]}
                  />

                  {index !== tasks.length - 1 && (
                    <View style={styles.timelineLine} />
                  )}
                </View>

                {/* Task card */}
                <View style={styles.taskCard}>
                  <View style={styles.taskTopRow}>
                    <View style={styles.taskTitleContainer}>
                      <Text style={styles.taskTitle}>
                        {task.title}
                      </Text>

                      <View
                        style={[
                          styles.priorityBadge,
                          task.priority === "High" &&
                            styles.highPriority,
                          task.priority === "Medium" &&
                            styles.mediumPriority,
                          task.priority === "Low" &&
                            styles.lowPriority,
                        ]}
                      >
                        <Text style={styles.priorityText}>
                          {task.priority}
                        </Text>
                      </View>
                    </View>

                    {/* Clickable completion checkbox */}
                    <Pressable
                      onPress={() => toggleTask(task.id)}
                      hitSlop={10}
                      style={styles.checkbox}
                    >
                      {task.completed ? (
                        <CheckCircle2
                          size={22}
                          color="#A78BFA"
                        />
                      ) : (
                        <Circle
                          size={22}
                          color="#9388A7"
                        />
                      )}
                    </Pressable>
                  </View>

                  <View style={styles.taskDetails}>
                    <Clock3 size={13} color="#B8B2C5" />
                    <Text style={styles.taskDetailText}>
                      {task.time}
                    </Text>

                    <Text style={styles.detailSeparator}>
                      ·
                    </Text>

                    <Text style={styles.taskDetailText}>
                      {task.category}
                    </Text>
                  </View>

                  {task.completed && (
                    <Text style={styles.completedLabel}>
                      Completed
                    </Text>
                  )}
                </View>
              </View>
            ))}
          </View>

          {/* Suggestions */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>
              Suggestions for You
            </Text>
            <Sparkles size={18} color="#A78BFA" />
          </View>

          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Sparkles size={19} color="#A78BFA" />
            </View>

            <View style={styles.suggestionContent}>
              <Text style={styles.suggestionTitle}>
                Prioritize your proposal
              </Text>
              <Text style={styles.suggestionDescription}>
                Your proposal is a high-priority task.
                Consider completing it before moving to
                smaller tasks.
              </Text>
            </View>
          </View>

          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Clock3 size={19} color="#22C3EE" />
            </View>

            <View style={styles.suggestionContent}>
              <Text style={styles.suggestionTitle}>
                Take a short break
              </Text>
              <Text style={styles.suggestionDescription}>
                You have a gap between your afternoon tasks.
                Use that time to recharge.
              </Text>
            </View>
          </View>

          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Flag size={19} color="#F0A6C8" />
            </View>

            <View style={styles.suggestionContent}>
              <Text style={styles.suggestionTitle}>
                Finish strong
              </Text>
              <Text style={styles.suggestionDescription}>
                Your pitch deck is scheduled for the evening.
                Keep your focus time free for this task.
              </Text>
            </View>
          </View>
        </ScrollView>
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
    padding: 18,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#292236",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "700",
  },
  headerSubtitle: {
    color: "#A9A1B7",
    fontSize: 12,
    marginTop: 4,
  },
  dateCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#211A30",
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
    gap: 12,
  },
  dateIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: "#34254C",
    justifyContent: "center",
    alignItems: "center",
  },
  dateTitle: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
  dateSubtitle: {
    color: "#AAA1B8",
    fontSize: 11,
    marginTop: 4,
  },
  summaryRow: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 27,
  },
  summaryCard: {
    flex: 1,
    backgroundColor: "#211A30",
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  summaryNumber: {
    color: "#A78BFA",
    fontSize: 22,
    fontWeight: "700",
  },
  summaryLabel: {
    color: "#B8B2C5",
    fontSize: 10,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 4,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },
  sectionCaption: {
    color: "#A9A1B7",
    fontSize: 11,
  },
  timeline: {
    marginBottom: 27,
  },
  timelineRow: {
    flexDirection: "row",
    minHeight: 88,
  },
  pendingTask: {
    opacity: 1,
  },
  completedTask: {
    opacity: 0.48,
  },
  timeColumn: {
    width: 55,
    paddingTop: 17,
  },
  timeText: {
    color: "#C7C0D2",
    fontSize: 10,
  },
  indicatorColumn: {
    width: 20,
    alignItems: "center",
  },
  timelineDot: {
    width: 13,
    height: 13,
    borderWidth: 2,
    borderRadius: 7,
    backgroundColor: "#100D18",
    marginTop: 16,
    zIndex: 1,
  },
  timelineLine: {
    position: "absolute",
    top: 29,
    bottom: -1,
    width: 2,
    backgroundColor: "#51416D",
  },
  taskCard: {
    flex: 1,
    backgroundColor: "#211A30",
    borderRadius: 14,
    padding: 13,
    marginBottom: 12,
    marginLeft: 9,
    justifyContent: "center",
  },
  taskTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  taskTitleContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  taskTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
    flexShrink: 1,
  },
  checkbox: {
    padding: 2,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 7,
  },
  highPriority: {
    backgroundColor: "#542D46",
  },
  mediumPriority: {
    backgroundColor: "#493D2C",
  },
  lowPriority: {
    backgroundColor: "#24434B",
  },
  priorityText: {
    color: "#FFFFFF",
    fontSize: 9,
    fontWeight: "600",
  },
  taskDetails: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    gap: 6,
    flexWrap: "wrap",
  },
  taskDetailText: {
    color: "#B8B2C5",
    fontSize: 10,
  },
  detailSeparator: {
    color: "#777080",
    fontSize: 12,
  },
  completedLabel: {
    color: "#A78BFA",
    fontSize: 10,
    marginTop: 7,
    fontWeight: "600",
  },
  suggestionCard: {
    flexDirection: "row",
    backgroundColor: "#211A30",
    borderRadius: 15,
    padding: 14,
    marginBottom: 11,
    gap: 12,
  },
  suggestionIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#34254C",
    justifyContent: "center",
    alignItems: "center",
  },
  suggestionContent: {
    flex: 1,
  },
  suggestionTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  suggestionDescription: {
    color: "#B8B2C5",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },
});
