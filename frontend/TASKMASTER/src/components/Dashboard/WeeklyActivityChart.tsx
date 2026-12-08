
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import { LineChart } from "react-native-gifted-charts";

const weeklyData = [
  { value: 3, label: "Mon" },
  { value: 5, label: "Tue" },
  { value: 2, label: "Wed" },
  { value: 6, label: "Thu" },
  { value: 4, label: "Fri" },
  { value: 7, label: "Sat" },
  { value: 3, label: "Sun" },
];

const pendingData = [
  { value: 2 },
  { value: 1 },
  { value: 4 },
  { value: 2 },
  { value: 3 },
  { value: 1 },
  { value: 2 },
];

export default function WeeklyActivityChart() {
  const { width } = useWindowDimensions();

  const chartWidth = width - 70;

  return (
    <View style={styles.card}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Weekly Activity</Text>
          <Text style={styles.subtitle}>
            Your weekly task progression
          </Text>
        </View>

        <Text style={styles.weekLabel}>This Week</Text>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={styles.completedDot} />
          <Text style={styles.legendText}>Completed</Text>
        </View>

        <View style={styles.legendItem}>
          <View style={styles.pendingDot} />
          <Text style={styles.legendText}>Pending</Text>
        </View>
      </View>

      {/* Chart */}
      <View style={styles.chartContainer}>
        <LineChart
          data={weeklyData}
          data2={pendingData}
          parentWidth={chartWidth}
          height={180}
          maxValue={8}
          noOfSections={4}
          spacing={chartWidth / 7.5}
          initialSpacing={15}
          endSpacing={10}

          color1="#A98AFF"
          color2="#F0A6C8"

          thickness={3}
          thickness2={3}

          dataPointsColor1="#A98AFF"
          dataPointsColor2="#F0A6C8"
          dataPointsRadius={5}

          yAxisTextStyle={{
            color: "#AFA6BC",
            fontSize: 10,
          }}

          xAxisLabelTextStyle={{
            color: "#AAA0B8",
            fontSize: 10,
          }}

          xAxisColor="rgba(255,255,255,0.2)"
          yAxisColor="transparent"
          rulesColor="rgba(255,255,255,0.13)"

          yAxisLabelWidth={25}
          rulesType="solid"

          hideDataPoints={false}
          curved={false}
          isAnimated
          animationDuration={800}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    padding: 18,
    borderRadius: 20,
    backgroundColor: "rgba(32, 32, 36, 0.30)",
    borderWidth: 0,
    borderColor: "rgba(248, 239, 239, 0.16)",
    overflow: "hidden",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 11,
    color: "#C9C1D5",
    marginTop: 5,
  },

  weekLabel: {
    fontSize: 11,
    color: "#C4ACFF",
    backgroundColor: "rgba(169,138,255,0.15)",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 15,
  },

  legend: {
    flexDirection: "row",
    gap: 20,
    marginTop: 24,
    marginBottom: 20,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },

  completedDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#A98AFF",
  },

  pendingDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: "#F0A6C8",
  },

  legendText: {
    fontSize: 11,
    color: "#D0C9DC",
  },

  chartContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 5,
  },
});
