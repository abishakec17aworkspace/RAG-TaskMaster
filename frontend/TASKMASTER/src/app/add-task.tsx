
import React, { useState } from "react";

import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  StyleSheet,
  ImageBackground,
  StatusBar,
  Alert,
  Switch,
  ActivityIndicator,
} from "react-native";

import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import * as SecureStore from "expo-secure-store";
import { jwtDecode } from "jwt-decode";

import {
  ArrowLeft,
  Plus,
  Trash2,
  CalendarDays,
  Clock3,
  Save,
  Copy,
} from "lucide-react-native";

import {
  createLocalTask,
  LocalTaskCreate,
} from "@/services/localTaskService";

// ============================================
// COLORS
// ============================================

const C = {
  black: "#090909",
  card: "#171719",
  input: "#222225",
  white: "#FFFFFF",
  gray: "#999999",
  muted: "#696969",
  border: "#303034",
  red: "#D92D36",
  redLight: "#FF424F",
};

// ============================================
// TYPES
// ============================================

type TaskItem = {
  localId: string;
  title: string;
  description: string;
  priority: "low" | "medium" | "high" | "urgent";
  category: string;
  useCustomSchedule: boolean;
  taskDate: string;
  startTime: string;
  endTime: string;
};

type SupabaseJwt = {
  sub?: string;
  exp?: number;
};

const PRIORITIES = ["low", "medium", "high", "urgent"] as const;

const CATEGORIES = [
  "Work",
  "Personal",
  "Study",
  "Meeting",
  "Other",
];

// ============================================
// DATE HELPERS - INDIA TIMEZONE
// ============================================

const getLocalDate = (): string => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;

  return `${year}-${month}-${day}`;
};

const isValidDate = (value: string): boolean => {
  const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);

  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const parsed = new Date(Date.UTC(year, month - 1, day));

  return (
    parsed.getUTCFullYear() === year &&
    parsed.getUTCMonth() === month - 1 &&
    parsed.getUTCDate() === day
  );
};

const isPastDate = (value: string): boolean => {
  if (!isValidDate(value)) return false;

  return value.trim() < getLocalDate();
};

// ============================================
// TIME HELPERS
// ============================================

const timeToMinutes = (value: string): number | null => {
  const match = value.trim().match(/^([01]?\d|2[0-3]):([0-5]\d)$/);

  if (!match) return null;

  return Number(match[1]) * 60 + Number(match[2]);
};

const normalizeTime = (value: string): string | null => {
  const minutes = timeToMinutes(value);

  if (minutes === null) return null;

  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  return `${String(hours).padStart(2, "0")}:${String(
    remaining
  ).padStart(2, "0")}:00`;
};

// ============================================
// TASK CREATION HELPER
// ============================================

const createEmptyTask = (
  date: string,
  startTime: string,
  endTime: string
): TaskItem => ({
  localId: `${Date.now()}-${Math.random()}`,
  title: "",
  description: "",
  priority: "medium",
  category: "Work",
  useCustomSchedule: false,
  taskDate: date,
  startTime,
  endTime,
});

// ============================================
// SCREEN
// ============================================

