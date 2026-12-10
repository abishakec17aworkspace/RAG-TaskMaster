
import React, { useState, useEffect } from "react";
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
  ScrollView,
  ImageBackground,
  StatusBar,
  LayoutAnimation,
  UIManager,
} from "react-native";

import { useRouter, useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import {
  ArrowLeft,
  ChevronDown,
  Check,
  Calendar,
  Clock,
  Bell,
  Repeat,
  FileText,
  Layers,
  CircleCheck,
  Plus,
} from "lucide-react-native";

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
  redDark: "#361619",
};

const PRIORITIES = ["Low", "Medium", "High", "Urgent"];
const CATEGORIES = ["Work", "Personal", "Study", "Meeting", "Other"];

const REMINDERS = [
  "At time of task",
  "5 minutes before",
  "15 minutes before",
  "30 minutes before",
  "1 hour before",
];

const REPEATS = ["Never", "Daily", "Weekly", "Monthly"];

const getLocalDate = () => {
  const d = new Date();

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const isValidDateFormat = (value: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;

  const d = new Date(`${value}T00:00:00`);

  return (
    !Number.isNaN(d.getTime()) &&
    d.toISOString().slice(0, 10) === value
  );
};

const STEPS = [
  {
    title: "Task Details",
    subtitle: "What do you need to do?",
    icon: FileText,
  },
  {
    title: "Schedule",
    subtitle: "Choose date and time",
    icon: Calendar,
  },
  {
    title: "Priority & Category",
    subtitle: "Organize your task",
    icon: Layers,
  },
  {
    title: "Reminders",
    subtitle: "Never miss your task",
    icon: Bell,
  },
  {
    title: "Review & Create",
    subtitle: "Confirm your details",
    icon: CircleCheck,
  },
];

export default function AddTaskScreen() {
  const router = useRouter();

  const params = useLocalSearchParams<{ date?: string }>();

  const [activeStep, setActiveStep] = useState(0);
  const [expandedStep, setExpandedStep] = useState<number | null>(0);

  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [date, setDate] = useState(
    params.date && isValidDateFormat(params.date)
      ? params.date
      : getLocalDate()
  );

  const [startTime, setStartTime] = useState("10:00");
  const [endTime, setEndTime] = useState("11:00");

  const [priority, setPriority] = useState("Medium");
  const [category, setCategory] = useState("Work");

  const [notificationEnabled, setNotificationEnabled] = useState(true);
  const [reminder, setReminder] = useState("15 minutes before");
  const [repeat, setRepeat] = useState("Never");

  const [openDropdown, setOpenDropdown] = useState<
    "reminder" | "repeat" | null
  >(null);

  useEffect(() => {
    if (Platform.OS === "android") {
      UIManager.setLayoutAnimationEnabledExperimental?.(true);
    }
  }, []);

  const animateLayout = () => {
    LayoutAnimation.configureNext({
      duration: 260,
      update: {
        type: LayoutAnimation.Types.easeInEaseOut,
      },
      create: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
      delete: {
        type: LayoutAnimation.Types.easeInEaseOut,
        property: LayoutAnimation.Properties.opacity,
      },
    });
  };

  const validateStep = (step: number) => {
    if (step === 0 && !title.trim()) {
      Alert.alert(
        "Task title required",
        "Please enter a task title."
      );
      return false;
    }

    if (step === 1) {
      if (!isValidDateFormat(date)) {
        Alert.alert(
          "Invalid date",
          "Please use YYYY-MM-DD format."
        );
        return false;
      }

      const pattern = /^([01]\d|2[0-3]):[0-5]\d$/;

      if (!pattern.test(startTime) || !pattern.test(endTime)) {
        Alert.alert(
          "Invalid time",
          "Please use 24-hour HH:mm format."
        );
        return false;
      }

      if (endTime <= startTime) {
        Alert.alert(
          "Invalid time",
          "End time must be later than start time."
        );
        return false;
      }
    }

    return true;
  };

  // Open or close a timeline step.
  const toggleStep = (index: number) => {
    animateLayout();

    setOpenDropdown(null);

    if (expandedStep === index) {
      setExpandedStep(null);
    } else {
      setActiveStep(index);
      setExpandedStep(index);
    }
  };

  // Continue to the next step.
  const goNext = () => {
    if (!validateStep(activeStep)) return;

    const nextStep = Math.min(activeStep + 1, 4);

    animateLayout();

    setCompletedSteps((previous) =>
      previous.includes(activeStep)
        ? previous
        : [...previous, activeStep]
    );

    setActiveStep(nextStep);
    setExpandedStep(nextStep);
    setOpenDropdown(null);
  };

  // Return to the previous step.
  const goBackStep = () => {
    const previousStep = Math.max(activeStep - 1, 0);

    animateLayout();

    setActiveStep(previousStep);
    setExpandedStep(previousStep);
    setOpenDropdown(null);
  };

  // Create task.
  const handleCreateTask = () => {
    if (!title.trim()) {
      setActiveStep(0);
      setExpandedStep(0);
      Alert.alert("Missing title", "Please enter your task title.");
      return;
    }

    if (!validateStep(1)) {
      setActiveStep(1);
      setExpandedStep(1);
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
      reminder,
      repeat,
      completed: false,
    };

    console.log("New Task:", newTask);

    Alert.alert(
      "Task Details Ready",
      "Your task details have been prepared successfully.",
      [
        {
          text: "Done",
          onPress: () => router.back(),
        },
      ]
    );
  };

  // Dropdown component.
  const renderDropdown = (
    type: "reminder" | "repeat",
    value: string,
    options: string[],
    onSelect: (value: string) => void
  ) => (
    <View>
      <Pressable
        style={styles.dropdown}
        onPress={() =>
          setOpenDropdown(openDropdown === type ? null : type)
        }
      >
        <Text style={styles.dropdownText}>{value}</Text>

        <ChevronDown
          size={17}
          color={C.gray}
          style={{
            transform: [
              {
                rotate:
                  openDropdown === type ? "180deg" : "0deg",
              },
            ],
          }}
        />
      </Pressable>

      {openDropdown === type && (
        <View style={styles.dropdownList}>
          {options.map((option) => (
            <Pressable
              key={option}
              style={styles.dropdownOption}
              onPress={() => {
                onSelect(option);
                setOpenDropdown(null);
              }}
            >
              <Text style={styles.dropdownOptionText}>
                {option}
              </Text>

              {value === option && (
                <Check size={16} color={C.redLight} />
              )}
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );

  // Individual step content.
  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <>
            <Text style={styles.fieldLabel}>TASK TITLE</Text>

            <TextInput
              style={styles.input}
              placeholder="Enter your task title"
              placeholderTextColor={C.muted}
              value={title}
              onChangeText={setTitle}
              maxLength={100}
            />

            <Text style={styles.fieldLabel}>DESCRIPTION</Text>

            <TextInput
              style={[styles.input, styles.descriptionInput]}
              placeholder="Add a short description..."
              placeholderTextColor={C.muted}
              value={description}
              onChangeText={setDescription}
              multiline
              textAlignVertical="top"
            />

            <Text style={styles.helperText}>
              Give your task a clear and meaningful name.
            </Text>
          </>
        );

      case 1:
        return (
          <>
            <Text style={styles.fieldLabel}>TASK DATE</Text>

            <View style={styles.iconInput}>
              <Calendar size={17} color={C.gray} />

              <TextInput
                style={styles.iconTextInput}
                value={date}
                onChangeText={setDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={C.muted}
              />
            </View>

            <View style={styles.timeRow}>
              <View style={styles.timeColumn}>
                <Text style={styles.fieldLabel}>START TIME</Text>

                <View style={styles.iconInput}>
                  <Clock size={16} color={C.gray} />

                  <TextInput
                    style={styles.iconTextInput}
                    value={startTime}
                    onChangeText={setStartTime}
                    placeholder="10:00"
                    placeholderTextColor={C.muted}
                  />
                </View>
              </View>

              <View style={styles.timeColumn}>
                <Text style={styles.fieldLabel}>END TIME</Text>

                <View style={styles.iconInput}>
                  <Clock size={16} color={C.gray} />

                  <TextInput
                    style={styles.iconTextInput}
                    value={endTime}
                    onChangeText={setEndTime}
                    placeholder="11:00"
                    placeholderTextColor={C.muted}
                  />
                </View>
              </View>
            </View>

            <Text style={styles.helperText}>
              Use 24-hour time, for example 14:30.
            </Text>
          </>
        );

      case 2:
        return (
          <>
            <Text style={styles.fieldLabel}>TASK PRIORITY</Text>

            <View style={styles.chipRow}>
              {PRIORITIES.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setPriority(item)}
                  style={[
                    styles.chip,
                    priority === item && styles.activeChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      priority === item && styles.activeChipText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>

            <Text style={[styles.fieldLabel, { marginTop: 17 }]}>
              CATEGORY
            </Text>

            <View style={styles.chipRow}>
              {CATEGORIES.map((item) => (
                <Pressable
                  key={item}
                  onPress={() => setCategory(item)}
                  style={[
                    styles.chip,
                    category === item && styles.activeChip,
                  ]}
                >
                  <Text
                    style={[
                      styles.chipText,
                      category === item && styles.activeChipText,
                    ]}
                  >
                    {item}
                  </Text>
                </Pressable>
              ))}
            </View>
          </>
        );

      case 3:
        return (
          <>
            <View style={styles.settingRow}>
              <View style={styles.settingIcon}>
                <Bell size={18} color={C.redLight} />
              </View>

              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>
                  Notifications
                </Text>

                <Text style={styles.settingSubtitle}>
                  Get notified about your task
                </Text>
              </View>

              <Switch
                value={notificationEnabled}
                onValueChange={setNotificationEnabled}
                trackColor={{
                  false: "#444444",
                  true: C.red,
                }}
                thumbColor={C.white}
              />
            </View>

            {notificationEnabled && (
              <>
                <Text
                  style={[
                    styles.fieldLabel,
                    { marginTop: 18 },
                  ]}
                >
                  REMINDER TIME
                </Text>

                {renderDropdown(
                  "reminder",
                  reminder,
                  REMINDERS,
                  setReminder
                )}
              </>
            )}

            <View style={styles.divider} />

            <View style={styles.settingRow}>
              <View style={styles.settingIcon}>
                <Repeat size={18} color={C.redLight} />
              </View>

              <View style={styles.settingInfo}>
                <Text style={styles.settingTitle}>
                  Repeat task
                </Text>

                <Text style={styles.settingSubtitle}>
                  Set a repeating schedule
                </Text>
              </View>
            </View>

            {renderDropdown(
              "repeat",
              repeat,
              REPEATS,
              setRepeat
            )}
          </>
        );

      case 4:
        return (
          <>
            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Task</Text>
              <Text style={styles.reviewValue}>{title}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Date</Text>
              <Text style={styles.reviewValue}>{date}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Time</Text>
              <Text style={styles.reviewValue}>
                {startTime} – {endTime}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Priority</Text>
              <Text style={styles.reviewValue}>{priority}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Category</Text>
              <Text style={styles.reviewValue}>{category}</Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Reminder</Text>
              <Text style={styles.reviewValue}>
                {notificationEnabled ? reminder : "Off"}
              </Text>
            </View>

            <View style={styles.divider} />

            <View style={styles.reviewRow}>
              <Text style={styles.reviewLabel}>Repeat</Text>
              <Text style={styles.reviewValue}>{repeat}</Text>
            </View>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/Kry-Task.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar barStyle="light-content" />

      <View style={styles.backgroundOverlay} />

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboard}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <Pressable
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={19} color={C.white} />
            </Pressable>

            <View style={styles.headerInfo}>
              <Text style={styles.headerTitle}>
                Create Task
              </Text>

              <Text style={styles.headerSubtitle}>
                YOUR PERSONAL TASK PLANNER
              </Text>
            </View>

            <Text style={styles.stepCounter}>
              {String(activeStep + 1).padStart(2, "0")}/05
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.scrollContent}
          >
            {/* INTRO */}
            <View style={styles.intro}>
              <Text style={styles.introHeading}>
                Let's get it done.
              </Text>

              <Text style={styles.introSubtitle}>
                Follow the steps below to create your task.
              </Text>
            </View>

            {/* PROGRESS */}
            <View style={styles.progressContainer}>
              {STEPS.map((step, index) => (
                <View
                  key={step.title}
                  style={[
                    styles.progressSegment,
                    completedSteps.includes(index) ||
                    activeStep === index
                      ? styles.activeProgressSegment
                      : null,
                  ]}
                />
              ))}
            </View>

            {/* TIMELINE */}
            <View style={styles.timeline}>
              {STEPS.map((step, index) => {
                const Icon = step.icon;

                const isActive = expandedStep === index;
                const isCompleted = completedSteps.includes(index);

                return (
                  <View key={step.title} style={styles.timelineItem}>
                    <View style={styles.timelineLeft}>
                      <View
                        style={[
                          styles.timelineCircle,
                          isActive && styles.activeTimelineCircle,
                          isCompleted && styles.completedTimelineCircle,
                        ]}
                      >
                        {isCompleted ? (
                          <Check size={17} color={C.white} />
                        ) : (
                          <Icon
                            size={16}
                            color={isActive ? C.white : C.gray}
                          />
                        )}
                      </View>

                      {index !== STEPS.length - 1 && (
                        <View
                          style={[
                            styles.timelineLine,
                            isCompleted &&
                              styles.completedTimelineLine,
                          ]}
                        />
                      )}
                    </View>

                    <View style={styles.timelineContent}>
                      <Pressable
                        style={styles.stepHeader}
                        onPress={() => toggleStep(index)}
                      >
                        <View style={styles.stepHeadingText}>
                          <Text
                            style={[
                              styles.stepTitle,
                              isActive && styles.activeStepTitle,
                            ]}
                          >
                            {step.title}
                          </Text>

                          <Text style={styles.stepSubtitle}>
                            {isCompleted
                              ? "Completed"
                              : step.subtitle}
                          </Text>
                        </View>

                        {isCompleted && !isActive ? (
                          <View style={styles.completedBadge}>
                            <Check size={13} color={C.white} />
                          </View>
                        ) : (
                          <ChevronDown
                            size={19}
                            color={isActive ? C.redLight : C.gray}
                            style={{
                              transform: [
                                {
                                  rotate: isActive
                                    ? "180deg"
                                    : "0deg",
                                },
                              ],
                            }}
                          />
                        )}
                      </Pressable>

                      {isActive && (
                        <View style={styles.glowWrapper}>
                          <View style={styles.glowLayer} />

                          <View style={styles.stepCard}>
                            {renderStepContent()}

                            <View style={styles.actionRow}>
                              {activeStep > 0 && (
                                <Pressable
                                  style={styles.previousButton}
                                  onPress={goBackStep}
                                >
                                  <Text style={styles.previousButtonText}>
                                    Back
                                  </Text>
                                </Pressable>
                              )}

                              {activeStep < 4 ? (
                                <Pressable
                                  style={styles.nextButton}
                                  onPress={goNext}
                                >
                                  <Text style={styles.nextButtonText}>
                                    Continue
                                  </Text>

                                  <ArrowLeft
                                    size={16}
                                    color={C.white}
                                    style={{
                                      transform: [{ rotate: "180deg" }],
                                    }}
                                  />
                                </Pressable>
                              ) : (
                                <Pressable
                                  style={styles.nextButton}
                                  onPress={handleCreateTask}
                                >
                                  <Text style={styles.nextButtonText}>
                                    Create Task
                                  </Text>

                                  <Plus size={17} color={C.white} />
                                </Pressable>
                              )}
                            </View>
                          </View>
                        </View>
                      )}
                    </View>
                  </View>
                );
              })}
            </View>

            <Text style={styles.footer}>
              BUILT FOR BETTER PRODUCTIVITY
            </Text>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: C.black,
  },

  backgroundOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.78)",
  },

  safeArea: {
    flex: 1,
  },

  keyboard: {
    flex: 1,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 12,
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
    fontWeight: "800",
  },

  headerSubtitle: {
    color: C.gray,
    fontSize: 8,
    letterSpacing: 1.1,
    marginTop: 3,
  },

  stepCounter: {
    color: C.redLight,
    fontSize: 12,
    fontWeight: "900",
  },

  scrollContent: {
    paddingHorizontal: 19,
    paddingBottom: 35,
  },

  intro: {
    marginTop: 9,
    marginBottom: 17,
  },

  introHeading: {
    color: C.white,
    fontSize: 25,
    fontWeight: "900",
  },

  introSubtitle: {
    color: C.gray,
    fontSize: 11,
    marginTop: 6,
  },

  progressContainer: {
    flexDirection: "row",
    gap: 5,
    marginBottom: 25,
  },

  progressSegment: {
    flex: 1,
    height: 4,
    borderRadius: 5,
    backgroundColor: "#363638",
  },

  activeProgressSegment: {
    backgroundColor: C.red,
  },

  timeline: {
    paddingTop: 2,
  },

  timelineItem: {
    flexDirection: "row",
  },

  timelineLeft: {
    width: 39,
    alignItems: "center",
  },

  timelineCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#202023",
    borderWidth: 1,
    borderColor: "#414145",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },

  activeTimelineCircle: {
    backgroundColor: C.red,
    borderColor: C.redLight,

    shadowColor: C.redLight,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.85,
    shadowRadius: 12,

    elevation: 12,
  },

  completedTimelineCircle: {
    backgroundColor: "#A9252D",
    borderColor: "#FF424F",

    shadowColor: C.red,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.4,
    shadowRadius: 7,

    elevation: 6,
  },

  timelineLine: {
    width: 2,
    flex: 1,
    minHeight: 20,
    backgroundColor: "#37373A",
  },

  completedTimelineLine: {
    backgroundColor: "#A9252D",
  },

  timelineContent: {
    flex: 1,
    paddingBottom: 19,
    marginLeft: 9,
  },

  stepHeader: {
    minHeight: 42,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  stepHeadingText: {
    flex: 1,
  },

  stepTitle: {
    color: "#D0D0D0",
    fontSize: 13,
    fontWeight: "800",
  },

  activeStepTitle: {
    color: C.white,
    fontWeight: "900",
  },

  stepSubtitle: {
    color: C.gray,
    fontSize: 10,
    marginTop: 3,
  },

  completedBadge: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: "#A9252D",
    alignItems: "center",
    justifyContent: "center",
  },

  // Glow behind the active form.
  glowWrapper: {
    position: "relative",
    marginTop: 10,
    marginBottom: 5,

    shadowColor: "#FF1F35",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.35,
    shadowRadius: 17,

    elevation: 12,
  },

  glowLayer: {
    position: "absolute",
    top: 9,
    left: 8,
    right: 8,
    bottom: 0,
    borderRadius: 20,
    backgroundColor: "#A71927",
    opacity: 0.18,

    shadowColor: "#FF1F35",
    shadowOpacity: 0.9,
    shadowRadius: 22,
    elevation: 8,
  },

  stepCard: {
    backgroundColor: "rgba(23,23,25,0.98)",
    borderWidth: 1,
    borderColor: "#77252D",
    borderRadius: 14,
    padding: 14,

    shadowColor: "#FF293B",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 10,

    elevation: 7,
  },

  fieldLabel: {
    color: C.gray,
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 8,
  },

  input: {
    minHeight: 43,
    borderRadius: 9,
    backgroundColor: C.input,
    paddingHorizontal: 11,
    color: C.white,
    fontSize: 12,
    marginBottom: 15,
  },

  descriptionInput: {
    minHeight: 65,
    paddingTop: 11,
  },

  helperText: {
    color: C.muted,
    fontSize: 10,
    marginTop: 1,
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
    color: C.white,
    fontSize: 12,
    paddingVertical: 9,
    minWidth: 0,
  },

  timeRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },

  timeColumn: {
    flex: 1,
  },

  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 7,
  },

  chip: {
    paddingHorizontal: 12,
    minHeight: 34,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 8,
    backgroundColor: C.input,
    borderWidth: 1,
    borderColor: C.border,
  },

  activeChip: {
    backgroundColor: C.red,
    borderColor: C.red,

    shadowColor: C.redLight,
    shadowOpacity: 0.35,
    shadowRadius: 7,
    elevation: 4,
  },

  chipText: {
    color: "#CCCCCC",
    fontSize: 10,
    fontWeight: "700",
  },

  activeChipText: {
    color: C.white,
  },

  settingRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  settingIcon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: C.redDark,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  settingInfo: {
    flex: 1,
  },

  settingTitle: {
    color: C.white,
    fontSize: 12,
    fontWeight: "800",
  },

  settingSubtitle: {
    color: C.gray,
    fontSize: 10,
    marginTop: 3,
  },

  divider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 13,
  },

  dropdown: {
    minHeight: 42,
    borderRadius: 9,
    backgroundColor: C.input,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 11,
  },

  dropdownText: {
    color: C.white,
    fontSize: 11,
  },

  dropdownList: {
    backgroundColor: "#29292C",
    borderRadius: 9,
    marginTop: 6,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: C.border,
  },

  dropdownOption: {
    minHeight: 38,
    paddingHorizontal: 11,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },

  dropdownOptionText: {
    color: C.white,
    fontSize: 11,
  },

  actionRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 9,
    marginTop: 17,
  },

  previousButton: {
    minWidth: 66,
    height: 39,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 12,
  },

  previousButtonText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "700",
  },

  nextButton: {
    flex: 1,
    height: 39,
    backgroundColor: C.red,
    borderRadius: 9,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,

    shadowColor: C.redLight,
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowOpacity: 0.45,
    shadowRadius: 9,

    elevation: 7,
  },

  nextButtonText: {
    color: C.white,
    fontSize: 11,
    fontWeight: "800",
  },

  reviewRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },

  reviewLabel: {
    color: C.gray,
    fontSize: 11,
  },

  reviewValue: {
    flex: 1,
    color: C.white,
    fontSize: 11,
    fontWeight: "700",
    textAlign: "right",
  },

  footer: {
    textAlign: "center",
    color: "#666666",
    fontSize: 8,
    letterSpacing: 1.7,
    fontWeight: "700",
    marginTop: 12,
  },
});
