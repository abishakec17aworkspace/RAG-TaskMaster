
import React from "react";
import {
  View,
  Text,
  StyleSheet,
} from "react-native";

import Svg, { Circle } from "react-native-svg";

// --------------------------------------------------
// TYPES & COLORS
// --------------------------------------------------

interface TaskStatsBarProps {
  total: number;
  priority: number;
  finished: number;
  pending: number;
  failed: number;
}

const WHITE = "#FFFFFF";

const stats = [
  {
    key: "priority",
    label: "Priority",
    color: "#FFFFFF",
  },
  {
    key: "finished",
    label: "Finished",
    color: "#E5E5E5",
  },
  {
    key: "pending",
    label: "Pending",
    color: "#BDBDBD",
  },
  {
    key: "failed",
    label: "Failed",
    color: "#888888",
  },
] as const;

// --------------------------------------------------
// CIRCULAR PROGRESS
// --------------------------------------------------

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
  const strokeWidth = size * 0.085;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const progress = Math.min(
    Math.max(percentage, 0),
    100
  );

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size}>
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#383838"
          strokeWidth={strokeWidth}
          fill="none"
        />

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

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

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

      {/* HEADING */}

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
            OVERVIEW
          </Text>
        </View>
      </View>

      {/* STATISTICS LAYOUT */}

      <View style={styles.statsLayout}>

        {/* TOTAL CARD */}

        <View style={styles.totalCard}>
          <Text style={styles.totalLabel}>
            TOTAL TASKS
          </Text>

          <CircularProgress
            value={total}
            percentage={total > 0 ? 100 : 0}
            color={WHITE}
            size={105}
          />

          <Text style={styles.totalCaption}>
            Overall Activity
          </Text>
        </View>

        {/* STATISTICS GRID */}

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
                size={59}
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

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({

  container: {
    width: "100%",
    marginVertical: 8,
  },

  // HEADING

  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 11,
  },

  title: {
    color: WHITE,
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.2,
  },

  description: {
    color: "#999999",
    fontSize: 9,
    marginTop: 3,
  },

  // BADGE

  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#292929",
    borderWidth: 1,
    borderColor: "#454545",
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 5,
    backgroundColor: WHITE,
  },

  badgeText: {
    color: "#E5E5E5",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 0.7,
  },

  // MAIN LAYOUT

  statsLayout: {
    flexDirection: "row",
    gap: 8,
    minHeight: 155,
  },

  // TOTAL CARD

  totalCard: {
    flex: 1,
    minWidth: 0,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,

    borderRadius: 15,
    backgroundColor: "#171717",

    borderWidth: 1,
    borderColor: "#454545",
  },

  totalLabel: {
    color: "#E5E5E5",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1.3,
    marginBottom: 6,
  },

  totalCaption: {
    color: "#A1A1AA",
    fontSize: 8,
    marginTop: 5,
  },

  // GRID

  grid: {
    flex: 1.25,
    minWidth: 0,
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },

  gridCard: {
    width: "48%",
    flexGrow: 1,
    minWidth: 0,

    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 5,

    borderRadius: 13,
    backgroundColor: "#202020",

    borderWidth: 1,
    borderColor: "#383838",
  },

  gridLabel: {
    color: "#E5E5E5",
    fontSize: 9,
    fontWeight: "700",
    marginTop: 4,
  },

  // CIRCLE CENTER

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
    color: WHITE,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },

  percentage: {
    color: "#A1A1AA",
    fontSize: 7,
    marginTop: 1,
    fontWeight: "600",
  },

});
