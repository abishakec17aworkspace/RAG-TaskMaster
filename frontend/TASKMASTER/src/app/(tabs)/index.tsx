
import React from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from "react-native";

import {
  ListTodo,
  Clock3,
  Sparkles,
} from "lucide-react-native";

import Landing from "../../../assets/images/Viol.jpg";

// Dashboard Components
import WeeklyActivityChart from "../../components/Dashboard/WeeklyActivityChart";
import TodayTasksTimeline from "../../components/Dashboard/TodayTasksTimeline";
import AddTaskButton from "../../components/Dashboard/AddTaskButton";
import TaskStatsBar from "@/components/Dashboard/TaskStatsBar";
import CalendarSection from "@/components/Dashboard/CalendarSection";

export default function HomeScreen() {
  return (
    <ImageBackground
      source={Landing}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <ScrollView
          style={styles.container}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          {/* WELCOME HEADER */}

          {/* <View style={styles.headingContainer}>
            <View>
              <Text style={styles.welcomeText}>
                Welcome Back 👋
              </Text>

              <Text style={styles.heading}>
                Here's your productivity overview.
              </Text>
            </View>
          </View> */}

          {/* TASK STATISTICS */}

          <TaskStatsBar
            total={24}
            priority={6}
            finished={12}
            pending={8}
            failed={2}
          />

          {/* CALENDAR COMPONENT */}

          <CalendarSection />

          {/* TODAY'S TASKS */}

          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <ListTodo size={19} color="#B99AFF" />

              <Text style={styles.sectionTitle}>
                Today's Tasks
              </Text>
            </View>

            <Text style={styles.sectionSubtitle}>
              Your daily activities
            </Text>
          </View>

          <View style={styles.timelineContainer}>
            <TodayTasksTimeline />
          </View>

          {/* WEEKLY ACTIVITY */}

          <View style={styles.sectionHeader}>
            <View style={styles.sectionTitleContainer}>
              <Clock3 size={19} color="#B99AFF" />

              <Text style={styles.sectionTitle}>
                Weekly Activity
              </Text>
            </View>

            <Text style={styles.sectionSubtitle}>
              This week
            </Text>
          </View>

          <View style={styles.weeklyChartContainer}>
            <WeeklyActivityChart />
          </View>

          {/* AI PRODUCTIVITY INSIGHT */}

          <View style={styles.aiInsightCard}>
            <View style={styles.aiInsightHeader}>
              <View style={styles.aiIconContainer}>
                <Sparkles size={19} color="#D5B8FF" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.aiTitle}>
                  AI Productivity Insight
                </Text>

                <Text style={styles.aiSubtitle}>
                  Your personal productivity assistant
                </Text>
              </View>
            </View>

            <Text style={styles.aiDescription}>
              You have 8 pending tasks. Try completing your
              high-priority tasks first to stay on schedule
              and improve your productivity.
            </Text>

            <Text style={styles.aiNote}>
              Sample insight · AI integration coming soon
            </Text>
          </View>

          <View style={styles.bottomSpace} />

        </ScrollView>

        {/* ADD TASK BUTTON */}

        <AddTaskButton />

      </View>
    </ImageBackground>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  background: {
    flex: 1,
    marginTop: -15,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(19, 3, 39, 0.45)",
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 15,
    paddingTop: 20,
    paddingBottom: 100,
  },

  // WELCOME HEADER

  headingContainer: {
    marginBottom: 20,
    paddingHorizontal: 3,
  },

  welcomeText: {
    fontSize: 23,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 5,
  },

  heading: {
    fontSize: 12,
    color: "#D0C5E0",
    fontWeight: "500",
  },

  // SECTION HEADERS

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 12,
    paddingHorizontal: 3,
  },

  sectionTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  sectionSubtitle: {
    fontSize: 10,
    color: "#C0B5D0",
  },

  // TODAY'S TASKS

  timelineContainer: {
    marginBottom: 15,
  },

  // WEEKLY CHART

  weeklyChartContainer: {
    width: "100%",
    marginBottom: 20,
  },

  // AI INSIGHT

  aiInsightCard: {
    backgroundColor: "rgba(74, 42, 112, 0.55)",
    borderRadius: 17,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(185, 154, 255, 0.35)",
    marginTop: 5,
  },

  aiInsightHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    marginBottom: 13,
  },

  aiIconContainer: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "rgba(185,154,255,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  aiTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  aiSubtitle: {
    fontSize: 10,
    color: "#C4B3DF",
    marginTop: 3,
  },

  aiDescription: {
    fontSize: 12,
    color: "#E4D9F2",
    lineHeight: 20,
  },

  aiNote: {
    fontSize: 9,
    color: "#B99AFF",
    marginTop: 12,
  },

  bottomSpace: {
    height: 35,
  },
});
