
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
// THEME
// --------------------------------------------------

const COLORS = {
  background: "#101010",
  surface: "#191919",
  surfaceLight: "#222222",
  border: "#303030",
  red: "#F04452",
  redDark: "#D93645",
  redSoft: "#351C20",
  white: "#FFFFFF",
  text: "#E8E8E8",
  muted: "#A1A1AA",
  subtle: "#737373",
  green: "#4ADE80",
};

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
    color: COLORS.red,
    completed: true,
  },
  {
    id: "2",
    title: "Write the proposal",
    time: "11:00 AM – 12:45 PM",
    category: "Work",
    priority: "High",
    color: COLORS.red,
    completed: false,
  },
  {
    id: "3",
    title: "Lunch with Sam",
    time: "1:00 – 2:00 PM",
    category: "Personal",
    priority: "Low",
    color: COLORS.muted,
    completed: false,
  },
  {
    id: "4",
    title: "Get my prescription",
    time: "2:30 – 2:45 PM",
    category: "Personal",
    priority: "High",
    color: COLORS.red,
    completed: false,
  },
  {
    id: "5",
    title: "Expense report",
    time: "3:00 – 3:30 PM",
    category: "Work",
    priority: "Medium",
    color: COLORS.red,
    completed: false,
  },
  {
    id: "6",
    title: "Finish the pitch deck",
    time: "4:00 – 5:30 PM",
    category: "Project",
    priority: "Urgent",
    color: COLORS.red,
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
          stroke={COLORS.border}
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
        return "#FF5964";
      case "High":
        return "#F04452";
      case "Medium":
        return "#E5A0A5";
      default:
        return "#A1A1AA";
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

        {/* TIMELINE */}
        <View style={styles.timelineTrack}>
          <View
            style={[
              styles.timelineDot,
              task.completed && styles.completedDot,
            ]}
          >
            {task.completed && (
              <Check size={9} color="#FFFFFF" />
            )}
          </View>

          {!isLast && (
            <View style={styles.timelineLine} />
          )}
        </View>

        {/* TASK INFORMATION */}
        <View style={styles.taskContent}>
          <View style={styles.taskTopRow}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>
                {task.category.toUpperCase()}
              </Text>
            </View>

            <Pressable
              onPress={() => toggleTask(task.id)}
              hitSlop={10}
              style={styles.completionButton}
            >
              {task.completed ? (
                <CheckCircle2
                  size={19}
                  color={COLORS.red}
                />
              ) : (
                <Circle
                  size={19}
                  color={COLORS.subtle}
                />
              )}
            </Pressable>
          </View>

          <Text
            style={[
              styles.taskTitle,
              task.completed && styles.completedTitle,
            ]}
          >
            {task.title}
          </Text>

          <View style={styles.taskDetails}>
            <Clock3 size={12} color={COLORS.subtle} />
            <Text style={styles.taskDetailText}>
              {task.time}
            </Text>
          </View>

          <View style={styles.taskBottomRow}>
            <View style={styles.priorityRow}>
              <Flag size={12} color={priorityColor} />
              <Text
                style={[
                  styles.priorityText,
                  { color: priorityColor },
                ]}
              >
                {task.priority} Priority
              </Text>
            </View>

            {task.completed && (
              <Text style={styles.completedLabel}>
                COMPLETED
              </Text>
            )}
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
              <ArrowLeft size={20} color={COLORS.white} />
            </Pressable>

            <View style={styles.headerTextContainer}>
              <Text style={styles.headerTitle}>
                Today's Schedule
              </Text>

              <Text style={styles.headerSubtitle}>
                Your complete daily timeline
              </Text>
            </View>

            <View style={styles.headerAccent}>
              <CalendarDays size={19} color={COLORS.red} />
            </View>
          </View>

          {/* DATE CARD */}
          <View style={styles.dateCard}>
            <View style={styles.dateIcon}>
              <CalendarDays size={21} color={COLORS.red} />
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

            <View style={styles.dateAccent} />
          </View>

          {/* STATISTICS */}
          <View style={styles.sectionHeading}>
            <Text style={styles.sectionTitle}>
              Daily Progress
            </Text>
            <Text style={styles.sectionCaption}>
              YOUR OVERVIEW
            </Text>
          </View>

          <View style={styles.miniStatsContainer}>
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
                color={COLORS.red}
              />
            </View>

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
                color="#FFFFFF"
              />
            </View>
          </View>

          {/* TIMELINE HEADING */}
          <View style={styles.timelineHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                Task Timeline
              </Text>

              <Text style={styles.timelineSubtitle}>
                Your activities arranged by start time
              </Text>
            </View>

            <View style={styles.timelineIcon}>
              <Clock3 size={17} color={COLORS.red} />
            </View>
          </View>

          {/* TIMELINE */}
          <View style={styles.timelineContainer}>
            {tasks.map(renderTask)}
          </View>

          {/* SUGGESTIONS */}
          <View style={styles.suggestionsHeading}>
            <View>
              <Text style={styles.sectionTitle}>
                Suggestions for You
              </Text>

              <Text style={styles.timelineSubtitle}>
                A little guidance for a productive day
              </Text>
            </View>

            <View style={styles.timelineIcon}>
              <Sparkles size={17} color={COLORS.red} />
            </View>
          </View>

          {/* SUGGESTION 1 */}
          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Sparkles size={19} color={COLORS.red} />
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

          {/* SUGGESTION 2 */}
          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Clock3 size={19} color={COLORS.red} />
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

          {/* SUGGESTION 3 */}
          <View style={styles.suggestionCard}>
            <View style={styles.suggestionIcon}>
              <Flag size={19} color={COLORS.red} />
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
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 35,
  },

  // HEADER
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 13,
  },

  headerTextContainer: {
    flex: 1,
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
  },

  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  headerAccent: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  // DATE
  dateCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    padding: 15,
    marginBottom: 25,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    overflow: "hidden",
  },

  dateIcon: {
    width: 45,
    height: 45,
    borderRadius: 13,
    backgroundColor: COLORS.redSoft,
    justifyContent: "center",
    alignItems: "center",
  },

  dateTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
  },

  dateSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },

  dateAccent: {
    position: "absolute",
    top: 0,
    bottom: 0,
    right: 0,
    width: 3,
    backgroundColor: COLORS.red,
  },

  // SECTION HEADINGS
  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 13,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "800",
  },

  sectionCaption: {
    color: COLORS.red,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
  },

  // STATS
  miniStatsContainer: {
    flexDirection: "row",
    gap: 11,
    marginBottom: 30,
  },

  miniStatCard: {
    flex: 1,
    minHeight: 100,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  miniStatInfo: {
    flex: 1,
  },

  miniStatLabel: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.6,
  },

  miniStatNumber: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: "900",
    marginTop: 5,
  },

  miniStatSubtext: {
    color: COLORS.subtle,
    fontSize: 9,
    marginTop: 3,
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
    fontWeight: "900",
  },

  // TIMELINE
  timelineHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  timelineSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
    lineHeight: 15,
  },

  timelineIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: COLORS.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  timelineContainer: {
    paddingTop: 2,
    marginBottom: 28,
  },

  timelineRow: {
    flexDirection: "row",
    minHeight: 120,
  },

  timeColumn: {
    width: 69,
    paddingTop: 2,
  },

  startTime: {
    color: COLORS.muted,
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
    borderWidth: 2,
    borderColor: COLORS.red,
    backgroundColor: COLORS.background,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },

  completedDot: {
    backgroundColor: COLORS.red,
    borderColor: COLORS.red,
  },

  timelineLine: {
    position: "absolute",
    top: 13,
    bottom: 0,
    width: 1.5,
    backgroundColor: "#393030",
  },

  // TASK CONTENT
  taskContent: {
    flex: 1,
    marginLeft: 9,
    paddingBottom: 18,
  },

  taskTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
  },

  categoryBadge: {
    backgroundColor: COLORS.redSoft,
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 5,
  },

  categoryText: {
    color: "#FF8991",
    fontSize: 8,
    fontWeight: "900",
    letterSpacing: 0.8,
  },

  completionButton: {
    padding: 3,
  },

  taskTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 9,
  },

  completedTitle: {
    color: "#929292",
    textDecorationLine: "line-through",
  },

  taskDetails: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 10,
  },

  taskDetailText: {
    color: COLORS.muted,
    fontSize: 9,
  },

  taskBottomRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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

  completedLabel: {
    color: COLORS.green,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  taskSeparator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: 17,
  },

  // SUGGESTIONS
  suggestionsHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    marginTop: 2,
  },

  suggestionCard: {
    flexDirection: "row",
    backgroundColor: COLORS.surface,
    borderRadius: 15,
    padding: 14,
    marginBottom: 11,
    gap: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  suggestionIcon: {
    width: 39,
    height: 39,
    borderRadius: 12,
    backgroundColor: COLORS.redSoft,
    justifyContent: "center",
    alignItems: "center",
  },

  suggestionContent: {
    flex: 1,
  },

  suggestionTitle: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  suggestionDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 16,
    marginTop: 6,
  },
});
