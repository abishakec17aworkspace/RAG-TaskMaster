
import React, { useMemo, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
  PanResponder,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Sparkles,
  X,
  ArrowUpRight,
  Clock3,
  Flag,
  CalendarCheck,
  CheckCircle2,
  MessageCircle,
} from "lucide-react-native";

// --------------------------------------------------
// TASK TYPE
// --------------------------------------------------

type Task = {
  id: string;
  title: string;
  description: string;
  date: string;
  startTime: string;
  endTime: string;
  priority: "Low" | "Medium" | "High" | "Urgent";
  completed: boolean;
};

// --------------------------------------------------
// DATE HELPER
// --------------------------------------------------

const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// --------------------------------------------------
// SAMPLE TASK DATA
// --------------------------------------------------

const demoTasks: Task[] = [
  {
    id: "1",
    title: "Complete API Integration",
    description: "Finish connecting the frontend with backend APIs.",
    date: getLocalDate(),
    startTime: "10:00",
    endTime: "12:00",
    priority: "Urgent",
    completed: false,
  },
  {
    id: "2",
    title: "Work on Dashboard UI",
    description: "Improve the dashboard layout and responsiveness.",
    date: getLocalDate(),
    startTime: "14:00",
    endTime: "15:30",
    priority: "High",
    completed: false,
  },
  {
    id: "3",
    title: "Review Project Progress",
    description: "Review completed work and plan the next steps.",
    date: getLocalDate(),
    startTime: "17:00",
    endTime: "18:00",
    priority: "Medium",
    completed: false,
  },
];

// --------------------------------------------------
// SUGGESTION TYPE
// --------------------------------------------------

type Suggestion = {
  id: string;
  title: string;
  message: string;
  category: string;
  time?: string;
  icon: "priority" | "time" | "calendar" | "completed";
  color: string;
};

// --------------------------------------------------
// TIME HELPERS
// --------------------------------------------------

const getTimeInMinutes = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
};

const getCurrentTimeInMinutes = () => {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
};

const formatTime = (time: string) => {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const formattedHours = hours % 12 || 12;

  return `${formattedHours}:${String(minutes).padStart(2, "0")} ${suffix}`;
};

// --------------------------------------------------
// GENERATE DAILY SUGGESTIONS
// --------------------------------------------------

const generateSuggestions = (allTasks: Task[]): Suggestion[] => {
  const today = getLocalDate();
  const currentTime = getCurrentTimeInMinutes();

  const todayTasks = allTasks.filter(
    (task) => task.date === today
  );

  const pendingTasks = todayTasks.filter(
    (task) => !task.completed
  );

  const completedTasks = todayTasks.filter(
    (task) => task.completed
  );

  const suggestions: Suggestion[] = [];

  const priorityOrder = {
    Urgent: 4,
    High: 3,
    Medium: 2,
    Low: 1,
  };

  // 1. PRIORITY SUGGESTION

  const priorityTask = [...pendingTasks].sort(
    (a, b) =>
      priorityOrder[b.priority] - priorityOrder[a.priority]
  )[0];

  if (priorityTask) {
    suggestions.push({
      id: "priority",
      title: "Focus on your top priority",
      message: `Your ${priorityTask.priority.toLowerCase()} priority task "${priorityTask.title}" should be your main focus today.`,
      category: "PRIORITY",
      time: formatTime(priorityTask.startTime),
      icon: "priority",
      color: "#FB7185",
    });
  } else {
    suggestions.push({
      id: "priority",
      title: "Your priorities are clear",
      message:
        "Review your upcoming tasks and decide what deserves your attention next.",
      category: "PRIORITY",
      icon: "priority",
      color: "#A78BFA",
    });
  }

  // 2. UPCOMING TASK SUGGESTION

  const upcomingTask = [...pendingTasks]
    .filter(
      (task) =>
        getTimeInMinutes(task.startTime) > currentTime
    )
    .sort(
      (a, b) =>
        getTimeInMinutes(a.startTime) -
        getTimeInMinutes(b.startTime)
    )[0];

  if (upcomingTask) {
    suggestions.push({
      id: "upcoming",
      title: "Prepare for your next task",
      message: `"${upcomingTask.title}" is scheduled for ${formatTime(upcomingTask.startTime)}. Try to finish your current work before then.`,
      category: "UPCOMING",
      time: formatTime(upcomingTask.startTime),
      icon: "time",
      color: "#38BDF8",
    });
  } else if (pendingTasks.length > 0) {
    suggestions.push({
      id: "upcoming",
      title: "Keep your momentum going",
      message:
        "Your scheduled task times have passed. Review your remaining tasks and adjust your plan.",
      category: "SCHEDULE",
      icon: "time",
      color: "#38BDF8",
    });
  } else {
    suggestions.push({
      id: "upcoming",
      title: "No upcoming tasks",
      message: "You have no pending scheduled tasks for today.",
      category: "SCHEDULE",
      icon: "time",
      color: "#38BDF8",
    });
  }

  // 3. DAILY PROGRESS SUGGESTION

  if (todayTasks.length === 0) {
    suggestions.push({
      id: "progress",
      title: "Plan your day",
      message:
        "You don't have any tasks scheduled for today. Consider planning your next priorities.",
      category: "DAILY PLAN",
      icon: "calendar",
      color: "#A78BFA",
    });
  } else if (pendingTasks.length === 0) {
    suggestions.push({
      id: "progress",
      title: "Amazing work today!",
      message:
        "You've completed all your tasks scheduled for today. Take a well-deserved break.",
      category: "COMPLETED",
      icon: "completed",
      color: "#4ADE80",
    });
  } else {
    suggestions.push({
      id: "progress",
      title: "Keep making progress",
      message: `You've completed ${completedTasks.length} of ${todayTasks.length} tasks today. Keep going and finish the remaining ${pendingTasks.length}.`,
      category: "PROGRESS",
      icon: "completed",
      color: "#4ADE80",
    });
  }

  return suggestions;
};

