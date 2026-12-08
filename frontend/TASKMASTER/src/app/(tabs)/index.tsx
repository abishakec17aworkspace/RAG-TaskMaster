
import React, { useState } from "react";

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ImageBackground,
} from "react-native";

import { Calendar } from "react-native-calendars";

import Landing from "../../../assets/images/Vio.jpg";

import WeeklyActivityChart from "../../components/Dashboard/WeeklyActivityChart";
import PendingTasksCard from "../../components/Dashboard/PendingTasksCard";

export default function HomeScreen() {
  const today = new Date();

  const localDate = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  const [selectedDate, setSelectedDate] = useState(localDate);

  const selected = new Date(`${selectedDate}T00:00:00`);

  const selectedDay = String(selected.getDate()).padStart(2, "0");

  const selectedMonth = selected.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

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
          {/* Dashboard Heading */}
          <View style={styles.headingContainer}>
            <Text style={styles.heading2}>
              Dashboard, glance up on your tasks !
            </Text>
          </View>

          {/* Calendar */}
          <View style={styles.calendarCard}>
            <Calendar
              firstDay={1}
              enableSwipeMonths={true}
              hideExtraDays={true}
              onDayPress={(day) => {
                setSelectedDate(day.dateString);
              }}
              markedDates={{
                [selectedDate]: {
                  selected: true,
                  selectedColor: "#783BFF",
                  selectedTextColor: "#FFFFFF",
                },
              }}
              renderHeader={() => (
                <View style={styles.customHeader}>
                  <Text style={styles.monthName}>
                    {selectedDay} {selectedMonth}
                  </Text>
                </View>
              )}
              renderArrow={(direction) => (
                <Text style={styles.arrow}>
                  {direction === "left" ? "‹" : "›"}
                </Text>
              )}
              theme={{
                calendarBackground: "transparent",
                backgroundColor: "transparent",
                textSectionTitleColor: "#777780",
                textDayHeaderFontSize: 11,
                textDayHeaderFontWeight: "700",
                dayTextColor: "#FFFFFF",
                textDisabledColor: "#494950",
                todayTextColor: "#A98AFF",
                textDayFontSize: 14,
                textDayFontWeight: "500",
                arrowColor: "#FFFFFF",
              }}
              style={styles.calendar}
            />
          </View>

          {/* Weekly Activity - Full Width */}
          <View style={{ width: "100%", marginTop: 10 }}>
  <WeeklyActivityChart />
</View>

          {/* Pending Tasks - Full Width */}
          <View style={styles.pendingTasksContainer}>
            <PendingTasksCard
              pendingCount={8}
              todayCount={3}
              overdueCount={2}
            />
          </View>

        </ScrollView>
      </View>
    </ImageBackground>
  );
}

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
    paddingTop: 80,
    paddingBottom: 40,
  },

  headingContainer: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "baseline",
    padding: 10,
    marginBottom: 2,
  },

  heading2: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#fafafd8f",
    marginBottom: 10,
  },

  calendarCard: {
    backgroundColor: "rgba(32, 32, 36, 0.25)",
    borderRadius: 20,
    paddingHorizontal: 6,
    paddingVertical: 8,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "rgba(248, 239, 239, 0.31)",
  },

  calendar: {
    backgroundColor: "transparent",
  },

  customHeader: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,
  },

  monthName: {
    fontSize: 15,
    fontWeight: "600",
    color: "#f2f0f8bd",
    marginTop: 2,
  },

  arrow: {
    color: "#FFFFFF",
    fontSize: 20,
    textAlign: "center",
    width: 36,
    height: 36,
    lineHeight: 34,
  },

  // Full-width chart
  weeklyChartContainer: {
    width: "100%",
    marginTop: 18,
  },

  // Full-width pending tasks card
  pendingTasksContainer: {
    width: "100%",
    marginTop: 15,
  },
});
