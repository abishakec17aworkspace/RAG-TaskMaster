
import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface PendingTasksCardProps {
  pendingCount: number;
  todayCount: number;
  overdueCount: number;
}

export default function PendingTasksCard({
  pendingCount,
  todayCount,
  overdueCount,
}: PendingTasksCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Pending Tasks</Text>

      <Text style={styles.subtitle}>
        Remaining tasks
      </Text>

      {/* Main Count */}
      <View style={styles.countContainer}>
        <Text style={styles.count}>
          {pendingCount}
        </Text>

        <Text style={styles.countLabel}>
          left
        </Text>
      </View>

      {/* Task Breakdown */}
      <View style={styles.details}>
        <View style={styles.detailItem}>
          <View style={styles.todayDot} />

          <Text style={styles.detailLabel}>
            Today
          </Text>

          <Text style={styles.detailValue}>
            {todayCount}
          </Text>
        </View>

        <View style={styles.detailItem}>
          <View style={styles.overdueDot} />

          <Text style={styles.detailLabel}>
            Overdue
          </Text>

          <Text style={styles.detailValue}>
            {overdueCount}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minWidth: 0,
    padding: 12,
    borderRadius: 18,
    backgroundColor: "rgba(32, 32, 36, 0.30)",
    borderWidth: 1,
    borderColor: "rgba(248, 239, 239, 0.25)",
  },

  title: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  subtitle: {
    fontSize: 10,
    color: "#D0C9DC",
    marginTop: 5,
  },

  countContainer: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 5,
    marginTop: 18,
    marginBottom: 18,
  },

  count: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#FFFFFF",
  },

  countLabel: {
    fontSize: 10,
    color: "#D0C9DC",
  },

  details: {
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
    paddingTop: 14,
    gap: 16,
  },

  detailItem: {
    flexDirection: "row",
    alignItems: "center",
  },

  todayDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#A98AFF",
    marginRight: 6,
  },

  overdueDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#F0A6C8",
    marginRight: 6,
  },

  detailLabel: {
    flex: 1,
    fontSize: 10,
    color: "#E4DFEC",
  },

  detailValue: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
});