// --------------------------------------------------
// ICON HELPER
// --------------------------------------------------

const SuggestionIcon = ({
  type,
  color,
}: {
  type: Suggestion["icon"];
  color: string;
}) => {
  switch (type) {
    case "priority":
      return <Flag size={16} color={color} />;

    case "time":
      return <Clock3 size={16} color={color} />;

    case "calendar":
      return <CalendarCheck size={16} color={color} />;

    case "completed":
      return <CheckCircle2 size={16} color={color} />;
  }
};

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export default function FloatingAISuggestions() {
  const router = useRouter();

  const { width: screenWidth, height: screenHeight } =
    useWindowDimensions();

  const BUTTON_SIZE = 57;
  const BOX_WIDTH = Math.min(285, screenWidth - 20);
  const EDGE = 8;

  const [visible, setVisible] = useState(false);

  // Initial icon position

  const [position, setPosition] = useState({
    x: Math.max(EDGE, screenWidth - BUTTON_SIZE - 18),
    y: Math.max(EDGE, screenHeight - BUTTON_SIZE - 100),
  });

  const positionRef = useRef(position);

  positionRef.current = position;

  const dragStart = useRef({ x: 0, y: 0 });

  const suggestions = useMemo(
    () => generateSuggestions(demoTasks),
    []
  );

  // ------------------------------------------------
  // LIMIT ICON POSITION TO SCREEN
  // ------------------------------------------------

  const clampPosition = (x: number, y: number) => {
    const maxX = screenWidth - BUTTON_SIZE - EDGE;
    const maxY = screenHeight - BUTTON_SIZE - EDGE;

    return {
      x: Math.max(EDGE, Math.min(x, maxX)),
      y: Math.max(EDGE, Math.min(y, maxY)),
    };
  };

  // ------------------------------------------------
  // PAN RESPONDER
  // Parent detects dragging.
  // Child Pressable handles taps.
  // ------------------------------------------------

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        // Do not capture ordinary taps.
        onStartShouldSetPanResponder: () => false,

        onStartShouldSetPanResponderCapture: () => false,

        // Activate only after the finger moves.
        onMoveShouldSetPanResponder: (_, gesture) =>
          Math.abs(gesture.dx) > 4 ||
          Math.abs(gesture.dy) > 4,

        onMoveShouldSetPanResponderCapture: (_, gesture) =>
          Math.abs(gesture.dx) > 4 ||
          Math.abs(gesture.dy) > 4,

        onPanResponderGrant: () => {
          dragStart.current = {
            x: positionRef.current.x,
            y: positionRef.current.y,
          };
        },

        onPanResponderMove: (_, gesture) => {
          const nextPosition = clampPosition(
            dragStart.current.x + gesture.dx,
            dragStart.current.y + gesture.dy
          );

          positionRef.current = nextPosition;
          setPosition(nextPosition);
        },

        onPanResponderRelease: () => {
          // No toggle here.
          // A normal tap is handled by Pressable.
        },

        onPanResponderTerminate: () => {},

        onPanResponderTerminationRequest: () => false,
      }),
    [screenWidth, screenHeight]
  );

  // ------------------------------------------------
  // SUGGESTION BOX POSITION
  // ------------------------------------------------

  const popupLeft = Math.max(
    EDGE,
    Math.min(
      position.x + BUTTON_SIZE - BOX_WIDTH,
      screenWidth - BOX_WIDTH - EDGE
    )
  );

  const popupHeight = 470;

  const showAbove =
    position.y > popupHeight + 30;

  const popupTop = showAbove
    ? Math.max(EDGE, position.y - popupHeight - 15)
    : Math.min(
        screenHeight - popupHeight - EDGE,
        position.y + BUTTON_SIZE + 15
      );

  // ------------------------------------------------
  // OPEN AI CHAT
  // ------------------------------------------------

  const openAIChat = () => {
    setVisible(false);
    router.push("/(tabs)/ai-generation");
  };

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <View
      style={styles.root}
      pointerEvents="box-none"
    >
      {/* FULL SCREEN DARK OVERLAY */}

      {visible && (
        <Pressable
          style={styles.backgroundOverlay}
          onPress={() => setVisible(false)}
        />
      )}

      {/* DAILY SUGGESTIONS BOX */}

      {visible && (
        <View
          style={[
            styles.suggestionBox,
            {
              width: BOX_WIDTH,
              left: popupLeft,
              top: popupTop,
            },
          ]}
        >
          {/* HEADER */}

          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <View style={styles.headerIcon}>
                <Sparkles size={17} color="#C4B5FD" />
              </View>

              <View>
                <Text style={styles.headerTitle}>
                  AI Suggestions
                </Text>

                <Text style={styles.headerSubtitle}>
                  Your daily productivity guide
                </Text>
              </View>
            </View>

            <Pressable
              onPress={() => setVisible(false)}
              style={styles.closeButton}
              hitSlop={10}
            >
              <X size={17} color="#A99DBA" />
            </Pressable>
          </View>

          {/* DATE */}

          <View style={styles.dateRow}>
            <CalendarCheck size={12} color="#A78BFA" />

            <Text style={styles.dateText}>
              {new Date().toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "short",
              })}
            </Text>

            <View style={styles.todayBadge}>
              <Text style={styles.todayBadgeText}>
                TODAY
              </Text>
            </View>
          </View>

          {/* SUGGESTIONS */}

          <ScrollView
            style={styles.suggestionScroll}
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled
          >
            {suggestions.map((item, index) => (
              <View
                key={item.id}
                style={styles.suggestionCard}
              >
                <View style={styles.cardTop}>
                  <View
                    style={[
                      styles.cardIcon,
                      {
                        backgroundColor: `${item.color}20`,
                      },
                    ]}
                  >
                    <SuggestionIcon
                      type={item.icon}
                      color={item.color}
                    />
                  </View>

                  <View style={styles.cardHeading}>
                    <Text style={styles.category}>
                      {item.category}
                    </Text>

                    <Text style={styles.cardTitle}>
                      {item.title}
                    </Text>
                  </View>

                  <Text style={styles.number}>
                    0{index + 1}
                  </Text>
                </View>

                <Text style={styles.cardMessage}>
                  {item.message}
                </Text>

                {item.time && (
                  <View style={styles.timeTag}>
                    <Clock3 size={11} color="#A78BFA" />

                    <Text style={styles.timeText}>
                      {item.time}
                    </Text>
                  </View>
                )}
              </View>
            ))}
          </ScrollView>

          {/* CHAT BUTTON */}

          <Pressable
            onPress={openAIChat}
            style={styles.chatButton}
          >
            <MessageCircle size={16} color="#FFFFFF" />

            <Text style={styles.chatButtonText}>
              Ask Kry AI
            </Text>

            <ArrowUpRight size={15} color="#FFFFFF" />
          </Pressable>

          <Text style={styles.footerText}>
            <Sparkles size={10} color="#A78BFA" />{" "}
            Powered by Kry AI
          </Text>

          {/* SPEECH POINTER */}

          <View
            style={[
              styles.pointer,
              showAbove
                ? styles.pointerBelow
                : styles.pointerAbove,
              {
                left: Math.max(
                  18,
                  Math.min(
                    position.x +
                      BUTTON_SIZE / 2 -
                      popupLeft -
                      7,
                    BOX_WIDTH - 31
                  )
                ),
              },
            ]}
          />
        </View>
      )}

      {/* DRAGGABLE ICON WRAPPER */}

      <View
        {...panResponder.panHandlers}
        style={[
          styles.dragWrapper,
          {
            left: position.x,
            top: position.y,
          },
        ]}
      >
        {/* ACTUAL ICON BUTTON */}

        <Pressable
          onPress={() => setVisible((previous) => !previous)}
          style={styles.floatingButton}
        >
          {visible ? (
            <X size={23} color="#FFFFFF" />
          ) : (
            <Sparkles size={23} color="#FFFFFF" />
          )}

          <View style={styles.floatingBadge}>
            <Text style={styles.floatingBadgeText}>
              AI
            </Text>
          </View>
        </Pressable>
      </View>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  root: {
    ...StyleSheet.absoluteFill,
    zIndex: 1000,
    elevation: 20,
  },

  // FULL SCREEN OVERLAY

  backgroundOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(0, 0, 0, 0.42)",
    zIndex: 1,
  },

  // DRAG WRAPPER

  dragWrapper: {
    position: "absolute",
    width: 57,
    height: 57,
    zIndex: 1002,
    elevation: 20,
  },

  // FLOATING BUTTON

  floatingButton: {
    width: 57,
    height: 57,
    borderRadius: 19,
    backgroundColor: "#7654D6",
    justifyContent: "center",
    alignItems: "center",
    elevation: 10,
    shadowColor: "#7654D6",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.4,
    shadowRadius: 9,
  },

  floatingBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    width: 21,
    height: 21,
    borderRadius: 11,
    backgroundColor: "#FB7185",
    borderWidth: 2,
    borderColor: "#100D18",
    alignItems: "center",
    justifyContent: "center",
  },

  floatingBadgeText: {
    color: "#FFFFFF",
    fontSize: 8,
    fontWeight: "900",
  },

  // SUGGESTION BOX

  suggestionBox: {
    position: "absolute",
    maxHeight: 470,
    backgroundColor: "#181321",
    borderWidth: 1,
    borderColor: "#49375F",
    borderRadius: 18,
    padding: 13,
    marginBottom: 15,
    shadowColor: "#7654D6",
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 15,
    zIndex: 1001,
  },

  // HEADER

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },

  headerIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#7654D630",
    alignItems: "center",
    justifyContent: "center",
  },

  headerTitle: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "800",
  },

  headerSubtitle: {
    color: "#958BA4",
    fontSize: 9,
    marginTop: 3,
  },

  closeButton: {
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: "#30263D",
    alignItems: "center",
    justifyContent: "center",
  },

  // DATE

  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingBottom: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#382C4C",
    marginBottom: 10,
  },

  dateText: {
    color: "#C4B5FD",
    fontSize: 10,
    fontWeight: "600",
  },

  todayBadge: {
    backgroundColor: "#7654D630",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 5,
    marginLeft: "auto",
  },

  todayBadgeText: {
    color: "#C4B5FD",
    fontSize: 8,
    fontWeight: "800",
  },

  // SUGGESTION SCROLL

  suggestionScroll: {
    maxHeight: 295,
  },

  // SUGGESTION CARDS

  suggestionCard: {
    backgroundColor: "#211A30",
    borderWidth: 1,
    borderColor: "#382C4C",
    borderRadius: 12,
    padding: 11,
    marginBottom: 9,
  },

  cardTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  cardIcon: {
    width: 31,
    height: 31,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  cardHeading: {
    flex: 1,
  },

  category: {
    color: "#A78BFA",
    fontSize: 7,
    fontWeight: "900",
    letterSpacing: 0.8,
    marginBottom: 3,
  },

  cardTitle: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },

  number: {
    color: "#59496F",
    fontSize: 11,
    fontWeight: "800",
  },

  cardMessage: {
    color: "#AFA5BE",
    fontSize: 10,
    lineHeight: 16,
    marginTop: 9,
  },

  timeTag: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 5,
    backgroundColor: "#7654D620",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 6,
    marginTop: 9,
  },

  timeText: {
    color: "#C4B5FD",
    fontSize: 9,
    fontWeight: "700",
  },

  // CHAT BUTTON

  chatButton: {
    height: 39,
    backgroundColor: "#7654D6",
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    marginTop: 3,
  },

  chatButtonText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "800",
  },

  // FOOTER

  footerText: {
    color: "#81758F",
    fontSize: 8,
    textAlign: "center",
    marginTop: 10,
  },

  // SPEECH POINTER

  pointer: {
    position: "absolute",
    width: 13,
    height: 13,
    backgroundColor: "#181321",
    borderColor: "#49375F",
    transform: [{ rotate: "45deg" }],
  },

  pointerBelow: {
    bottom: -7,
    borderRightWidth: 1,
    borderBottomWidth: 1,
  },

  pointerAbove: {
    top: -7,
    borderLeftWidth: 1,
    borderTopWidth: 1,
  },
});
