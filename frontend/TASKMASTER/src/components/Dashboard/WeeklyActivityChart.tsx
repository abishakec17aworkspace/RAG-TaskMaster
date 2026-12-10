
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  useWindowDimensions,
} from "react-native";

import { LineChart } from "react-native-gifted-charts";

const RED = "#F04452";
const WHITE = "#FFFFFF";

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

  const chartWidth = width - 30 - 28 - 25;
  const spacing = (chartWidth - 30) / 6;

  return (
    <View style={styles.card}>

      {/* HEADING */}

      <View style={styles.header}>
        <View>
          <Text style={styles.title}>
            Weekly Activity
          </Text>

          <Text style={styles.subtitle}>
            Your weekly task progression
          </Text>
        </View>

        <Text style={styles.weekLabel}>
          This Week
        </Text>
      </View>

      {/* LEGEND */}

      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={styles.completedDot} />
          <Text style={styles.legendText}>
            Completed
          </Text>
        </View>

        <View style={styles.legendItem}>
          <View style={styles.pendingDot} />
          <Text style={styles.legendText}>
            Pending
          </Text>
        </View>
      </View>

      {/* CHART */}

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

          color1={WHITE}
          color2={RED}

          thickness={2.5}
          thickness2={2.5}

          dataPointsColor1={WHITE}
          dataPointsColor2={RED}
          dataPointsRadius={3}

          yAxisTextStyle={{
            color: "#A1A1AA",
            fontSize: 9,
          }}

          xAxisLabelTextStyle={{
            color: "#BDBDBD",
            fontSize: 10,
          }}

          xAxisColor="#454545"
          yAxisColor="transparent"
          rulesColor="#333333"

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

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  card: {
    width: "100%",
    padding: 14,
    borderRadius: 18,
    backgroundColor: "#171719",
    borderWidth: 1,
    borderColor: "#353539",
    overflow: "hidden",
  },

  // HEADER

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  title: {
    fontSize: 15,
    fontWeight: "bold",
    color: WHITE,
  },

  subtitle: {
    fontSize: 10,
    color: "#999999",
    marginTop: 4,
  },

  weekLabel: {
    fontSize: 10,
    color: "#FF7A83",
    backgroundColor: "#321C1F",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: "#633037",
  },

  // LEGEND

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
    backgroundColor: WHITE,
  },

  pendingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: RED,
  },

  legendText: {
    fontSize: 10,
    color: "#D0D0D0",
  },

  // CHART

  chartContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 2,
  },

});
