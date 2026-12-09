
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Switch,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Bell,
  Flag,
  Repeat,
  Check,
} from "lucide-react-native";

const priorities = ["Low", "Medium", "High", "Urgent"];
const categories = ["Work", "Personal", "Study", "Meeting", "Other"];

const reminderOptions = [
  "At time of task",
  "5 minutes before",
  "15 minutes before",
  "30 minutes before",
  "1 hour before",
  "1 day before",
];

const repeatOptions = [
  "Does not repeat",
  "Daily",
  "Weekly",
  "Monthly",
];

const getLocalDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const isValidDateFormat = (value: unknown): value is string => {
  if (typeof value !== "string") return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const [year, month, day] = value.split("-").map(Number);
  const parsedDate = new Date(year, month - 1, day);

  return (
    parsedDate.getFullYear() === year &&
    parsedDate.getMonth() === month - 1 &&
    parsedDate.getDate() === day
  );
};

export default function AddTaskScreen() {
  const router = useRouter();

  // Read the selected date passed from CalendarSection
  const { date: selectedDate } = useLocalSearchParams<{
    date?: string;
  }>();

  const initialDate = isValidDateFormat(selectedDate)
    ? selectedDate
    : getLocalDate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(initialDate);
  const [startTime, setStartTime] = useState("09:00 AM");
  const [endTime, setEndTime] = useState("10:00 AM");

  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Work");

  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [reminder, setReminder] = useState("15 minutes before");
  const [repeat, setRepeat] = useState("Does not repeat");

  const [showReminderOptions, setShowReminderOptions] = useState(false);
  const [showRepeatOptions, setShowRepeatOptions] = useState(false);

  const handleSaveTask = () => {
    if (!title.trim()) {
      Alert.alert("Missing Task", "Please enter a task title.");
      return;
    }

    if (
      !isValidDateFormat(date) ||
      !startTime.trim() ||
      !endTime.trim()
    ) {
      Alert.alert(
        "Missing Details",
        "Please enter a valid date, start time and end time."
      );
      return;
    }

    const newTask = {
      title: title.trim(),
      description: description.trim(),
      date,
      startTime,
      endTime,
      priority,
      category,
      notificationEnabled,
      reminder: notificationEnabled ? reminder : null,
      repeat,
    };

    console.log("New Task:", newTask);

    Alert.alert(
      "Task Details Ready",
      "Your task form is complete. Backend saving will be connected next.",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]
    );
  };

  const renderOptions = (
    options: string[],
    selected: string,
    onSelect: (value: string) => void,
    color = "#A78BFA"
  ) => (
    <View style={styles.optionsContainer}>
      {options.map((option) => {
        const active = selected === option;

        return (
          <Pressable
            key={option}
            onPress={() => onSelect(option)}
            style={[
              styles.optionButton,
              active && {
                backgroundColor: color + "25",
                borderColor: color,
              },
            ]}
          >
            <Text
              style={[
                styles.optionText,
                active && { color },
              ]}
            >
              {option}
            </Text>

            {active && <Check size={12} color={color} />}
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <Pressable
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <ArrowLeft size={19} color="#FFFFFF" />
            </Pressable>

            <View style={styles.headerText}>
              <Text style={styles.headerTitle}>Create Task</Text>
              <Text style={styles.headerSubtitle}>
                Plan your next task
              </Text>
            </View>
          </View>

          {/* Task Information */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Task Information</Text>

            <Text style={styles.label}>Task Title *</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="What do you need to do?"
              placeholderTextColor="#827A90"
              style={styles.input}
              maxLength={100}
            />

            <Text style={styles.label}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Add task details..."
              placeholderTextColor="#827A90"
              style={[styles.input, styles.descriptionInput]}
              multiline
              textAlignVertical="top"
            />
          </View>

          {/* Date and Time */}
          <View style={styles.section}>
            <View style={styles.labelWithIcon}>
              <CalendarDays size={14} color="#A78BFA" />
              <Text style={styles.sectionTitle}>Date & Time</Text>
            </View>

            <View style={styles.timeRow}>
              <View style={styles.dateField}>
                <Text style={styles.label}>Task Date *</Text>
                <TextInput
                  value={date}
                  onChangeText={setDate}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor="#827A90"
                  style={styles.input}
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.timeField}>
                <View style={styles.labelWithIcon}>
                  <Clock3 size={12} color="#A78BFA" />
                  <Text style={styles.label}>Start *</Text>
                </View>
                <TextInput
                  value={startTime}
                  onChangeText={setStartTime}
                  placeholder="09:00 AM"
                  placeholderTextColor="#827A90"
                  style={styles.input}
                />
              </View>

              <View style={styles.timeField}>
                <View style={styles.labelWithIcon}>
                  <Clock3 size={12} color="#A78BFA" />
                  <Text style={styles.label}>End *</Text>
                </View>
                <TextInput
                  value={endTime}
                  onChangeText={setEndTime}
                  placeholder="10:00 AM"
                  placeholderTextColor="#827A90"
                  style={styles.input}
                />
              </View>
            </View>
          </View>

          {/* Priority */}
          <View style={styles.section}>
            <View style={styles.labelWithIcon}>
              <Flag size={14} color="#A78BFA" />
              <Text style={styles.sectionTitle}>Priority</Text>
            </View>

            {renderOptions(priorities, priority, setPriority)}
          </View>

          {/* Category */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Category</Text>

            {renderOptions(
              categories,
              category,
              setCategory,
              "#22C3EE"
            )}
          </View>

          {/* Notifications */}
          <View style={styles.section}>
            <View style={styles.notificationHeader}>
              <View style={styles.labelWithIcon}>
                <Bell size={15} color="#A78BFA" />
                <Text style={styles.sectionTitle}>Notifications</Text>
              </View>

              <Switch
                value={notificationEnabled}
                onValueChange={setNotificationEnabled}
                trackColor={{
                  false: "#514B5E",
                  true: "#7654D6",
                }}
                thumbColor="#FFFFFF"
              />
            </View>

            {notificationEnabled && (
              <>
                <Pressable
                  style={styles.dropdown}
                  onPress={() =>
                    setShowReminderOptions(!showReminderOptions)
                  }
                >
                  <Text style={styles.dropdownText}>
                    Remind me: {reminder}
                  </Text>
                  <Text style={styles.dropdownArrow}>
                    {showReminderOptions ? "▲" : "▼"}
                  </Text>
                </Pressable>

                {showReminderOptions &&
                  renderOptions(
                    reminderOptions,
                    reminder,
                    (value) => {
                      setReminder(value);
                      setShowReminderOptions(false);
                    }
                  )}
              </>
            )}
          </View>

          {/* Repeat */}
          <View style={styles.section}>
            <View style={styles.labelWithIcon}>
              <Repeat size={15} color="#A78BFA" />
              <Text style={styles.sectionTitle}>Repeat Task</Text>
            </View>

            <Pressable
              style={styles.dropdown}
              onPress={() => setShowRepeatOptions(!showRepeatOptions)}
            >
              <Text style={styles.dropdownText}>{repeat}</Text>
              <Text style={styles.dropdownArrow}>
                {showRepeatOptions ? "▲" : "▼"}
              </Text>
            </Pressable>

            {showRepeatOptions &&
              renderOptions(
                repeatOptions,
                repeat,
                (value) => {
                  setRepeat(value);
                  setShowRepeatOptions(false);
                }
              )}
          </View>

          {/* Save Button */}
          <Pressable
            style={styles.saveButton}
            onPress={handleSaveTask}
          >
            <Check size={17} color="#FFFFFF" />
            <Text style={styles.saveButtonText}>Save Task</Text>
          </Pressable>

          <Text style={styles.footerText}>
            Fields marked with * are required.
          </Text>
        </View>
      </KeyboardAvoidingView>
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
    flex: 1,
    paddingHorizontal: 14,
    paddingTop: 20,
    paddingBottom: 6,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  backButton: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#292236",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  headerText: {
    flex: 1,
  },
  headerTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  headerSubtitle: {
    color: "#A9A1B7",
    fontSize: 10,
    marginTop: 2,
  },
  section: {
    backgroundColor: "#211A30",
    borderRadius: 12,
    padding: 10,
    marginBottom: 8,
  },
  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
    marginBottom: 7,
  },
  label: {
    color: "#C7C0D2",
    fontSize: 10,
    fontWeight: "600",
    marginBottom: 4,
    marginTop: 3,
  },
  labelWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  input: {
    backgroundColor: "#171221",
    borderWidth: 1,
    borderColor: "#393047",
    borderRadius: 8,
    color: "#FFFFFF",
    fontSize: 11,
    paddingHorizontal: 10,
    paddingVertical: 7,
    marginBottom: 6,
    minHeight: 34,
  },
  descriptionInput: {
    height: 100,
    paddingTop: 8,
    marginBottom: 0,
  },
  timeRow: {
    flexDirection: "row",
    gap: 7,
  },
  dateField: {
    flex: 1.2,
  },
  timeField: {
    flex: 1,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 3,
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderWidth: 1,
    borderColor: "#393047",
    backgroundColor: "#171221",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },
  optionText: {
    color: "#C7C0D2",
    fontSize: 10,
    fontWeight: "600",
  },
  notificationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  dropdown: {
    backgroundColor: "#171221",
    borderWidth: 1,
    borderColor: "#393047",
    borderRadius: 9,
    padding: 9,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  dropdownText: {
    color: "#FFFFFF",
    fontSize: 10,
  },
  dropdownArrow: {
    color: "#A78BFA",
    fontSize: 10,
  },
  saveButton: {
    backgroundColor: "#7654D6",
    borderRadius: 11,
    paddingVertical: 11,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 2,
  },
  saveButtonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "700",
  },
  footerText: {
    color: "#827A90",
    fontSize: 9,
    textAlign: "center",
    marginTop: 5,
  },
});
