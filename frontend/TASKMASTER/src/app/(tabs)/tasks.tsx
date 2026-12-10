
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

  const [selectedDate, setSelectedDate] = useState("2026-12-10");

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
  // MINIMAL TIMELINE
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
                <CheckCircle2 size={17} color="#4ADE80" />
              ) : (
                <Circle size={17} color="#746987" />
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

          {/* DESCRIPTION */}
          <Text style={styles.description}>
            {task.description}
          </Text>

          {/* PRIORITY AND DURATION */}
          <View style={styles.taskBottomRow}>
            <View style={styles.priorityRow}>
              <Flag size={11} color={color} />

              <Text style={[styles.priorityText, { color }]}>
                {task.priority}
              </Text>
            </View>

            <View style={styles.durationRow}>
              <Clock3 size={11} color="#81758F" />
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
            <Text style={styles.eyebrow}>YOUR PRODUCTIVITY</Text>
            <Text style={styles.heading}>My Tasks</Text>
            <Text style={styles.headerSubtitle}>
              Your upcoming scheduled activities.
            </Text>
          </View>

          <Pressable
            style={styles.addButton}
            onPress={handleAddTask}
          >
            <Plus size={19} color="#FFFFFF" />
          </Pressable>
        </View>

        {/* DATES */}
        <View style={styles.dateSection}>
          <View style={styles.sectionHeading}>
            <View style={styles.sectionTitleRow}>
              <CalendarDays size={15} color="#A78BFA" />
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
              <View>
                <Text style={styles.selectedDateCaption}>
                  YOUR SCHEDULE FOR
                </Text>

                <Text style={styles.selectedDateTitle}>
                  {formatDate(activeDate)}
                </Text>
              </View>

              <View style={styles.taskCountBadge}>
                <ListTodo size={13} color="#B9A1FF" />

                <Text style={styles.taskCountText}>
                  {dailyTasks.length} Tasks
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
                    {dailyTasks.length}
                  </Text>

                  <Text style={styles.miniStatSubtext}>
                    {completedCount} completed
                  </Text>
                </View>

                <CompletionCircle
                  completed={completedCount}
                  total={dailyTasks.length}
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

              <Clock3 size={18} color="#A78BFA" />
            </View>

            {/* TIMELINE */}
            <View style={styles.timelineContainer}>
              {dailyTasks.map(renderTask)}
            </View>
          </>
        ) : (
          <View style={styles.emptyCard}>
            <CalendarDays size={34} color="#A78BFA" />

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
    backgroundColor: "#100D18",
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 22,
    paddingBottom: 25,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 23,
  },
  eyebrow: {
    color: "#A78BFA",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 5,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 25,
    fontWeight: "800",
  },
  headerSubtitle: {
    color: "#958BA4",
    fontSize: 10,
    marginTop: 5,
  },
  addButton: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#7654D6",
    justifyContent: "center",
    alignItems: "center",
  },

  // Date Selector
  dateSection: {
    marginBottom: 25,
  },
  sectionHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 13,
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  sectionHint: {
    color: "#9387A6",
    fontSize: 9,
  },
  dateList: {
    gap: 9,
    paddingRight: 5,
  },
  dateItem: {
    width: 75,
    minHeight: 105,
    borderRadius: 13,
    backgroundColor: "#211A30",
    borderWidth: 1,
    borderColor: "#382C4C",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
  },
  activeDateItem: {
    backgroundColor: "#7654D6",
    borderColor: "#A78BFA",
  },
  dateWeekday: {
    color: "#A99DBA",
    fontSize: 9,
    fontWeight: "600",
  },
  dateDay: {
    color: "#FFFFFF",
    fontSize: 23,
    fontWeight: "800",
    marginVertical: 3,
  },
  dateMonth: {
    color: "#A99DBA",
    fontSize: 10,
    fontWeight: "600",
  },
  activeDateText: {
    color: "#FFFFFF",
  },
  dateTaskCount: {
    backgroundColor: "#7654D630",
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
    marginTop: 7,
  },
  activeDateTaskCount: {
    backgroundColor: "#FFFFFF30",
  },
  dateTaskCountText: {
    color: "#C4B5FD",
    fontSize: 8,
    fontWeight: "700",
  },
  activeDateCountText: {
    color: "#FFFFFF",
  },

  // Selected Date
  selectedDateHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  selectedDateCaption: {
    color: "#A78BFA",
    fontSize: 8,
    fontWeight: "700",
    letterSpacing: 1.2,
    marginBottom: 5,
  },
  selectedDateTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  taskCountBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#7654D625",
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
  },
  taskCountText: {
    color: "#C4B5FD",
    fontSize: 9,
    fontWeight: "700",
  },

  // Compact Task Statistics
  miniStatsContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 23,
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
    letterSpacing: 0.6,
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
  },

  // Timeline Layout
  timelineRow: {
    flexDirection: "row",
    minHeight: 130,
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
  endTime: {
    color: "#81758F",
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

  // Task Content - No Box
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
    marginBottom: 6,
  },
  completedTitle: {
    color: "#AAB8AC",
  },
  description: {
    color: "#A49BAF",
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
    fontWeight: "700",
  },
  durationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  durationText: {
    color: "#81758F",
    fontSize: 8,
  },
  taskSeparator: {
    height: 1,
    backgroundColor: "#30263D",
    marginTop: 17,
  },

  // Empty State
  emptyHint: {
    color: "#958BA4",
    fontSize: 11,
    paddingVertical: 15,
  },
  emptyCard: {
    backgroundColor: "#211A30",
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#382C4C",
    padding: 25,
    alignItems: "center",
  },
  emptyTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 13,
  },
  emptyDescription: {
    color: "#A49BAF",
    fontSize: 11,
    textAlign: "center",
    lineHeight: 17,
    marginTop: 8,
    marginBottom: 18,
  },
  emptyButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#7654D6",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 9,
  },
  emptyButtonText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
});
