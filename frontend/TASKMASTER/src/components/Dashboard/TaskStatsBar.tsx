
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import Svg, { Circle } from "react-native-svg";

interface TaskStatsBarProps {
  total: number;
  priority: number;
  finished: number;
  pending: number;
  failed: number;
}

const stats = [
  {
    key: "priority",
    label: "Priority",
    color: "#F97373",
  },
  {
    key: "finished",
    label: "Finished",
    color: "#4ADE80",
  },
  {
    key: "pending",
    label: "Pending",
    color: "#38BDF8",
  },
  {
    key: "failed",
    label: "Failed",
    color: "#F43F5E",
  },
] as const;

// Smooth Circular Progress Component
function CircularProgress({
  value,
  percentage,
  color,
  size,
}: {
  value: number;
  percentage: number;
  color: string;
  size: number;
}) {
  const strokeWidth = size * 0.075;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(Math.max(percentage, 0), 100);

  return (
    <View style={{ width: size, height: size }}>

      <Svg width={size} height={size}>

        {/* Background Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.10)"
          strokeWidth={strokeWidth}
          fill="none"
        />

        {/* Progress Circle */}
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={
            circumference -
            (progress / 100) * circumference
          }
          rotation="-90"
          origin={`${size / 2}, ${size / 2}`}
        />

      </Svg>

      {/* Center Content */}
      <View style={styles.circleCenter}>
        <Text
          style={[
            styles.value,
            { fontSize: size * 0.25 },
          ]}
        >
          {value}
        </Text>

        <Text style={styles.percentage}>
          {percentage}%
        </Text>
      </View>

    </View>
  );
}

export default function TaskStatsBar({
  total,
  priority,
  finished,
  pending,
  failed,
}: TaskStatsBarProps) {

  const values: Record<string, number> = {
    priority,
    finished,
    pending,
    failed,
  };

  const getPercentage = (value: number) => {
    return total > 0
      ? Math.round((value / total) * 100)
      : 0;
  };

  return (
    <View style={styles.container}>

      {/* Heading */}
      <View style={styles.heading}>
        <View>
          <Text style={styles.title}>
            Task Statistics
          </Text>

          <Text style={styles.description}>
            Your productivity overview
          </Text>
        </View>

        <View style={styles.badge}>
          <View style={styles.liveDot} />

          <Text style={styles.badgeText}>
            Overview
          </Text>
        </View>
      </View>

      {/* Main Statistics Layout */}
      <View style={styles.statsLayout}>

        {/* Large Total Card */}
        <View style={styles.totalCard}>

          <Text style={styles.totalLabel}>
            Total
          </Text>

          <CircularProgress
            value={total}
            percentage={total > 0 ? 100 : 0}
            color="#A855F7"
            size={145}
          />

          <Text style={styles.totalCaption}>
            All Tasks
          </Text>

        </View>

        {/* 2 x 2 Statistics Grid */}
        <View style={styles.grid}>

          {stats.map((stat) => (
            <View
              key={stat.key}
              style={styles.gridCard}
            >

              <CircularProgress
                value={values[stat.key]}
                percentage={getPercentage(
                  values[stat.key]
                )}
                color={stat.color}
                size={76}
              />

              <Text style={styles.gridLabel}>
                {stat.label}
              </Text>

            </View>
          ))}

        </View>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    width: "100%",
    marginVertical: 14,
  },

  // Heading
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "700",
  },

  description: {
    color: "#9993A8",
    fontSize: 11,
    marginTop: 4,
  },

  // Overview Badge
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "rgba(168,85,247,0.12)",
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.25)",
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: "#A855F7",
  },

  badgeText: {
    color: "#C084FC",
    fontSize: 10,
    fontWeight: "600",
  },

  // Main Layout
  statsLayout: {
    flexDirection: "row",
    gap: 10,
    minHeight: 210,
  },

  // Total Card
  totalCard: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderRadius: 22,
    backgroundColor: "rgba(22,17,34,0.88)",
    borderWidth: 1,
    borderColor: "rgba(168,85,247,0.25)",
    shadowColor: "#A855F7",
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 4,
  },

  totalLabel: {
    color: "#C084FC",
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 8,
  },

  totalCaption: {
    color: "#9993A8",
    fontSize: 10,
    marginTop: 8,
  },

  // Grid
  grid: {
    flex: 1.25,
    minWidth: 0,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },

  gridCard: {
    width: "48%",
    flexGrow: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 18,
    backgroundColor: "rgba(22,17,34,0.88)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.09)",
  },

  gridLabel: {
    color: "#F4F0FA",
    fontSize: 11,
    fontWeight: "600",
    marginTop: 7,
  },

  // Circular Progress
  circleCenter: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: "center",
    justifyContent: "center",
  },

  value: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontVariant: ["tabular-nums"],
  },

  percentage: {
    color: "#A99AB9",
    fontSize: 9,
    marginTop: 1,
  },

});
