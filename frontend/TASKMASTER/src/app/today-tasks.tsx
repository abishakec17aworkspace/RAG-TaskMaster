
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
  Check,
  Sparkles,
  CalendarDays,
  Flag,
} from "lucide-react-native";
import Svg, { Circle as SvgCircle } from "react-native-svg";

// --------------------------------------------------
// TYPES
// --------------------------------------------------

type Task = {
  id: string;
  title: string;
  time: string;
  category: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  color: string;
  completed: boolean;
};

// --------------------------------------------------
// SAMPLE TASKS
// --------------------------------------------------

const initialTasks: Task[] = [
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

// --------------------------------------------------
// COMPLETION CIRCLE
// --------------------------------------------------

function CompletionCircle({
  completed,
  total,
  color,
}: {
  completed: number;
  total: number;
  color: string;
}) {
  const size = 48;
  const strokeWidth = 4;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const percentage =
    total > 0
      ? Math.round((completed / total) * 100)
      : 0;

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <SvgCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#393047"
          strokeWidth={strokeWidth}
          fill="none"
        />

        <SvgCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={
            circumference -
            (percentage / 100) * circumference
          }
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />
      </Svg>

      <View style={styles.circleCenter}>
        <Text style={[styles.circlePercentage, { color }]}>
          {percentage}%
        </Text>
      </View>
    </View>
  );
}

// --------------------------------------------------
// MAIN SCREEN
// --------------------------------------------------

