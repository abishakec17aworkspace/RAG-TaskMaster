
import React from "react";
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

  // Screen width minus dashboard padding and card padding
  const chartWidth = width - 30 - 28 - 25;

  // Equal spacing for all seven days
  const spacing = (chartWidth - 30) / 6;

  return (
    <View style={styles.card}>

      {/* Heading */}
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

      {/* Full Width Graph */}
      <View style={styles.chartContainer}>
        <LineChart
          data={weeklyData}
          data2={pendingData}

          parentWidth={chartWidth}
          width={chartWidth}
          height={100}

          maxValue={8}
          noOfSections={4}

          spacing={spacing}
          initialSpacing={15}
          endSpacing={15}

          color1="#A98AFF"
          color2="#F0A6C8"

          thickness={2.5}
          thickness2={2.5}

          dataPointsColor1="#A98AFF"
          dataPointsColor2="#F0A6C8"
          dataPointsRadius={3}

          yAxisTextStyle={{
            color: "#AFA6BC",
            fontSize: 9,
          }}

          xAxisLabelTextStyle={{
            color: "#AAA0B8",
            fontSize: 10,
          }}

          xAxisColor="rgba(255,255,255,0.2)"
          yAxisColor="transparent"
          rulesColor="rgba(255,255,255,0.13)"

          yAxisLabelWidth={10}
          rulesType="solid"

          hideDataPoints={false}
          curved={true}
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
    padding: 14,
    borderRadius: 18,
    backgroundColor: "rgba(32, 32, 36, 0.30)",
    overflow: "hidden",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 10,
    color: "#C9C1D5",
    marginTop: 4,
  },

  weekLabel: {
    fontSize: 10,
    color: "#C4ACFF",
    backgroundColor: "rgba(169,138,255,0.15)",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
  },

  legend: {
    flexDirection: "row",
    gap: 16,
    marginTop: 14,
    marginBottom: 8,
  },

  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  completedDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#A98AFF",
  },

  pendingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F0A6C8",
  },

  legendText: {
    fontSize: 10,
    color: "#D0C9DC",
  },

  chartContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 2,
  },
});
