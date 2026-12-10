
import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Plus,
  Clock3,
  Flag,
  Check,
  Circle,
  CheckCircle2,
  CalendarDays,
  ListTodo,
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
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  category: string;
  completed: boolean;
};

// --------------------------------------------------
// SAMPLE DATA
// --------------------------------------------------

const initialTasks: Task[] = [
  {
    id: "1",
    title: "Complete React Native UI",
    description: "Finish dashboard and task management screens.",
    date: "2026-12-10",
    startTime: "08:00 AM",
    endTime: "09:30 AM",
    priority: "High",
    category: "Development",
    completed: true,
  },
  {
    id: "2",
    title: "Study RAG Architecture",
    description: "Learn embeddings, vector databases and retrieval.",
    date: "2026-12-10",
    startTime: "10:00 AM",
    endTime: "11:30 AM",
    priority: "Urgent",
    category: "Learning",
    completed: false,
  },
  {
    id: "3",
    title: "Backend API Development",
    description: "Implement task creation and retrieval endpoints.",
    date: "2026-12-10",
    startTime: "12:00 PM",
    endTime: "01:30 PM",
    priority: "High",
    category: "Development",
    completed: false,
  },
  {
    id: "4",
    title: "Project Documentation",
    description: "Update project documentation.",
    date: "2026-12-10",
    startTime: "02:30 PM",
    endTime: "03:30 PM",
    priority: "Medium",
    category: "Personal",
    completed: false,
  },
  {
    id: "5",
    title: "Review Daily Progress",
    description: "Review completed work and plan tomorrow.",
    date: "2026-12-10",
    startTime: "05:00 PM",
    endTime: "05:30 PM",
    priority: "Low",
    category: "Personal",
    completed: false,
  },
  {
    id: "6",
    title: "Build Task API",
    description: "Connect task creation with MongoDB.",
    date: "2026-12-13",
    startTime: "09:00 AM",
    endTime: "11:00 AM",
    priority: "High",
    category: "Development",
    completed: false,
  },
  {
    id: "7",
    title: "Test RAG Retrieval",
    description: "Test semantic search with task documents.",
    date: "2026-12-13",
    startTime: "02:00 PM",
    endTime: "03:00 PM",
    priority: "Urgent",
    category: "Learning",
    completed: false,
  },
  {
    id: "8",
    title: "Prepare Project Demo",
    description: "Prepare the TaskMaster project presentation.",
    date: "2026-12-15",
    startTime: "10:00 AM",
    endTime: "11:30 AM",
    priority: "Medium",
    category: "Personal",
    completed: false,
  },
];

// --------------------------------------------------
// DATE HELPERS
// --------------------------------------------------

const parseDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const formatDate = (value: string) => {
  return parseDate(value).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
};

const formatShortDate = (value: string) => {
  const date = parseDate(value);

  return {
    day: date.toLocaleDateString("en-US", { day: "2-digit" }),
    month: date.toLocaleDateString("en-US", { month: "short" }),
    weekday: date.toLocaleDateString("en-US", { weekday: "short" }),
  };
};

const getLocalDate = () => {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
};

const getTimeValue = (time: string) => {
  const [timePart, period] = time.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);

  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
};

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
    total > 0 ? Math.round((completed / total) * 100) : 0;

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
            circumference - (percentage / 100) * circumference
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