export default function AddTaskScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{ date?: string }>();

  const initialDate =
    typeof params.date === "string" &&
    isValidDate(params.date) &&
    !isPastDate(params.date)
      ? params.date
      : getLocalDate();

  const [commonDate, setCommonDate] = useState(initialDate);

  const [commonStartTime, setCommonStartTime] = useState("09:00");
  const [commonEndTime, setCommonEndTime] = useState("10:00");

  const [tasks, setTasks] = useState<TaskItem[]>([
    createEmptyTask(initialDate, "09:00", "10:00"),
  ]);

  const [isSaving, setIsSaving] = useState(false);

  // ============================================
  // TASK CARD OPERATIONS
  // ============================================

  const updateTask = (
    localId: string,
    updates: Partial<TaskItem>
  ) => {
    setTasks((previous) =>
      previous.map((task) =>
        task.localId === localId
          ? { ...task, ...updates }
          : task
      )
    );
  };

  const addTask = () => {
    setTasks((previous) => [
      ...previous,
      createEmptyTask(
        commonDate,
        commonStartTime,
        commonEndTime
      ),
    ]);
  };

  const removeTask = (localId: string) => {
    if (tasks.length === 1) {
      Alert.alert(
        "At least one task required",
        "You must keep at least one task in the list."
      );
      return;
    }

    setTasks((previous) =>
      previous.filter((task) => task.localId !== localId)
    );
  };

  const duplicateTask = (task: TaskItem) => {
    setTasks((previous) => [
      ...previous,
      {
        ...task,
        localId: `${Date.now()}-${Math.random()}`,
        title: task.title ? `${task.title} (Copy)` : "",
      },
    ]);
  };

  // ============================================
  // VALIDATE ALL TASKS
  // ============================================

  const validateTasks = (): LocalTaskCreate[] | null => {
    if (!tasks.length) {
      Alert.alert("No tasks found", "Please add at least one task.");
      return null;
    }

    if (tasks.length > 100) {
      Alert.alert(
        "Too many tasks",
        "You can submit a maximum of 100 tasks at once."
      );
      return null;
    }

    if (!isValidDate(commonDate)) {
      Alert.alert(
        "Invalid common date",
        "Enter a valid date in YYYY-MM-DD format."
      );
      return null;
    }

    if (isPastDate(commonDate)) {
      Alert.alert(
        "Past Date Not Allowed",
        "Select today or a future date."
      );
      return null;
    }

    const commonStart = timeToMinutes(commonStartTime);
    const commonEnd = timeToMinutes(commonEndTime);

    if (commonStart === null || commonEnd === null) {
      Alert.alert(
        "Invalid common time",
        "Enter time in 24-hour format, such as 09:00."
      );
      return null;
    }

    if (commonEnd <= commonStart) {
      Alert.alert(
        "Invalid common time",
        "End time must be later than start time."
      );
      return null;
    }

    const payload: LocalTaskCreate[] = [];

    for (let index = 0; index < tasks.length; index++) {
      const task = tasks[index];
      const taskNumber = index + 1;

      if (!task.title.trim()) {
        Alert.alert(
          `Task ${taskNumber}: Title required`,
          "Please enter a title for this task."
        );
        return null;
      }

      const selectedDate = task.useCustomSchedule
        ? task.taskDate.trim()
        : commonDate.trim();

      const selectedStart = task.useCustomSchedule
        ? task.startTime
        : commonStartTime;

      const selectedEnd = task.useCustomSchedule
        ? task.endTime
        : commonEndTime;

      if (!isValidDate(selectedDate)) {
        Alert.alert(
          `Task ${taskNumber}: Invalid date`,
          "Enter a real date in YYYY-MM-DD format."
        );
        return null;
      }

      if (isPastDate(selectedDate)) {
        Alert.alert(
          `Task ${taskNumber}: Past date not allowed`,
          `You cannot create "${task.title.trim()}" for ${selectedDate}.`
        );
        return null;
      }

      const startMinutes = timeToMinutes(selectedStart);
      const endMinutes = timeToMinutes(selectedEnd);

      if (startMinutes === null || endMinutes === null) {
        Alert.alert(
          `Task ${taskNumber}: Invalid time`,
          "Use 24-hour time, such as 09:30 or 14:45."
        );
        return null;
      }

      if (endMinutes <= startMinutes) {
        Alert.alert(
          `Task ${taskNumber}: Invalid schedule`,
          "End time must be later than start time."
        );
        return null;
      }

      const normalizedStart = normalizeTime(selectedStart);
      const normalizedEnd = normalizeTime(selectedEnd);

      if (!normalizedStart || !normalizedEnd) {
        Alert.alert(
          `Task ${taskNumber}: Invalid time`,
          "Please enter valid start and end times."
        );
        return null;
      }

      payload.push({
        title: task.title.trim(),
        description: task.description.trim() || null,
        task_date: selectedDate,
        start_time: normalizedStart,
        end_time: normalizedEnd,
        priority: task.priority,
        category: task.category,
      });
    }

    return payload;
  };

  // ============================================
  // GET AUTHENTICATED USER ID
  // ============================================

  const getAuthenticatedUserId = async (): Promise<string> => {
    const accessToken = await SecureStore.getItemAsync("access_token");

    if (!accessToken) {
      throw new Error(
        "Your saved session could not be found. Please sign in again."
      );
    }

    let decoded: SupabaseJwt;

    try {
      decoded = jwtDecode<SupabaseJwt>(accessToken);
    } catch {
      throw new Error(
        "Unable to identify your saved account. Please sign in again."
      );
    }

    if (!decoded.sub) {
      throw new Error(
        "Your authentication token does not contain a user ID."
      );
    }

    // The sub claim is used only to separate local user data.
    // FastAPI must independently verify the token for cloud access.
    return decoded.sub;
  };

  // ============================================
  // SAVE ALL TASKS TO SQLITE
  // ============================================

  const handleSaveAll = async () => {
    if (isSaving) return;

    const payload = validateTasks();

    if (!payload) return;

    try {
      setIsSaving(true);

      const userId = await getAuthenticatedUserId();

      console.log("LOCAL BULK TASK REQUEST:", payload);

      // Save tasks directly to SQLite.
      // No internet or FastAPI request is required.
      for (const task of payload) {
        await createLocalTask(userId, task);
      }

      console.log("LOCAL TASKS SAVED SUCCESSFULLY");

      Alert.alert(
        "Tasks Saved Successfully",
        `${payload.length} tasks have been saved on this device. They will synchronize with your account when internet is available.`,
        [
          {
            text: "Done",
            onPress: () => router.back(),
          },
        ]
      );
    } catch (error: any) {
      console.log("LOCAL TASK ERROR:", error);

      Alert.alert(
        "Unable to Save Tasks",
        error?.message || "Please try again."
      );
    } finally {
      setIsSaving(false);
    }
  };

  // ============================================
  // REUSABLE INPUTS
  // ============================================

  const renderTimeField = (
    label: string,
    value: string,
    onChange: (value: string) => void
  ) => (
    <View style={styles.timeField}>
      <Text style={styles.fieldLabel}>{label}</Text>

      <View style={styles.iconInput}>
        <Clock3 size={15} color={C.gray} />

        <TextInput
          style={styles.iconTextInput}
          value={value}
          onChangeText={onChange}
          placeholder="09:00"
          placeholderTextColor={C.muted}
          keyboardType="numbers-and-punctuation"
          maxLength={5}
        />
      </View>
    </View>
  );

  const renderDateField = (
    label: string,
    value: string,
    onChange: (value: string) => void
  ) => (
    <View>
      <Text style={styles.fieldLabel}>{label}</Text>

      <View style={styles.iconInput}>
        <CalendarDays size={15} color={C.gray} />

        <TextInput
          style={styles.iconTextInput}
          value={value}
          onChangeText={onChange}
          placeholder="YYYY-MM-DD"
          placeholderTextColor={C.muted}
          keyboardType="numbers-and-punctuation"
          maxLength={10}
        />
      </View>

      <Text style={styles.dateHelper}>
        Today: {getLocalDate()} · Past dates are not allowed.
      </Text>
    </View>
  );

  // ============================================
  // UI
  // ============================================

  return (
    <ImageBackground
      source={require("../../assets/images/Kry-Task.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.overlay} />

      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Pressable
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ArrowLeft size={19} color={C.white} />
          </Pressable>

          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>
              Bulk Task Entry
            </Text>

            <Text style={styles.headerSubtitle}>
              CREATE MULTIPLE TASKS AT ONCE
            </Text>
          </View>

          <View style={styles.countBadge}>
            <Text style={styles.countText}>{tasks.length}</Text>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.heading}>
            Plan everything.
          </Text>

          <Text style={styles.subheading}>
            Add multiple tasks and save them together.
          </Text>

          {/* COMMON SCHEDULE */}

          <View style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <View style={styles.sectionIcon}>
                <CalendarDays size={17} color={C.redLight} />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.sectionTitle}>
                  Common Schedule
                </Text>

                <Text style={styles.sectionSubtitle}>
                  Default date and time for every task
                </Text>
              </View>
            </View>

            {renderDateField(
              "DEFAULT DATE",
              commonDate,
              setCommonDate
            )}

            <View style={styles.timeRow}>
              {renderTimeField(
                "START TIME",
                commonStartTime,
                setCommonStartTime
              )}

              {renderTimeField(
                "END TIME",
                commonEndTime,
                setCommonEndTime
              )}
            </View>

            <Text style={styles.helperText}>
              Tasks use this schedule unless you enable an
              individual schedule on a task card.
            </Text>
          </View>

          {/* TASK LIST HEADER */}

          <View style={styles.listHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Your Tasks
              </Text>

              <Text style={styles.sectionSubtitle}>
                {tasks.length} task{tasks.length === 1 ? "" : "s"} added
              </Text>
            </View>

            <Pressable
              style={styles.addButton}
              onPress={addTask}
            >
              <Plus size={16} color={C.white} />
              <Text style={styles.addButtonText}>Add Task</Text>
            </Pressable>
          </View>

          {/* TASK CARDS */}

          {tasks.map((task, index) => (
            <View key={task.localId} style={styles.taskCard}>
              <View style={styles.taskCardHeader}>
                <View style={styles.taskNumber}>
                  <Text style={styles.taskNumberText}>
                    {String(index + 1).padStart(2, "0")}
                  </Text>
                </View>

                <Text style={styles.taskCardTitle}>
                  Task {index + 1}
                </Text>

                <View style={{ flex: 1 }} />

                <Pressable
                  style={styles.smallIconButton}
                  onPress={() => duplicateTask(task)}
                >
                  <Copy size={15} color={C.gray} />
                </Pressable>

                <Pressable
                  style={styles.smallIconButton}
                  onPress={() => removeTask(task.localId)}
                >
                  <Trash2 size={15} color={C.redLight} />
                </Pressable>
              </View>

              <Text style={styles.fieldLabel}>
                TASK TITLE
              </Text>

              <TextInput
                style={styles.input}
                value={task.title}
                onChangeText={(value) =>
                  updateTask(task.localId, { title: value })
                }
                placeholder="What do you need to do?"
                placeholderTextColor={C.muted}
                maxLength={200}
              />

              <Text style={styles.fieldLabel}>
                DESCRIPTION (OPTIONAL)
              </Text>

              <TextInput
                style={[styles.input, styles.descriptionInput]}
                value={task.description}
                onChangeText={(value) =>
                  updateTask(task.localId, {
                    description: value,
                  })
                }
                placeholder="Add some details..."
                placeholderTextColor={C.muted}
                multiline
                textAlignVertical="top"
              />

              <Text style={styles.fieldLabel}>PRIORITY</Text>

              <View style={styles.chipRow}>
                {PRIORITIES.map((priority) => {
                  const active = task.priority === priority;

                  return (
                    <Pressable
                      key={priority}
                      style={[
                        styles.chip,
                        active && styles.activeChip,
                      ]}
                      onPress={() =>
                        updateTask(task.localId, { priority })
                      }
                    >
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.activeChipText,
                        ]}
                      >
                        {priority.toUpperCase()}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <Text style={styles.fieldLabel}>CATEGORY</Text>

              <View style={styles.chipRow}>
                {CATEGORIES.map((category) => {
                  const active = task.category === category;

                  return (
                    <Pressable
                      key={category}
                      style={[
                        styles.chip,
                        active && styles.activeChip,
                      ]}
                      onPress={() =>
                        updateTask(task.localId, { category })
                      }
                    >
                      <Text
                        style={[
                          styles.chipText,
                          active && styles.activeChipText,
                        ]}
                      >
                        {category}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              <View style={styles.scheduleDivider} />

              <View style={styles.customScheduleRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.settingTitle}>
                    Individual Schedule
                  </Text>

                  <Text style={styles.settingSubtitle}>
                    Use a different date or time for this task
                  </Text>
                </View>

                <Switch
                  value={task.useCustomSchedule}
                  onValueChange={(enabled) =>
                    updateTask(task.localId, {
                      useCustomSchedule: enabled,
                      taskDate: commonDate,
                      startTime: commonStartTime,
                      endTime: commonEndTime,
                    })
                  }
                  trackColor={{
                    false: "#444444",
                    true: C.red,
                  }}
                  thumbColor={C.white}
                />
              </View>

              {task.useCustomSchedule ? (
                <View style={styles.customSchedule}>
                  {renderDateField(
                    "TASK DATE",
                    task.taskDate,
                    (value) =>
                      updateTask(task.localId, {
                        taskDate: value,
                      })
                  )}

                  <View style={styles.timeRow}>
                    {renderTimeField(
                      "START TIME",
                      task.startTime,
                      (value) =>
                        updateTask(task.localId, {
                          startTime: value,
                        })
                    )}

                    {renderTimeField(
                      "END TIME",
                      task.endTime,
                      (value) =>
                        updateTask(task.localId, {
                          endTime: value,
                        })
                    )}
                  </View>
                </View>
              ) : (
                <View style={styles.sharedScheduleInfo}>
                  <CalendarDays size={14} color={C.redLight} />

                  <Text style={styles.sharedScheduleText}>
                    {commonDate} · {commonStartTime}–{commonEndTime}
                  </Text>
                </View>
              )}
            </View>
          ))}

          {/* ADD ANOTHER TASK */}

          <Pressable
            style={styles.addAnotherButton}
            onPress={addTask}
          >
            <Plus size={18} color={C.redLight} />

            <Text style={styles.addAnotherText}>
              Add Another Task
            </Text>
          </Pressable>

          {/* SAVE ALL */}

          <View style={styles.saveSection}>
            <View style={styles.saveInfo}>
              <Text style={styles.saveCount}>
                {tasks.length} task{tasks.length === 1 ? "" : "s"}
              </Text>

              <Text style={styles.saveSubtitle}>
                Saved locally first · Sync when online
              </Text>
            </View>

            <Pressable
              style={[
                styles.saveButton,
                isSaving && styles.disabledButton,
              ]}
              onPress={handleSaveAll}
              disabled={isSaving}
            >
              {isSaving ? (
                <ActivityIndicator color={C.white} />
              ) : (
                <>
                  <Save size={17} color={C.white} />

                  <Text style={styles.saveButtonText}>
                    Save All Tasks
                  </Text>
                </>
              )}
            </Pressable>
          </View>

          <Text style={styles.footer}>
            BUILT FOR BETTER PRODUCTIVITY
          </Text>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: C.black,
  },

  overlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0,0,0,0.82)",
  },

  safeArea: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 17,
    paddingVertical: 10,
  },

  backButton: {
    width: 38,
    height: 38,
    borderRadius: 11,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
  },

  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  headerTitle: {
    color: C.white,
    fontSize: 16,
    fontWeight: "900",
  },

  headerSubtitle: {
    color: C.gray,
    fontSize: 8,
    letterSpacing: 1.1,
    marginTop: 3,
  },

  countBadge: {
    minWidth: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#46191E",
    borderWidth: 1,
    borderColor: "#873039",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 7,
  },

  countText: {
    color: C.redLight,
    fontSize: 12,
    fontWeight: "900",
  },

  scrollContent: {
    paddingHorizontal: 17,
    paddingTop: 12,
    paddingBottom: 40,
  },

  heading: {
    color: C.white,
    fontSize: 25,
    fontWeight: "900",
  },

  subheading: {
    color: C.gray,
    fontSize: 11,
    marginTop: 5,
    marginBottom: 19,
  },

  sectionCard: {
    backgroundColor: "rgba(23,23,25,0.97)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#743039",
    padding: 14,
    marginBottom: 24,
    shadowColor: C.red,
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },

  sectionHeading: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },

  sectionIcon: {
    width: 35,
    height: 35,
    borderRadius: 10,
    backgroundColor: "#35191D",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  sectionTitle: {
    color: C.white,
    fontSize: 14,
    fontWeight: "900",
  },

  sectionSubtitle: {
    color: C.gray,
    fontSize: 10,
    marginTop: 3,
  },

  fieldLabel: {
    color: C.gray,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.9,
    marginBottom: 7,
    marginTop: 12,
  },

  iconInput: {
    minHeight: 42,
    borderRadius: 9,
    backgroundColor: C.input,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    gap: 9,
  },

  iconTextInput: {
    flex: 1,
    minWidth: 0,
    color: C.white,
    fontSize: 12,
    paddingVertical: 9,
  },

  dateHelper: {
    color: C.muted,
    fontSize: 9,
    marginTop: 5,
  },

  timeRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 3,
  },

  timeField: {
    flex: 1,
  },

  helperText: {
    color: C.muted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 12,
  },

  listHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },

  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    backgroundColor: C.red,
    borderRadius: 8,
    paddingHorizontal: 11,
    height: 34,
  },

  addButtonText: {
    color: C.white,
    fontSize: 10,
    fontWeight: "800",
  },

  taskCard: {
    backgroundColor: "rgba(23,23,25,0.98)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
    marginBottom: 13,
  },

  taskCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 8,
  },

  taskNumber: {
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: "#43191E",
    alignItems: "center",
    justifyContent: "center",
  },

  taskNumberText: {
    color: C.redLight,
    fontSize: 10,
    fontWeight: "900",
  },

  taskCardTitle: {
    color: C.white,
    fontSize: 13,
    fontWeight: "900",
  },

  smallIconButton: {
    width: 29,
    height: 29,
    borderRadius: 8,
    backgroundColor: C.input,
    alignItems: "center",
    justifyContent: "center",
  },

  input: {
    minHeight: 42,
    borderRadius: 9,
    backgroundColor: C.input,
    paddingHorizontal: 11,
    color: C.white,
    fontSize: 12,
  },

  descriptionInput: {
    minHeight: 60,
    paddingTop: 10,
  },

  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  chip: {
    minHeight: 31,
    justifyContent: "center",
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.border,
  },

  activeChip: {
    backgroundColor: C.red,
    borderColor: C.redLight,
  },

  chipText: {
    color: "#CCCCCC",
    fontSize: 9,
    fontWeight: "800",
  },

  activeChipText: {
    color: C.white,
  },

  scheduleDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 15,
  },

  customScheduleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  settingTitle: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
  },

  settingSubtitle: {
    color: C.gray,
    fontSize: 9,
    marginTop: 3,
  },

  customSchedule: {
    marginTop: 9,
  },

  sharedScheduleInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    backgroundColor: "#2B191C",
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },

  sharedScheduleText: {
    color: "#F3C5C8",
    fontSize: 10,
    fontWeight: "700",
  },

  addAnotherButton: {
    minHeight: 44,
    borderWidth: 1,
    borderColor: "#873039",
    borderStyle: "dashed",
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginBottom: 18,
  },

  addAnotherText: {
    color: C.redLight,
    fontSize: 11,
    fontWeight: "800",
  },

  saveSection: {
    backgroundColor: C.card,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#663039",
    padding: 12,
    gap: 12,
  },

  saveInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  saveCount: {
    color: C.white,
    fontSize: 13,
    fontWeight: "900",
  },

  saveSubtitle: {
    color: C.gray,
    fontSize: 9,
  },

  saveButton: {
    minHeight: 45,
    borderRadius: 9,
    backgroundColor: C.red,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    shadowColor: C.redLight,
    shadowOpacity: 0.35,
    shadowRadius: 9,
    elevation: 5,
  },

  disabledButton: {
    opacity: 0.6,
  },

  saveButtonText: {
    color: C.white,
    fontSize: 12,
    fontWeight: "900",
  },

  footer: {
    textAlign: "center",
    color: "#666666",
    fontSize: 8,
    letterSpacing: 1.5,
    fontWeight: "700",
    marginTop: 20,
  },
});
