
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
  Target,
  ChevronDown,
  ChevronUp,
  ChevronRight,
} from "lucide-react-native";
import Svg, { Circle as SvgCircle } from "react-native-svg";

const COLORS = {
  background: "#101010",
  surface: "#191919",
  surfaceLight: "#222222",
  border: "#303030",
  red: "#F04452",
  redSoft: "#351C20",
  white: "#FFFFFF",
  text: "#E8E8E8",
  muted: "#A1A1AA",
  subtle: "#737373",
  green: "#4ADE80",
};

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

// DATE HELPERS

const parseDate = (value: string) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const formatDate = (value: string) =>
  parseDate(value).toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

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

// COMPLETION CIRCLE

function CompletionCircle({
  completed,
  total,
  color,
}: {
  completed: number;
  total: number;
  color: string;
}) {
  const size = 42;
  const strokeWidth = 3.5;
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

// MAIN SCREEN

export default function TasksScreen() {
  const router = useRouter();

  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [showTaskControls, setShowTaskControls] = useState(false);
  const [selectedDate, setSelectedDate] = useState(getLocalDate());

  const availableDates = useMemo(
    () =>
      Array.from(new Set(tasks.map((task) => task.date))).sort(
        (a, b) => a.localeCompare(b)
      ),
    [tasks]
  );

  const activeDate = availableDates.includes(selectedDate)
    ? selectedDate
    : availableDates[0];

  const dailyTasks = tasks
    .filter((task) => task.date === activeDate)
    .sort(
      (a, b) =>
        getTimeValue(a.startTime) - getTimeValue(b.startTime)
    );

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

  const pendingCount = dailyTasks.length - completedCount;

  const handleAddTask = () => {
    router.push({
      pathname: "/add-task",
      params: { date: activeDate || getLocalDate() },
    });
  };

  const handleTodayTasks = () => {
    router.push("/today-tasks" as any);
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

  // DATE SELECTOR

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
                active && styles.activeDateDay,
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

            <Text
              style={[
                styles.dateTaskCount,
                active && styles.activeDateCountText,
              ]}
            >
              {count} Tasks
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );

  // TIMELINE TASK

  const renderTask = (task: Task, index: number) => {
    const isLast = index === dailyTasks.length - 1;
    const color = getPriorityColor(task.priority);

    return (
      <View key={task.id} style={styles.timelineRow}>
        <View style={styles.timeColumn}>
          <Text style={styles.startTime}>{task.startTime}</Text>
          <Text style={styles.endTime}>{task.endTime}</Text>
        </View>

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

          {!isLast && <View style={styles.timelineLine} />}
        </View>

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

          {!isLast && <View style={styles.taskSeparator} />}
        </View>
      </View>
    );
  };

  // EMPTY STATE

  const renderEmptyState = () => (
    <View style={styles.emptyCard}>
      <ListTodo size={27} color={COLORS.red} />

      <Text style={styles.emptyTitle}>No Tasks Scheduled</Text>

      <Text style={styles.emptyDescription}>
        Create a task to organize your day.
      </Text>

      <Pressable style={styles.emptyButton} onPress={handleAddTask}>
        <Plus size={15} color="#FFFFFF" />
        <Text style={styles.emptyButtonText}>Create Task</Text>
      </Pressable>
    </View>
  );

  // SCREEN UI

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER */}

        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>YOUR PRODUCTIVITY</Text>
            <Text style={styles.heading}>My Tasks</Text>
            <Text style={styles.headerSubtitle}>
              Manage and organize your daily activities.
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={handleAddTask}
          >
            <Plus size={20} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* SINGLE COMBINED DROPDOWN */}

        <View style={styles.controlsCard}>
          <Pressable
            style={styles.controlsHeader}
            onPress={() =>
              setShowTaskControls((previous) => !previous)
            }
          >
            <View style={styles.controlsIcon}>
              <ListTodo size={18} color={COLORS.red} />
            </View>

            <View style={styles.controlsTitleContainer}>
              <Text style={styles.controlsTitle}>
                Task Controls
              </Text>

              <Text style={styles.controlsSubtitle}>
                Dates and daily statistics
              </Text>
            </View>

            <View style={styles.controlsSummary}>
              <Text style={styles.controlsSummaryText}>
                {dailyTasks.length} Tasks
              </Text>
            </View>

            {showTaskControls ? (
              <ChevronUp size={19} color={COLORS.muted} />
            ) : (
              <ChevronDown size={19} color={COLORS.muted} />
            )}
          </Pressable>

          {showTaskControls && (
            <View style={styles.controlsContent}>
              {/* SCHEDULED DATES */}

              <View style={styles.innerSection}>
                <View style={styles.innerSectionHeading}>
                  <CalendarDays
                    size={14}
                    color={COLORS.red}
                  />
                  <Text style={styles.innerSectionTitle}>
                    Scheduled Dates
                  </Text>
                  <Text style={styles.innerSectionCount}>
                    {availableDates.length}
                  </Text>
                </View>

                {availableDates.length > 0 ? (
                  renderDateSelector()
                ) : (
                  <Text style={styles.emptyHint}>
                    No scheduled dates.
                  </Text>
                )}
              </View>

              <View style={styles.innerDivider} />

              {/* DAILY OVERVIEW */}

              <View style={styles.innerSection}>
                <View style={styles.innerSectionHeading}>
                  <Target size={14} color={COLORS.red} />
                  <Text style={styles.innerSectionTitle}>
                    Daily Overview
                  </Text>
                  <Text style={styles.overviewDate}>
                    {activeDate
                      ? parseDate(activeDate).toLocaleDateString(
                          "en-US",
                          { day: "numeric", month: "short" }
                        )
                      : ""}
                  </Text>
                </View>

                <View style={styles.statsRow}>
                  <View style={styles.statBox}>
                    <View style={styles.statTextContainer}>
                      <Text style={styles.statLabel}>TOTAL</Text>
                      <Text style={styles.statNumber}>
                        {dailyTasks.length}
                      </Text>
                      <Text style={styles.statCaption}>
                        {completedCount} completed
                      </Text>
                    </View>

                    <CompletionCircle
                      completed={completedCount}
                      total={dailyTasks.length}
                      color={COLORS.red}
                    />
                  </View>

                  <View style={styles.statBox}>
                    <View style={styles.statTextContainer}>
                      <Text style={styles.statLabel}>PRIORITY</Text>
                      <Text style={styles.statNumber}>
                        {priorityTasks.length}
                      </Text>
                      <Text style={styles.statCaption}>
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

                <View style={styles.statusRow}>
                  <View style={styles.statusItem}>
                    <View style={styles.pendingDot} />
                    <Text style={styles.statusText}>
                      {pendingCount} Pending
                    </Text>
                  </View>

                  <View style={styles.statusItem}>
                    <View style={styles.completedDotSmall} />
                    <Text style={styles.statusText}>
                      {completedCount} Completed
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* TODAY'S TASKS NAVIGATION - WHITE THEME */}

        <Pressable
          style={styles.todayTasksNavigation}
          onPress={handleTodayTasks}
        >
          <View style={styles.todayTasksIcon}>
            <CalendarDays size={19} color={COLORS.red} />
          </View>

          <View style={styles.todayTasksTextContainer}>
            <Text style={styles.todayTasksTitle}>
              Today's Tasks
            </Text>

            <Text style={styles.todayTasksSubtitle}>
              View and manage your daily task schedule
            </Text>
          </View>

          <ChevronRight size={20} color="#737373" />
        </Pressable>

        {/* TASK TIMELINE - ALWAYS VISIBLE */}

        <View style={styles.timelineSection}>
          <View style={styles.timelineHeading}>
            <View>
              <Text style={styles.timelineTitle}>
                Task Timeline
              </Text>

              <Text style={styles.timelineSubtitle}>
                {activeDate
                  ? formatDate(activeDate)
                  : "Your scheduled activities"}
              </Text>
            </View>

            <View style={styles.timelineIcon}>
              <Clock3 size={17} color={COLORS.red} />
            </View>
          </View>

          {dailyTasks.length > 0 ? (
            <View style={styles.timelineContainer}>
              {dailyTasks.map(renderTask)}
            </View>
          ) : (
            renderEmptyState()
          )}
        </View>

        <View style={{ height: 35 }} />
      </ScrollView>
    </View>
  );
}