export default function TasksScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const availableDates = useMemo(() => {
    return Array.from(
      new Set(tasks.map((task) => task.date))
    ).sort((a, b) => a.localeCompare(b));
  }, [tasks]);

  const [selectedDate, setSelectedDate] = useState(getLocalDate());

  const activeDate = availableDates.includes(selectedDate)
    ? selectedDate
    : availableDates[0];

  const dailyTasks = tasks
    .filter((task) => task.date === activeDate)
    .sort(
      (a, b) =>
        getTimeValue(a.startTime) - getTimeValue(b.startTime)
    );

  // --------------------------------------------------
  // STATISTICS
  // --------------------------------------------------

  const completedCount = dailyTasks.filter(
    (task) => task.completed
  ).length;

  const priorityTasks = dailyTasks.filter(
    (task) =>
      task.priority === "High" || task.priority === "Urgent"
  );

  const completedPriorityCount = priorityTasks.filter(
    (task) => task.completed
  ).length;

  // --------------------------------------------------
  // ACTIONS
  // --------------------------------------------------

  const handleAddTask = () => {
    router.push({
      pathname: "/add-task",
      params: { date: activeDate || getLocalDate() },
    });
  };

  const toggleTask = (id: string) => {
    setTasks((previous) =>
      previous.map((task) =>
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
        return COLORS.red;
      case "Medium":
        return "#E5A0A5";
      default:
        return COLORS.muted;
    }
  };

  // --------------------------------------------------
  // DATE SELECTOR
  // --------------------------------------------------

  const renderDateSelector = () => (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.dateList}
    >
      {availableDates.map((date) => {
        const active = date === activeDate;
        const dateInfo = formatShortDate(date);

        const count = tasks.filter(
          (task) => task.date === date
        ).length;

        return (
          <Pressable
            key={date}
            onPress={() => setSelectedDate(date)}
            style={[
              styles.dateItem,
              active && styles.activeDateItem,
            ]}
          >
            <Text
              style={[
                styles.dateWeekday,
                active && styles.activeDateText,
              ]}
            >
              {dateInfo.weekday}
            </Text>

            <Text
              style={[
                styles.dateDay,
                active && styles.activeDateText,
              ]}
            >
              {dateInfo.day}
            </Text>

            <Text
              style={[
                styles.dateMonth,
                active && styles.activeDateText,
              ]}
            >
              {dateInfo.month}
            </Text>

            <View
              style={[
                styles.dateTaskCount,
                active && styles.activeDateTaskCount,
              ]}
            >
              <Text
                style={[
                  styles.dateTaskCountText,
                  active && styles.activeDateCountText,
                ]}
              >
                {count} Tasks
              </Text>
            </View>
          </Pressable>
        );
      })}
    </ScrollView>
  );

  // --------------------------------------------------
  // TIMELINE
  // --------------------------------------------------

  const renderTask = (task: Task, index: number) => {
    const isLast = index === dailyTasks.length - 1;
    const color = getPriorityColor(task.priority);

    return (
      <View key={task.id} style={styles.timelineRow}>
        {/* TIME */}
        <View style={styles.timeColumn}>
          <Text style={styles.startTime}>
            {task.startTime}
          </Text>

          <Text style={styles.endTime}>
            {task.endTime}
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
                <CheckCircle2 size={19} color={COLORS.red} />
              ) : (
                <Circle size={19} color={COLORS.subtle} />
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

          <Text style={styles.description}>
            {task.description}
          </Text>

          <View style={styles.taskBottomRow}>
            <View style={styles.priorityRow}>
              <Flag size={12} color={color} />

              <Text style={[styles.priorityText, { color }]}>
                {task.priority} Priority
              </Text>
            </View>

            <View style={styles.durationRow}>
              <Clock3 size={11} color={COLORS.subtle} />

              <Text style={styles.durationText}>
                {task.startTime} - {task.endTime}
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
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>
              YOUR PRODUCTIVITY
            </Text>

            <Text style={styles.heading}>My Tasks</Text>

            <Text style={styles.headerSubtitle}>
              Your upcoming scheduled activities.
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={handleAddTask}
          >
            <Plus size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* DATES */}
        <View style={styles.dateSection}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionTitleRow}>
              <CalendarDays size={16} color={COLORS.red} />

              <Text style={styles.sectionTitle}>
                Scheduled Dates
              </Text>
            </View>

            <Text style={styles.sectionHint}>
              {availableDates.length} Active Dates
            </Text>
          </View>

          {availableDates.length > 0 ? (
            renderDateSelector()
          ) : (
            <Text style={styles.emptyHint}>
              No scheduled dates yet.
            </Text>
          )}
        </View>

        {/* SELECTED DATE */}
        {activeDate ? (
          <>
            <View style={styles.selectedDateHeader}>
              <View style={{ flex: 1 }}>
                <Text style={styles.selectedDateCaption}>
                  YOUR SCHEDULE FOR
                </Text>

                <Text style={styles.selectedDateTitle}>
                  {formatDate(activeDate)}
                </Text>
              </View>

              <View style={styles.taskCountBadge}>
                <ListTodo size={14} color={COLORS.red} />

                <Text style={styles.taskCountText}>
                  {dailyTasks.length} Tasks
                </Text>
              </View>
            </View>

            {/* STATISTICS */}
            <View style={styles.miniStatsContainer}>
              <View style={styles.miniStatCard}>
                <View style={styles.miniStatInfo}>
                  <Text style={styles.miniStatLabel}>
                    TOTAL TASKS
                  </Text>

                  <Text style={styles.miniStatNumber}>
                    {dailyTasks.length}
                  </Text>

                  <Text style={styles.miniStatSubtext}>
                    {completedCount} completed
                  </Text>
                </View>

                <CompletionCircle
                  completed={completedCount}
                  total={dailyTasks.length}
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
                <Text style={styles.timelineTitle}>
                  Task Timeline
                </Text>

                <Text style={styles.timelineSubtitle}>
                  Activities arranged by start time
                </Text>
              </View>

              <View style={styles.timelineIcon}>
                <Clock3 size={17} color={COLORS.red} />
              </View>
            </View>

            {/* TIMELINE */}
            {dailyTasks.length > 0 ? (
              <View style={styles.timelineContainer}>
                {dailyTasks.map(renderTask)}
              </View>
            ) : (
              <View style={styles.emptyCard}>
                <ListTodo size={32} color={COLORS.red} />

                <Text style={styles.emptyTitle}>
                  No Tasks Scheduled
                </Text>

                <Text style={styles.emptyDescription}>
                  Create a task to organize your day.
                </Text>

                <Pressable
                  style={styles.emptyButton}
                  onPress={handleAddTask}
                >
                  <Plus size={15} color="#FFFFFF" />

                  <Text style={styles.emptyButtonText}>
                    Create Task
                  </Text>
                </Pressable>
              </View>
            )}
          </>
        ) : (
          <View style={styles.emptyCard}>
            <CalendarDays size={34} color={COLORS.red} />

            <Text style={styles.emptyTitle}>
              No Tasks Scheduled
            </Text>

            <Text style={styles.emptyDescription}>
              Create your first task to see your schedule here.
            </Text>

            <Pressable
              style={styles.emptyButton}
              onPress={handleAddTask}
            >
              <Plus size={15} color="#FFFFFF" />

              <Text style={styles.emptyButtonText}>
                Create Task
              </Text>
            </Pressable>
          </View>
        )}

        <View style={{ height: 35 }} />
      </ScrollView>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 30,
  },

  // HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 27,
  },

  eyebrow: {
    color: COLORS.red,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.8,
    marginBottom: 6,
  },

  heading: {
    color: COLORS.white,
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: -0.5,
  },

  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 6,
  },

  addButton: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.red,
    justifyContent: "center",
    alignItems: "center",
  },

  // DATE SELECTOR
  dateSection: {
    marginBottom: 29,
  },

  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },

  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },

  sectionHint: {
    color: COLORS.subtle,
    fontSize: 9,
  },

  dateList: {
    gap: 10,
    paddingRight: 5,
  },

  dateItem: {
    width: 76,
    minHeight: 105,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 11,
  },

  activeDateItem: {
    backgroundColor: COLORS.redSoft,
    borderColor: COLORS.red,
    borderWidth: 1.3,
  },

  dateWeekday: {
    color: COLORS.muted,
    fontSize: 9,
    fontWeight: "700",
  },

  dateDay: {
    color: COLORS.white,
    fontSize: 24,
    fontWeight: "900",
    marginVertical: 3,
  },

  dateMonth: {
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: "600",
  },

  activeDateText: {
    color: COLORS.white,
  },

  dateTaskCount: {
    backgroundColor: COLORS.surfaceLight,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 7,
  },

  activeDateTaskCount: {
    backgroundColor: COLORS.red,
  },

  dateTaskCountText: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "700",
  },

  activeDateCountText: {
    color: COLORS.white,
  },

  // SELECTED DATE
  selectedDateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  selectedDateCaption: {
    color: COLORS.red,
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.3,
    marginBottom: 6,
  },

  selectedDateTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  taskCountBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.redSoft,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 9,
  },

  taskCountText: {
    color: "#FF8991",
    fontSize: 9,
    fontWeight: "800",
  },

  // STATISTICS
  miniStatsContainer: {
    flexDirection: "row",
    gap: 11,
    marginBottom: 28,
  },

  miniStatCard: {
    flex: 1,
    minHeight: 98,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 15,
    paddingHorizontal: 11,
    paddingVertical: 12,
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
    letterSpacing: 0.5,
  },

  miniStatNumber: {
    color: COLORS.white,
    fontSize: 23,
    fontWeight: "900",
    marginTop: 5,
  },

  miniStatSubtext: {
    color: COLORS.subtle,
    fontSize: 8,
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

  timelineTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "900",
  },

  timelineSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },

  timelineIcon: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: COLORS.redSoft,
    alignItems: "center",
    justifyContent: "center",
  },

  timelineContainer: {
    paddingTop: 2,
  },

  timelineRow: {
    flexDirection: "row",
    minHeight: 135,
  },

  timeColumn: {
    width: 69,
    paddingTop: 2,
  },

  startTime: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "800",
  },

  endTime: {
    color: COLORS.subtle,
    fontSize: 9,
    marginTop: 5,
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
    backgroundColor: "#493030",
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
    fontWeight: "800",
    marginBottom: 6,
  },

  completedTitle: {
    color: "#929292",
    textDecorationLine: "line-through",
  },

  description: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 16,
    marginBottom: 11,
  },

  taskBottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  priorityRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  priorityText: {
    fontSize: 9,
    fontWeight: "800",
  },

  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  durationText: {
    color: COLORS.subtle,
    fontSize: 8,
  },

  taskSeparator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: 18,
  },

  // EMPTY STATE
  emptyHint: {
    color: COLORS.muted,
    fontSize: 11,
    paddingVertical: 15,
  },

  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 26,
    alignItems: "center",
  },

  emptyTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 14,
  },

  emptyDescription: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
    marginTop: 8,
    marginBottom: 19,
  },

  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.red,
    paddingHorizontal: 16,
    paddingVertical: 11,
    borderRadius: 10,
  },

  emptyButtonText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "800",
  },
});
