
import React, { useMemo } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  ActivityIndicator,
  Alert,
  RefreshControl,
} from "react-native";

import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SecureStore from "expo-secure-store";

import {
  ArrowLeft,
  Clock3,
  Circle,
  CheckCircle2,
  Check,
  Sparkles,
  CalendarDays,
  Flag,
  RefreshCw,
} from "lucide-react-native";

import Svg, { Circle as SvgCircle } from "react-native-svg";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import API_BASE_URL from "@/services/api";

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

type Priority = "low" | "medium" | "high" | "urgent";

type TaskStatus = "pending" | "completed" | "failed";

type BackendTask = {
  id: string;
  title: string;
  description?: string | null;
  task_date: string;
  start_time: string | null;
  end_time: string | null;
  priority: Priority;
  category: string | null;
  status: TaskStatus;
};

type Task = {
  id: string;
  title: string;
  time: string;
  category: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  completed: boolean;
  status: TaskStatus;
};

type UpdateTaskVariables = {
  taskId: string;
  status: "pending" | "completed";
};

// --------------------------------------------------
// QUERY KEY
// --------------------------------------------------

const taskQueryKey = (date: string) => ["tasks", date];

// --------------------------------------------------
// DATE HELPERS
// --------------------------------------------------

const getLocalDate = () => {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// --------------------------------------------------
// TIME HELPERS
// --------------------------------------------------

const formatTime = (time: string | null) => {
  if (!time) return "Not scheduled";

  const parts = time.split(":");

  if (parts.length < 2) return time;

  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);

  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return time;
  }

  const period = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${period}`;
};

const formatTaskTime = (
  startTime: string | null,
  endTime: string | null
) => {
  if (!startTime && !endTime) {
    return "Time not specified";
  }

  if (!startTime) return formatTime(endTime);
  if (!endTime) return formatTime(startTime);

  return `${formatTime(startTime)} – ${formatTime(endTime)}`;
};

// --------------------------------------------------
// PRIORITY HELPERS
// --------------------------------------------------

const formatPriority = (
  priority: Priority
): Task["priority"] => {
  switch (priority) {
    case "urgent":
      return "Urgent";
    case "high":
      return "High";
    case "medium":
      return "Medium";
    default:
      return "Low";
  }
};

// --------------------------------------------------
// API HELPERS
// --------------------------------------------------

const getAuthHeaders = async () => {
  const token = await SecureStore.getItemAsync("access_token");

  if (!token) {
    throw new Error("Your session has expired. Please log in again.");
  }

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// Fetch today's tasks
const fetchTodayTasks = async (
  today: string
): Promise<BackendTask[]> => {
  const headers = await getAuthHeaders();

  const response = await fetch(
    `${API_BASE_URL}/tasks?task_date=${today}`,
    {
      method: "GET",
      headers,
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail || "Unable to fetch today's tasks."
    );
  }

  const data = await response.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid task data received from server.");
  }

  return data;
};

// Update task status
const updateTaskStatus = async ({
  taskId,
  status,
}: UpdateTaskVariables): Promise<BackendTask> => {
  const headers = await getAuthHeaders();

  const response = await fetch(
    `${API_BASE_URL}/tasks/${taskId}`,
    {
      method: "PUT",
      headers,
      body: JSON.stringify({ status }),
    }
  );

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail || "Unable to update task."
    );
  }

  return response.json();
};

// --------------------------------------------------
// BACKEND DATA CONVERSION
// --------------------------------------------------

const convertBackendTask = (task: BackendTask): Task => ({
  id: task.id,
  title: task.title,
  time: formatTaskTime(task.start_time, task.end_time),
  category: task.category || "Other",
  priority: formatPriority(task.priority),
  completed: task.status === "completed",
  status: task.status,
});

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

export default function TodayTasksScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const today = getLocalDate();

  // --------------------------------------------------
  // REACT QUERY: FETCH AND CACHE
  // --------------------------------------------------

  const {
    data: backendTasks = [],
    isLoading,
    isRefetching,
    isError,
    error,
    refetch,
  } = useQuery<BackendTask[], Error>({
    queryKey: taskQueryKey(today),
    queryFn: () => fetchTodayTasks(today),

    // Keep data fresh for 1 minute.
    staleTime: 60 * 1000,

    // Keep unused cache for 5 minutes.
    gcTime: 5 * 60 * 1000,

    // Retry once if the request fails.
    retry: 1,

    // Don't automatically refetch every time this screen mounts.
    refetchOnMount: true,

    // React Native does not need browser window-focus refetching.
    refetchOnWindowFocus: false,

    // Refetch when internet connection is restored.
    refetchOnReconnect: true,
  });

  // --------------------------------------------------
  // CONVERT AND SORT TASKS
  // --------------------------------------------------

  const tasks = useMemo(() => {
    return backendTasks
      .filter((task) => task.task_date === today)
      .map(convertBackendTask)
      .sort((a, b) => {
        const first =
          backendTasks.find((item) => item.id === a.id)?.start_time || "99:99";

        const second =
          backendTasks.find((item) => item.id === b.id)?.start_time || "99:99";

        return first.localeCompare(second);
      });
  }, [backendTasks, today]);

  // --------------------------------------------------
  // OPTIMISTIC TASK STATUS UPDATE
  // --------------------------------------------------

  const statusMutation = useMutation<
    BackendTask,
    Error,
    UpdateTaskVariables,
    { previousTasks?: BackendTask[] }
  >({
    mutationFn: updateTaskStatus,

    onMutate: async ({ taskId, status }) => {
      // Stop an ongoing fetch so it doesn't overwrite our update.
      await queryClient.cancelQueries({
        queryKey: taskQueryKey(today),
      });

      // Save previous data for rollback.
      const previousTasks = queryClient.getQueryData<BackendTask[]>(
        taskQueryKey(today)
      );

      // Immediately update the cached task.
      queryClient.setQueryData<BackendTask[]>(
        taskQueryKey(today),
        (oldTasks) =>
          oldTasks?.map((task) =>
            task.id === taskId
              ? { ...task, status }
              : task
          ) ?? []
      );

      return { previousTasks };
    },

    onError: (mutationError, variables, context) => {
      // Restore the old data if the backend update fails.
      if (context?.previousTasks) {
        queryClient.setQueryData(
          taskQueryKey(today),
          context.previousTasks
        );
      }

      Alert.alert(
        "Update failed",
        mutationError.message || "Unable to update task."
      );
    },

    onSettled: () => {
      // Confirm the final server state.
      queryClient.invalidateQueries({
        queryKey: taskQueryKey(today),
      });
    },
  });

  // --------------------------------------------------
  // PULL TO REFRESH
  // --------------------------------------------------

  const onRefresh = () => {
    refetch();
  };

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
  // TOGGLE TASK
  // --------------------------------------------------

  const toggleTask = (task: Task) => {
    if (statusMutation.isPending) return;

    const newStatus =
      task.completed ? "pending" : "completed";

    statusMutation.mutate({
      taskId: task.id,
      status: newStatus,
    });
  };

  // --------------------------------------------------
  // PRIORITY COLOR
  // --------------------------------------------------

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

    const isUpdating =
      statusMutation.isPending &&
      statusMutation.variables?.taskId === task.id;

    return (
      <View key={task.id} style={styles.timelineRow}>
        <View style={styles.timeColumn}>
          <Text style={styles.startTime}>{startTime}</Text>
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
              onPress={() => toggleTask(task)}
              disabled={statusMutation.isPending}
              hitSlop={10}
              style={styles.completionButton}
            >
              {isUpdating ? (
                <ActivityIndicator
                  size="small"
                  color={COLORS.red}
                />
              ) : task.completed ? (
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

            {task.status === "failed" && (
              <Text style={styles.failedLabel}>FAILED</Text>
            )}
          </View>

          {!isLast && <View style={styles.taskSeparator} />}
        </View>
      </View>
    );
  };

  // --------------------------------------------------
  // UI
  // --------------------------------------------------

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          refreshControl={
            <RefreshControl
              refreshing={isRefetching}
              onRefresh={onRefresh}
              tintColor={COLORS.red}
              colors={[COLORS.red]}
            />
          }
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

          {/* INITIAL LOADING */}

          {isLoading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator
                size="large"
                color={COLORS.red}
              />
              <Text style={styles.stateText}>
                Loading today's tasks...
              </Text>
            </View>
          ) : isError && backendTasks.length === 0 ? (
            /* ERROR */

            <View style={styles.stateContainer}>
              <RefreshCw size={27} color={COLORS.red} />

              <Text style={styles.emptyTitle}>
                Unable to load tasks
              </Text>

              <Text style={styles.stateText}>
                {error?.message || "Something went wrong."}
              </Text>

              <Pressable
                style={styles.retryButton}
                onPress={() => refetch()}
              >
                <Text style={styles.retryButtonText}>
                  Try Again
                </Text>
              </Pressable>
            </View>
          ) : (
            <>
              {/* BACKGROUND REFRESH INDICATOR */}

              {isRefetching && (
                <View style={styles.refreshIndicator}>
                  <ActivityIndicator
                    size="small"
                    color={COLORS.red}
                  />
                  <Text style={styles.refreshText}>
                    Updating tasks...
                  </Text>
                </View>
              )}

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

              {/* EMPTY STATE */}

              {tasks.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <View style={styles.emptyIcon}>
                    <CalendarDays
                      size={27}
                      color={COLORS.red}
                    />
                  </View>

                  <Text style={styles.emptyTitle}>
                    No tasks for today
                  </Text>

                  <Text style={styles.emptyDescription}>
                    You haven't added any tasks for today.
                    Enjoy your free time or create a new task.
                  </Text>

                  <Pressable
                    style={styles.addTaskButton}
                    onPress={() => router.push("/add-task")}
                  >
                    <Text style={styles.addTaskButtonText}>
                      + Add Task
                    </Text>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.timelineContainer}>
                  {tasks.map(renderTask)}
                </View>
              )}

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

              {priorityTasks.length > 0 && (
                <View style={styles.suggestionCard}>
                  <View style={styles.suggestionIcon}>
                    <Flag size={19} color={COLORS.red} />
                  </View>

                  <View style={styles.suggestionContent}>
                    <Text style={styles.suggestionTitle}>
                      Focus on priority tasks
                    </Text>

                    <Text style={styles.suggestionDescription}>
                      You have {priorityTasks.length} high or urgent
                      priority task(s). Consider completing them first.
                    </Text>
                  </View>
                </View>
              )}

              {completedCount === tasks.length &&
                tasks.length > 0 && (
                  <View style={styles.suggestionCard}>
                    <View style={styles.suggestionIcon}>
                      <CheckCircle2
                        size={19}
                        color={COLORS.green}
                      />
                    </View>

                    <View style={styles.suggestionContent}>
                      <Text style={styles.suggestionTitle}>
                        Excellent work!
                      </Text>

                      <Text style={styles.suggestionDescription}>
                        You have completed all your tasks for today.
                        Keep up the great work.
                      </Text>
                    </View>
                  </View>
                )}

              {tasks.length > 0 &&
                completedCount < tasks.length && (
                  <View style={styles.suggestionCard}>
                    <View style={styles.suggestionIcon}>
                      <Sparkles
                        size={19}
                        color={COLORS.red}
                      />
                    </View>

                    <View style={styles.suggestionContent}>
                      <Text style={styles.suggestionTitle}>
                        Keep making progress
                      </Text>

                      <Text style={styles.suggestionDescription}>
                        {tasks.length - completedCount} task(s)
                        remain incomplete. Take them one at a time.
                      </Text>
                    </View>
                  </View>
                )}
            </>
          )}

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

  failedLabel: {
    color: COLORS.red,
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.7,
  },

  taskSeparator: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: 17,
  },

  // LOADING AND EMPTY STATES

  stateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 55,
    paddingHorizontal: 20,
  },

  stateText: {
    color: COLORS.muted,
    fontSize: 11,
    textAlign: "center",
    marginTop: 12,
    lineHeight: 18,
  },

  emptyContainer: {
    backgroundColor: COLORS.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: "center",
    padding: 25,
    marginBottom: 28,
  },

  emptyIcon: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: COLORS.redSoft,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },

  emptyTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
    marginTop: 13,
  },

  emptyDescription: {
    color: COLORS.muted,
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
    marginTop: 8,
  },

  retryButton: {
    backgroundColor: COLORS.red,
    borderRadius: 9,
    paddingHorizontal: 23,
    paddingVertical: 11,
    marginTop: 18,
  },

  retryButtonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
  },

  addTaskButton: {
    backgroundColor: COLORS.red,
    borderRadius: 9,
    paddingHorizontal: 23,
    paddingVertical: 11,
    marginTop: 18,
  },

  addTaskButtonText: {
    color: COLORS.white,
    fontSize: 11,
    fontWeight: "800",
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

  // BACKGROUND REFRESH INDICATOR

  refreshIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 15,
  },

  refreshText: {
    color: COLORS.muted,
    fontSize: 10,
  },
});