// STYLES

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
    marginBottom: 19,
  },

  eyebrow: {
    color: COLORS.red,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.6,
    marginBottom: 5,
  },

  heading: {
    color: COLORS.white,
    fontSize: 25,
    fontWeight: "900",
  },

  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 10,
    marginTop: 5,
  },

  addButton: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: COLORS.red,
    justifyContent: "center",
    alignItems: "center",
  },

  // COMBINED DROPDOWN

  controlsCard: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 13,
    padding: 12,
    marginBottom: 21,
  },

  controlsHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  controlsIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: COLORS.redSoft,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },

  controlsTitleContainer: {
    flex: 1,
  },

  controlsTitle: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  controlsSubtitle: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 3,
  },

  controlsSummary: {
    backgroundColor: COLORS.redSoft,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    marginRight: 9,
  },

  controlsSummaryText: {
    color: COLORS.red,
    fontSize: 9,
    fontWeight: "800",
  },

  controlsContent: {
    marginTop: 13,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },

  // INNER SECTIONS

  innerSection: {
    paddingVertical: 3,
  },

  innerSectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    marginBottom: 10,
  },

  innerSectionTitle: {
    color: COLORS.text,
    fontSize: 10,
    fontWeight: "800",
    flex: 1,
  },

  innerSectionCount: {
    color: COLORS.muted,
    fontSize: 9,
  },

  overviewDate: {
    color: COLORS.muted,
    fontSize: 9,
  },

  innerDivider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 11,
  },

  // COMPACT DATE SELECTOR

  dateList: {
    gap: 7,
    paddingRight: 3,
  },

  dateItem: {
    width: 57,
    height: 72,
    borderRadius: 9,
    backgroundColor: COLORS.surfaceLight,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    justifyContent: "center",
  },

  activeDateItem: {
    backgroundColor: COLORS.redSoft,
    borderColor: COLORS.red,
  },

  dateWeekday: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "700",
  },

  dateDay: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "900",
    marginVertical: 1,
  },

  activeDateDay: {
    color: COLORS.red,
  },

  dateMonth: {
    color: COLORS.muted,
    fontSize: 8,
  },

  activeDateText: {
    color: COLORS.white,
  },

  dateTaskCount: {
    color: COLORS.subtle,
    fontSize: 7,
    marginTop: 3,
  },

  activeDateCountText: {
    color: COLORS.red,
    fontWeight: "800",
  },

  // COMPACT STATISTICS

  statsRow: {
    flexDirection: "row",
    gap: 8,
  },

  statBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceLight,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 9,
    minHeight: 73,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  statTextContainer: {
    flex: 1,
  },

  statLabel: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "800",
  },

  statNumber: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "900",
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
    fontSize: 8,
    fontWeight: "900",
  },

  // STATUS

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 17,
    marginTop: 10,
    paddingHorizontal: 3,
  },

  statusItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  statusText: {
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: "700",
  },

  pendingDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.red,
  },

  completedDotSmall: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.green,
  },

  emptyHint: {
    color: COLORS.muted,
    fontSize: 10,
    paddingVertical: 8,
  },

  // TODAY'S TASKS NAVIGATION - WHITE THEME

  todayTasksNavigation: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 13,
    padding: 13,
    marginTop: -10,
    marginBottom: 21,
  },

  todayTasksIcon: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: "#FCE8EA",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 11,
  },

  todayTasksTextContainer: {
    flex: 1,
  },

  todayTasksTitle: {
    color: "#171717",
    fontSize: 12,
    fontWeight: "800",
  },

  todayTasksSubtitle: {
    color: "#737373",
    fontSize: 9,
    marginTop: 4,
  },

  // TIMELINE

  timelineSection: {
    marginTop: 1,
  },

  timelineHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },

  timelineTitle: {
    color: COLORS.white,
    fontSize: 17,
    fontWeight: "900",
  },

  timelineSubtitle: {
    color: COLORS.muted,
    fontSize: 9,
    marginTop: 5,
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

  // TASK DETAILS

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

  emptyCard: {
    backgroundColor: COLORS.surface,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 24,
    alignItems: "center",
  },

  emptyTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
    marginTop: 12,
  },

  emptyDescription: {
    color: COLORS.muted,
    fontSize: 10,
    textAlign: "center",
    marginTop: 7,
    marginBottom: 16,
  },

  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: COLORS.red,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 9,
  },

  emptyButtonText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "800",
  },
});