export default function TodayTasksScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  const completedCount = tasks.filter(
    (task) => task.completed
  ).length;

  const priorityTasks = tasks.filter(
    (task) =>
      task.priority === "High" ||
      task.priority === "Urgent"
  );

  const completedPriorityCount = priorityTasks.filter(
    (task) => task.completed
  ).length;

  // --------------------------------------------------
  // ACTIONS
  // --------------------------------------------------

  const toggleTask = (id: string) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const getPriorityColor = (priority: Task["priority"]) => {
    switch (priority) {
      case "Urgent":
        return "#FB7185";
      case "High":
        return "#FB923C";
      case "Medium":
        return "#A78BFA";
      default:
        return "#38BDF8";
    }
  };

  // --------------------------------------------------
  // TIMELINE
  // --------------------------------------------------

  const renderTask = (task: Task, index: number) => {
    const isLast = index === tasks.length - 1;
    const priorityColor = getPriorityColor(task.priority);

    const startTime = task.time.split(" – ")[0];

    return (
      <View key={task.id} style={styles.timelineRow}>
        {/* TIME */}
        <View style={styles.timeColumn}>
          <Text style={styles.startTime}>
            {startTime}
          </Text>
        </View>

        {/* TIMELINE LINE AND DOT */}
        <View style={styles.timelineTrack}>
          <View
            style={[
              styles.timelineDot,
              task.completed && styles.completedDot,
            ]}
          >
            {task.completed && (
              <Check size={10} color="#FFFFFF" />
            )}
          </View>

          {!isLast && (
            <View style={styles.timelineLine} />
          )}
        </View>

        {/* TASK INFORMATION - NO CARD */}
        <View style={styles.taskContent}>
          {/* CATEGORY AND COMPLETION */}
          <View style={styles.taskTopRow}>
            <Text style={styles.categoryText}>
              {task.category.toUpperCase()}
            </Text>

            <Pressable
              onPress={() => toggleTask(task.id)}
              hitSlop={10}
              style={styles.completionButton}
            >
              {task.completed ? (
                <CheckCircle2
                  size={17}
                  color="#4ADE80"
                />
              ) : (
                <Circle
                  size={17}
                  color="#746987"
                />
              )}
            </Pressable>
          </View>

          {/* TITLE */}
          <Text
            style={[
              styles.taskTitle,
              task.completed && styles.completedTitle,
            ]}
          >
            {task.title}
          </Text>

          {/* TIME AND CATEGORY DETAILS */}
          <View style={styles.taskDetails}>
            <Clock3 size={11} color="#81758F" />

            <Text style={styles.taskDetailText}>
              {task.time}
            </Text>
          </View>

          {/* PRIORITY */}
          <View style={styles.taskBottomRow}>
            <View style={styles.priorityRow}>
              <Flag
                size={11}
                color={priorityColor}
              />

              <Text
                style={[
                  styles.priorityText,
                  { color: priorityColor },
                ]}
              >
                {task.priority}
              </Text>
            </View>
          </View>

          {!isLast && (
            <View style={styles.taskSeparator} />
          )}
        </View>
      </View>
    );
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <SafeAreaView
      style={styles.safeArea}
      edges={["top"]}
    >
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <ArrowLeft
                size={21}
                color="#FFFFFF"
              />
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

          {/* DATE */}
          <View style={styles.dateCard}>
            <View style={styles.dateIcon}>
              <CalendarDays
                size={21}
                color="#A78BFA"
              />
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

          {/* COMPACT TASK STATS */}
          <View style={styles.miniStatsContainer}>
            {/* TOTAL TASKS */}
            <View style={styles.miniStatCard}>
              <View style={styles.miniStatInfo}>
                <Text style={styles.miniStatLabel}>
                  TOTAL TASKS
                </Text>

                <Text style={styles.miniStatNumber}>
                  {tasks.length}
                </Text>

                <Text style={styles.miniStatSubtext}>
                  {completedCount} completed
                </Text>
              </View>

              <CompletionCircle
                completed={completedCount}
                total={tasks.length}
                color="#A78BFA"
              />
            </View>

            {/* PRIORITY TASKS */}
            <View style={styles.miniStatCard}>
              <View style={styles.miniStatInfo}>
                <Text style={styles.miniStatLabel}>
                  PRIORITY TASKS
                </Text>

                <Text style={styles.miniStatNumber}>
                  {priorityTasks.length}
                </Text>

                <Text style={styles.miniStatSubtext}>
                  {completedPriorityCount} completed
                </Text>
              </View>

              <CompletionCircle
                completed={completedPriorityCount}
                total={priorityTasks.length}
                color="#FB7185"
              />
            </View>
          </View>

          {/* TIMELINE HEADING */}
          <View style={styles.timelineHeading}>
            <View>
              <Text style={styles.timelineTitle}>
                Task Timeline
              </Text>

              <Text style={styles.timelineSubtitle}>
                Activities arranged by start time
              </Text>
            </View>

            <Clock3
              size={18}
              color="#A78BFA"
            />
          </View>

          {/* TIMELINE */}
          <View style={styles.timelineContainer}>
            {tasks.map(renderTask)}
          </View>

          {/* SUGGESTIONS */}
          <View style={styles.suggestionsHeading}>
            <Text style={styles.timelineTitle}>
              Suggestions for You
            </Text>

            <Sparkles
              size={18}
              color="#A78BFA"
            />
          </View>

          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Sparkles
                size={19}
                color="#A78BFA"
              />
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
              <Clock3
                size={19}
                color="#22C3EE"
              />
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
              <Flag
                size={19}
                color="#F0A6C8"
              />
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

          <View style={{ height: 25 }} />
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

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
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 35,
  },

  // Header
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

  // Date
  dateCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#211A30",
    borderRadius: 14,
    padding: 13,
    marginBottom: 16,
    gap: 12,
    borderWidth: 1,
    borderColor: "#382C4C",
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
    fontSize: 10,
    marginTop: 4,
  },

  // Compact Statistics
  miniStatsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 25,
  },
  miniStatCard: {
    flex: 1,
    minHeight: 88,
    backgroundColor: "#211A30",
    borderWidth: 1,
    borderColor: "#382C4C",
    borderRadius: 13,
    paddingHorizontal: 11,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  miniStatInfo: {
    flex: 1,
  },
  miniStatLabel: {
    color: "#A99DBA",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  miniStatNumber: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "800",
    marginTop: 4,
  },
  miniStatSubtext: {
    color: "#958BA4",
    fontSize: 8,
    marginTop: 2,
  },
  circleCenter: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  circlePercentage: {
    fontSize: 9,
    fontWeight: "800",
  },

  // Timeline Heading
  timelineHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  timelineTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },
  timelineSubtitle: {
    color: "#958BA4",
    fontSize: 10,
    marginTop: 5,
  },
  timelineContainer: {
    paddingTop: 2,
    marginBottom: 25,
  },

  // Timeline
  timelineRow: {
    flexDirection: "row",
    minHeight: 115,
  },
  timeColumn: {
    width: 67,
    paddingTop: 1,
  },
  startTime: {
    color: "#D6C9F5",
    fontSize: 10,
    fontWeight: "700",
  },
  timelineTrack: {
    width: 23,
    alignItems: "center",
  },
  timelineDot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 1.5,
    borderColor: "#A78BFA",
    backgroundColor: "#100D18",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  completedDot: {
    backgroundColor: "#16A34A",
    borderColor: "#4ADE80",
  },
  timelineLine: {
    position: "absolute",
    top: 13,
    bottom: 0,
    width: 1.5,
    backgroundColor: "#49375F",
  },

  // Task Content - No Card
  taskContent: {
    flex: 1,
    marginLeft: 9,
    paddingBottom: 17,
  },
  taskTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  categoryText: {
    color: "#A78BFA",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },
  completionButton: {
    padding: 2,
  },
  taskTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 8,
  },
  completedTitle: {
    color: "#AAB8AC",
  },
  taskDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 9,
  },
  taskDetailText: {
    color: "#81758F",
    fontSize: 9,
  },
  taskBottomRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  priorityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  priorityText: {
    fontSize: 9,
    fontWeight: "700",
  },
  taskSeparator: {
    height: 1,
    backgroundColor: "#30263D",
    marginTop: 16,
  },

  // Suggestions
  suggestionsHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 3,
  },
  suggestionCard: {
    flexDirection: "row",
    backgroundColor: "#211A30",
    borderRadius: 13,
    padding: 13,
    marginBottom: 10,
    gap: 12,
    borderWidth: 1,
    borderColor: "#382C4C",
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
    fontSize: 12,
    fontWeight: "700",
  },
  suggestionDescription: {
    color: "#B8B2C5",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 5,
  },
});
