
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
  TrendingUp,
  Target,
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

type SectionId = "calendar" | "activity" | "insights";

export default function Dashboard() {
  const router = useRouter();

  const [expandedSection, setExpandedSection] =
    useState<SectionId | null>(null);

  const toggleSection = (section: SectionId) => {
    setExpandedSection((previous) =>
      previous === section ? null : section
    );
  };

  // Only these three sections are dropdowns
  const sections = [
    {
      id: "calendar" as SectionId,
      title: "Calendar Overview",
      subtitle: "Your schedule and deadlines",
      icon: CalendarDays,
      number: "01",
    },
    {
      id: "activity" as SectionId,
      title: "Weekly Activity",
      subtitle: "Your weekly performance",
      icon: Clock3,
      number: "02",
    },
    {
      id: "insights" as SectionId,
      title: "AI Productivity Insights",
      subtitle: "Suggestions to work smarter",
      icon: Sparkles,
      number: "03",
    },
  ];

  const renderSectionContent = (section: SectionId) => {
    switch (section) {
      case "calendar":
        return <CalendarSection />;

      case "activity":
        return <WeeklyActivityChart />;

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

              <Text style={styles.askAIText}>
                Ask Kry AI
              </Text>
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
      source={require("../../../assets/images/Kry-Task.png")}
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
              <Text style={styles.greeting}>
                WELCOME BACK
              </Text>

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

          {/* DAILY OVERVIEW */}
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
                <Text style={styles.todayBadgeText}>
                  TODAY
                </Text>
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
                <Text style={styles.progressCircleText}>
                  GO
                </Text>
              </View>
            </View>

            <View style={styles.progressTrack}>
              <View style={styles.progressFill} />
            </View>

            <Text style={styles.progressFootnote}>
              Your daily productivity overview
            </Text>
          </View>

          {/* TODAY'S TASKS - ALWAYS VISIBLE */}
          <View style={styles.mainCard}>
            <View style={styles.mainCardHeader}>
              <View style={styles.mainCardIcon}>
                <ListTodo size={21} color={COLORS.red} />
              </View>

              <View style={styles.mainCardTitleContainer}>
                <Text style={styles.mainCardTitle}>
                  Today's Tasks
                </Text>

                <Text style={styles.mainCardSubtitle}>
                  Your daily task timeline
                </Text>
              </View>
            </View>

            <View style={styles.mainCardDivider} />

            <View style={styles.mainCardContent}>
              <TodayTasksTimeline />
            </View>
          </View>

          {/* TASK STATISTICS - ALWAYS VISIBLE */}
          <View style={styles.mainCard}>
            <View style={styles.mainCardHeader}>
              <View style={styles.mainCardIcon}>
                <ChartNoAxesCombined
                  size={21}
                  color={COLORS.red}
                />
              </View>

              <View style={styles.mainCardTitleContainer}>
                <Text style={styles.mainCardTitle}>
                  Task Statistics
                </Text>

                <Text style={styles.mainCardSubtitle}>
                  Track your productivity
                </Text>
              </View>
            </View>

            <View style={styles.mainCardDivider} />

            <View style={styles.mainCardContent}>
              <TaskStatsBar
                total={24}
                priority={6}
                finished={12}
                pending={8}
                failed={2}
              />
            </View>
          </View>

          {/* MORE DASHBOARD SECTIONS */}
          <View style={styles.sectionHeader}>
            <View>
              <Text style={styles.sectionTitle}>
                More Insights
              </Text>

              <Text style={styles.sectionSubtitle}>
                Explore your productivity details.
              </Text>
            </View>

            <View style={styles.sectionCount}>
              <Text style={styles.sectionCountText}>
                03
              </Text>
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
                    styles.dropdownCard,
                    isExpanded && styles.dropdownCardActive,
                  ]}
                >
                  <Pressable
                    onPress={() => toggleSection(section.id)}
                    style={styles.dropdownHeader}
                  >
                    <View style={styles.dropdownLeft}>
                      <View style={styles.dropdownIcon}>
                        <Icon
                          size={21}
                          color={COLORS.red}
                        />
                      </View>

                      <View style={styles.dropdownText}>
                        <Text style={styles.dropdownTitle}>
                          {section.title}
                        </Text>

                        <Text style={styles.dropdownSubtitle}>
                          {section.subtitle}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.dropdownRight}>
                      <Text style={styles.dropdownNumber}>
                        {section.number}
                      </Text>

                      <View style={styles.dropdownArrow}>
                        {isExpanded ? (
                          <ChevronUp
                            size={19}
                            color={COLORS.red}
                          />
                        ) : (
                          <ChevronDown
                            size={19}
                            color={COLORS.white}
                          />
                        )}
                      </View>
                    </View>
                  </Pressable>

                  {isExpanded && (
                    <View style={styles.dropdownContent}>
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
    backgroundColor: "rgba(8, 8, 10, 0.64)",
  },

  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 58,
    paddingBottom: 40,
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

  // DAILY OVERVIEW
  progressCard: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    borderRadius: 22,
    padding: 19,
    marginBottom: 16,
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

  // ALWAYS VISIBLE CARDS
  mainCard: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    padding: 17,
    marginBottom: 16,
  },

  mainCardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    marginBottom: 16,
  },

  mainCardIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "rgba(240,68,82,0.13)",
    borderWidth: 1,
    borderColor: "rgba(240,68,82,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  mainCardTitleContainer: {
    flex: 1,
  },

  mainCardTitle: {
    color: COLORS.white,
    fontSize: 15,
    fontWeight: "800",
  },

  mainCardSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  mainCardDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.08)",
    marginBottom: 15,
  },

  mainCardContent: {
    width: "100%",
  },

  // MORE INSIGHTS HEADER
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 12,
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
    gap: 14,
  },

  dropdownCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.cardBorder,
    overflow: "hidden",
  },

  dropdownCardActive: {
    borderColor: "rgba(240,68,82,0.45)",
  },

  dropdownHeader: {
    minHeight: 83,
    paddingHorizontal: 16,
    paddingVertical: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  dropdownLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },

  dropdownIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: "rgba(240,68,82,0.13)",
    borderWidth: 1,
    borderColor: "rgba(240,68,82,0.15)",
    alignItems: "center",
    justifyContent: "center",
  },

  dropdownText: {
    flex: 1,
    marginLeft: 13,
  },

  dropdownTitle: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: "800",
  },

  dropdownSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  dropdownRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginLeft: 8,
  },

  dropdownNumber: {
    color: COLORS.darkMuted,
    fontSize: 10,
    fontWeight: "800",
  },

  dropdownArrow: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: "rgba(255,255,255,0.06)",
    alignItems: "center",
    justifyContent: "center",
  },

  dropdownContent: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.08)",
    padding: 14,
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

  // BOTTOM MESSAGE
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
});
