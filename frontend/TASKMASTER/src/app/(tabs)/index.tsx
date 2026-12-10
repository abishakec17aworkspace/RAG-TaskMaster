
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Pressable,
  StatusBar,
} from "react-native";

import { useRouter } from "expo-router";

import {
  ChevronDown,
  ChevronUp,
  ListTodo,
  ChartNoAxesCombined,
  CalendarDays,
  Clock3,
  Sparkles,
  Plus,
  Target,
  TrendingUp,
} from "lucide-react-native";

// Dashboard Components
import TodayTasksTimeline from "../../components/Dashboard/TodayTasksTimeline";
import TaskStatsBar from "../../components/Dashboard/TaskStatsBar";
import CalendarSection from "../../components/Dashboard/CalendarSection";
import WeeklyActivityChart from "../../components/Dashboard/WeeklyActivityChart";

const COLORS = {
  white: "#FFFFFF",
  background: "#101012",
  card: "rgba(25, 25, 28, 0.94)",
  cardBorder: "rgba(255,255,255,0.09)",
  red: "#F04452",
  muted: "#A1A1AA",
  darkMuted: "#686870",
};

type SectionId =
  | "today"
  | "statistics"
  | "calendar"
  | "activity"
  | "insights";

export default function Dashboard() {
  const router = useRouter();

  const [expandedSection, setExpandedSection] =
    useState<SectionId | null>(null);

  const toggleSection = (section: SectionId) => {
    setExpandedSection((previous) =>
      previous === section ? null : section
    );
  };

  const sections = [
    {
      id: "today" as SectionId,
      title: "Today's Tasks",
      subtitle: "Your daily task timeline",
      icon: ListTodo,
      number: "01",
    },
    {
      id: "statistics" as SectionId,
      title: "Task Statistics",
      subtitle: "Track your productivity",
      icon: ChartNoAxesCombined,
      number: "02",
    },
    {
      id: "calendar" as SectionId,
      title: "Calendar Overview",
      subtitle: "Your schedule and deadlines",
      icon: CalendarDays,
      number: "03",
    },
    {
      id: "activity" as SectionId,
      title: "Weekly Activity",
      subtitle: "Your weekly performance",
      icon: Clock3,
      number: "04",
    },
    {
      id: "insights" as SectionId,
      title: "AI Productivity Insights",
      subtitle: "Suggestions to work smarter",
      icon: Sparkles,
      number: "05",
    },
  ];

  const renderSectionContent = (section: SectionId) => {
    switch (section) {
      case "today":
        return <TodayTasksTimeline />;

      case "statistics":
        return (
          <View style={styles.componentContainer}>
            <TaskStatsBar
              total={24}
              priority={6}
              finished={12}
              pending={8}
              failed={2}
            />
          </View>
        );

      case "calendar":
        return (
          <View style={styles.componentContainer}>
            <CalendarSection />
          </View>
        );

      case "activity":
        return (
          <View style={styles.componentContainer}>
            <WeeklyActivityChart />
          </View>
        );

      case "insights":
        return (
          <View style={styles.insightsCard}>
            <View style={styles.insightIcon}>
              <Sparkles size={22} color={COLORS.red} />
            </View>

            <Text style={styles.insightHeading}>
              Your productivity matters
            </Text>

            <Text style={styles.insightDescription}>
              Stay consistent with your daily tasks. Focus on your
              high-priority work first and keep your schedule balanced.
            </Text>

            <View style={styles.insightDivider} />

            <View style={styles.insightSuggestion}>
              <Target size={17} color={COLORS.red} />
              <Text style={styles.suggestionText}>
                Try completing your priority tasks before moving to
                smaller tasks.
              </Text>
            </View>

            <Pressable
              style={styles.askAIButton}
              onPress={() =>
                router.push("/(tabs)/ai-generation" as any)
              }
            >
              <Sparkles size={16} color={COLORS.white} />
              <Text style={styles.askAIText}>Ask Kry AI</Text>
            </Pressable>

            <Text style={styles.sampleNote}>
              Example suggestion — connect your AI service for
              personalized insights.
            </Text>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <ImageBackground
      source={require("../../../assets/images/Viol.jpg")}
      style={styles.background}
      resizeMode="cover"
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent
      />

      <View style={styles.overlay}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* HEADER */}
          <View style={styles.header}>
            <View>
              <Text style={styles.greeting}>WELCOME BACK</Text>

              <Text style={styles.headerTitle}>
                Your Workspace
              </Text>

              <Text style={styles.headerSubtitle}>
                Let's make today productive.
              </Text>
            </View>

            <View style={styles.headerIcon}>
              <Sparkles size={23} color={COLORS.red} />
            </View>
          </View>

          {/* DAILY PROGRESS CARD */}
          <View style={styles.progressCard}>
            <View style={styles.progressTop}>
              <View style={styles.progressTitleContainer}>
                <View style={styles.progressIcon}>
                  <TrendingUp size={19} color={COLORS.red} />
                </View>

                <View>
                  <Text style={styles.progressTitle}>
                    Daily Overview
                  </Text>
                  <Text style={styles.progressSubtitle}>
                    Keep moving forward
                  </Text>
                </View>
              </View>

              <View style={styles.todayBadge}>
                <Text style={styles.todayBadgeText}>TODAY</Text>
              </View>
            </View>

            <View style={styles.progressBottom}>
              <View>
                <Text style={styles.progressMessage}>
                  Stay focused.
                </Text>

                <Text style={styles.progressDescription}>
                  Small steps create big results.
                </Text>
              </View>

              <View style={styles.progressCircle}>
                <Text style={styles.progressCircleText}>GO</Text>
              </View>
            </View>

            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.progressFootnote}>
              Your daily productivity overview
            </Text>
          </View>

          {/* SECTION HEADER */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                Explore Dashboard
              </Text>

              <Text style={styles.sectionSubtitle}>
                Everything you need, in one place.
              </Text>
            </View>

            <View style={styles.sectionCount}>
              <Text style={styles.sectionCountText}>05</Text>
            </View>
          </View>

          {/* DROPDOWN SECTIONS */}
          <View style={styles.sectionsContainer}>
            {sections.map((section) => {
              const isExpanded =
                expandedSection === section.id;

              const Icon = section.icon;

              return (
                <View
                  key={section.id}
                  style={[
                    styles.sectionCard,
                    isExpanded && styles.expandedSectionCard,
                  ]}
                >
                  <Pressable
                    onPress={() => toggleSection(section.id)}
                    style={styles.sectionPressable}
                  >
                    <View style={styles.sectionLeft}>
                      <View
                        style={[
                          styles.sectionIcon,
                          isExpanded && styles.activeSectionIcon,
                        ]}
                      >
                        <Icon
                          size={21}
                          color={
                            isExpanded
                              ? COLORS.red
                              : COLORS.white
                          }
                        />
                      </View>

                      <View style={styles.sectionTextContainer}>
                        <Text style={styles.sectionItemTitle}>
                          {section.title}
                        </Text>

                        <Text style={styles.sectionItemSubtitle}>
                          {section.subtitle}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.sectionRight}>
                      <Text style={styles.sectionNumber}>
                        {section.number}
                      </Text>

                      {isExpanded ? (
                        <ChevronUp
                          size={20}
                          color={COLORS.red}
                        />
                      ) : (
                        <ChevronDown
                          size={20}
                          color={COLORS.muted}
                        />
                      )}
                    </View>
                  </Pressable>

                  {isExpanded && (
                    <View style={styles.expandedContent}>
                      {renderSectionContent(section.id)}
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          {/* BOTTOM MESSAGE */}
          <View style={styles.bottomMessage}>
            <Text style={styles.bottomMessageText}>
              Designed to keep you focused.
            </Text>
            <Text style={styles.bottomBrand}>
              KRY-TASK
            </Text>
          </View>
        </ScrollView>

        {/* FLOATING ADD TASK BUTTON */}
        {/* <Pressable
          style={styles.floatingButton}
          onPress={() => router.push("/add-task" as any)}
        >
          <Plus size={24} color={COLORS.white} />
          <Text style={styles.floatingButtonText}>
            Add Task
          </Text>
        </Pressable> */}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(8, 8, 10, 0.84)",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 58,
    paddingBottom: 115,
  },

  // HEADER
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  greeting: {
    color: COLORS.red,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 2,
    marginBottom: 7,
  },

  headerTitle: {
    color: COLORS.white,
    fontSize: 27,
    fontWeight: "800",
    letterSpacing: -0.7,
  },

  headerSubtitle: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 6,
  },

  headerIcon: {
    width: 47,
    height: 47,
    borderRadius: 16,
    backgroundColor: "rgba(240,68,82,0.12)",
    borderWidth: 1,
    borderColor: "rgba(240,68,82,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },

  // PROGRESS CARD
  progressCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: 22,
    padding: 19,
    marginBottom: 31,
  },

  progressTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  progressTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },

  progressIcon: {
    width: 39,
    height: 39,
    borderRadius: 13,
    backgroundColor: "rgba(240,68,82,0.13)",
    alignItems: "center",
    justifyContent: "center",
  },

  progressTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "700",
  },

  progressSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 4,
  },

  todayBadge: {
    backgroundColor: "rgba(240,68,82,0.13)",
    borderRadius: 8,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },

  todayBadgeText: {
    color: COLORS.red,
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 1,
  },

  progressBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 19,
  },

  progressMessage: {
    color: COLORS.white,
    fontSize: 21,
    fontWeight: "800",
  },

  progressDescription: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 6,
  },

  progressCircle: {
    width: 49,
    height: 49,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: COLORS.red,
    alignItems: "center",
    justifyContent: "center",
  },

  progressCircleText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  progressTrack: {
    height: 6,
    borderRadius: 10,
    backgroundColor: "#39393E",
    overflow: "hidden",
  },

  progressFill: {
    width: "65%",
    height: "100%",
    borderRadius: 10,
    backgroundColor: COLORS.red,
  },

  progressFootnote: {
    color: COLORS.darkMuted,
    fontSize: 10,
    marginTop: 9,
  },

  // SECTION HEADER
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },

  sectionTitle: {
    color: COLORS.white,
    fontSize: 19,
    fontWeight: "800",
  },

  sectionSubtitle: {
    color: COLORS.muted,
    fontSize: 12,
    marginTop: 5,
  },

  sectionCount: {
    width: 37,
    height: 37,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.07)",
    alignItems: "center",
    justifyContent: "center",
  },

  sectionCountText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
  },

  // DROPDOWN CARDS
  sectionsContainer: {
    gap: 12,
  },

  sectionCard: {
    backgroundColor: "rgba(25,25,28,0.93)",
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
  },

  expandedSectionCard: {
    borderColor: "rgba(240,68,82,0.42)",
  },

  sectionPressable: {
    minHeight: 79,
    paddingHorizontal: 14,
    paddingVertical: 13,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sectionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  sectionIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "rgba(255,255,255,0.07)",
    alignItems: "center",
    justifyContent: "center",
  },

  activeSectionIcon: {
    backgroundColor: "rgba(240,68,82,0.13)",
  },

  sectionTextContainer: {
    marginLeft: 12,
    flex: 1,
  },

  sectionItemTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "700",
  },

  sectionItemSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  sectionRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginLeft: 8,
  },

  sectionNumber: {
    color: COLORS.darkMuted,
    fontSize: 10,
    fontWeight: "700",
  },

  expandedContent: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
    padding: 13,
  },

  componentContainer: {
    width: "100%",
  },

  // AI INSIGHTS
  insightsCard: {
    backgroundColor: "rgba(255,255,255,0.035)",
    borderRadius: 15,
    padding: 15,
  },

  insightIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: "rgba(240,68,82,0.13)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },

  insightHeading: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: "800",
  },

  insightDescription: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 20,
    marginTop: 8,
  },

  insightDivider: {
    height: 1,
    backgroundColor: COLORS.cardBorder,
    marginVertical: 15,
  },

  insightSuggestion: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 9,
  },

  suggestionText: {
    color: "#D4D4D8",
    fontSize: 12,
    lineHeight: 19,
    flex: 1,
  },

  askAIButton: {
    backgroundColor: COLORS.red,
    borderRadius: 11,
    height: 43,
    marginTop: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  askAIText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },

  sampleNote: {
    color: COLORS.darkMuted,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 10,
  },

  // BOTTOM
  bottomMessage: {
    alignItems: "center",
    marginTop: 30,
  },

  bottomMessageText: {
    color: COLORS.darkMuted,
    fontSize: 11,
  },

  bottomBrand: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 3,
    marginTop: 7,
  },

  // FLOATING BUTTON
  floatingButton: {
    position: "absolute",
    bottom: 24,
    right: 20,
    height: 53,
    paddingHorizontal: 19,
    borderRadius: 17,
    backgroundColor: COLORS.red,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    elevation: 8,
    shadowColor: COLORS.red,
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },

  floatingButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: "800",
  },
});
