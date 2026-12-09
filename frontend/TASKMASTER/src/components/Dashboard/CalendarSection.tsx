
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from "react-native";
import { useRouter } from "expo-router";

import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  Clock3,
  ListTodo,
  Plus,
} from "lucide-react-native";

// --------------------------------------------------
// CONSTANTS
// --------------------------------------------------

const MONTHS = [
  "January", "February", "March", "April",
  "May", "June", "July", "August",
  "September", "October", "November", "December",
];

const WEEKDAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

const getDateString = (year: number, month: number, day: number) => {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

const getCalendarDays = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1).getDay();
  const offset = (firstDay + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const totalCells = Math.ceil((offset + daysInMonth) / 7) * 7;

  return Array.from({ length: totalCells }, (_, index) => {
    const date = new Date(year, month, index - offset + 1);

    return {
      dateString: getDateString(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      ),
      day: date.getDate(),
      isCurrentMonth: date.getMonth() === month,
    };
  });
};

const formatSelectedDate = (dateString: string) => {
  const [year, month, day] = dateString.split("-").map(Number);
  const date = new Date(year, month - 1, day);

  const weekdayIndex = (date.getDay() + 6) % 7;
  const weekday = WEEKDAYS[weekdayIndex];

  return `${weekday.charAt(0)}${weekday.slice(1).toLowerCase()}, ${MONTHS[month - 1]} ${day}`;
};

// --------------------------------------------------
// SAMPLE TASK DATA
// --------------------------------------------------

type DailyStats = {
  total: number;
  priority: number;
  completed: number;
  pending: number;
};

const calendarData: Record<string, DailyStats> = {
  "2026-12-09": { total: 3, priority: 2, completed: 1, pending: 2 },
  "2026-12-10": { total: 2, priority: 1, completed: 1, pending: 1 },
  "2026-12-11": { total: 1, priority: 0, completed: 0, pending: 1 },
  "2026-12-13": { total: 4, priority: 2, completed: 3, pending: 1 },
  "2026-12-15": { total: 3, priority: 1, completed: 2, pending: 1 },
  "2026-12-18": { total: 5, priority: 3, completed: 2, pending: 3 },
};

const EMPTY_STATS: DailyStats = {
  total: 0,
  priority: 0,
  completed: 0,
  pending: 0,
};

// --------------------------------------------------
// COMPONENT
// --------------------------------------------------

export default function CalendarSection() {
  const router = useRouter();

  const today = new Date();

  const todayString = getDateString(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const [visibleYear, setVisibleYear] = useState(today.getFullYear());
  const [visibleMonth, setVisibleMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(todayString);

  const calendarDays = getCalendarDays(visibleYear, visibleMonth);

  const selectedStats = calendarData[selectedDate] || EMPTY_STATS;

  const completion = selectedStats.total > 0
    ? Math.round(
        (selectedStats.completed / selectedStats.total) * 100
      )
    : 0;

  // ------------------------------------------------
  // MONTH NAVIGATION
  // ------------------------------------------------

  const changeMonth = (direction: number) => {
    let newMonth = visibleMonth + direction;
    let newYear = visibleYear;

    if (newMonth < 0) {
      newMonth = 11;
      newYear -= 1;
    } else if (newMonth > 11) {
      newMonth = 0;
      newYear += 1;
    }

    setVisibleMonth(newMonth);
    setVisibleYear(newYear);
    setSelectedDate(getDateString(newYear, newMonth, 1));
  };

  // ------------------------------------------------
  // DATE SELECTION
  // ------------------------------------------------

  const handleDateSelect = (dateString: string) => {
    const [year, month] = dateString.split("-").map(Number);

    setSelectedDate(dateString);
    setVisibleYear(year);
    setVisibleMonth(month - 1);
  };

  // ------------------------------------------------
  // ADD TASK
  // ------------------------------------------------

  const handleAddTask = () => {
    router.push({
      pathname: "/add-task",
      params: {
        date: selectedDate,
      },
    });
  };

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  return (
    <View style={styles.container}>

      {/* SECTION HEADER */}

      <View style={styles.sectionHeader}>
        <View style={styles.titleRow}>
          <CalendarDays size={18} color="#B99AFF" />
          <Text style={styles.sectionTitle}>Calendar Overview</Text>
        </View>

        <Text style={styles.subtitle}>Daily activity</Text>
      </View>

      {/* CALENDAR CARD */}

      <View style={styles.card}>

        {/* MONTH HEADER */}

        <View style={styles.monthHeader}>
          <View>
            <Text style={styles.monthTitle}>
              {MONTHS[visibleMonth]} {visibleYear}
            </Text>

            <Text style={styles.monthSubtitle}>
              Select a date to view task statistics
            </Text>
          </View>

          <View style={styles.navigation}>
            <Pressable
              style={styles.arrow}
              onPress={() => changeMonth(-1)}
            >
              <ChevronLeft size={18} color="#FFFFFF" />
            </Pressable>

            <Pressable
              style={styles.arrow}
              onPress={() => changeMonth(1)}
            >
              <ChevronRight size={18} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        {/* WEEKDAYS */}

        <View style={styles.weekRow}>
          {WEEKDAYS.map((day) => (
            <View key={day} style={styles.weekCell}>
              <Text style={styles.weekText}>{day}</Text>
            </View>
          ))}
        </View>

        {/* CALENDAR DATES */}

        <View style={styles.dateGrid}>
          {calendarDays.map((item) => {
            const isSelected = item.dateString === selectedDate;
            const isToday = item.dateString === todayString;
            const hasTasks = Boolean(calendarData[item.dateString]);

            return (
              <View key={item.dateString} style={styles.dateCell}>
                <Pressable
                  onPress={() => handleDateSelect(item.dateString)}
                  style={[
                    styles.dateButton,
                    isSelected && styles.selectedDate,
                    isToday && !isSelected && styles.todayDate,
                  ]}
                >
                  <Text
                    style={[
                      styles.dateText,
                      !item.isCurrentMonth && styles.otherMonthText,
                      isSelected && styles.selectedDateText,
                      isToday && !isSelected && styles.todayText,
                    ]}
                  >
                    {item.day}
                  </Text>

                  <View
                    style={[
                      styles.dot,
                      hasTasks && styles.taskDot,
                      isSelected && hasTasks && styles.selectedDot,
                    ]}
                  />
                </Pressable>
              </View>
            );
          })}
        </View>

        {/* DAILY STATISTICS */}

        <View style={styles.statsContainer}>

          <View style={styles.statsHeader}>
            <View>
              <Text style={styles.selectedDateTitle}>
                {formatSelectedDate(selectedDate)}
              </Text>

              <Text style={styles.selectedDateSubtitle}>
                Daily task overview
              </Text>
            </View>

            <View style={styles.totalBadge}>
              <Text style={styles.totalNumber}>
                {String(selectedStats.total).padStart(2, "0")}
              </Text>

              <Text style={styles.totalLabel}>TOTAL</Text>
            </View>
          </View>

          {/* STATISTICS */}

          <View style={styles.statsRow}>
            <StatItem
              icon={<Flag size={12} color="#FF9C87" />}
              label="Priority"
              value={selectedStats.priority}
              color="#FF9C87"
            />

            <StatItem
              icon={<CheckCircle2 size={12} color="#70D6A2" />}
              label="Completed"
              value={selectedStats.completed}
              color="#70D6A2"
            />

            <StatItem
              icon={<Clock3 size={12} color="#F0C078" />}
              label="Pending"
              value={selectedStats.pending}
              color="#F0C078"
            />

            <StatItem
              icon={<ListTodo size={12} color="#B99AFF" />}
              label="Progress"
              value={`${completion}%`}
              color="#B99AFF"
            />
          </View>

          {/* COMPLETION BAR */}

          <View style={styles.progressTrack}>
            <View
              style={[
                styles.progressFill,
                { width: `${completion}%` },
              ]}
            />
          </View>

          {selectedStats.total === 0 && (
            <Text style={styles.emptyText}>
              No tasks scheduled for this date.
            </Text>
          )}

          {/* ADD TASK BUTTON */}

          <Pressable
            style={styles.addTaskButton}
            onPress={handleAddTask}
          >
            <Plus size={16} color="#FFFFFF" />
            <Text style={styles.addTaskText}>Add Task for This Date</Text>
          </Pressable>

        </View>
      </View>
    </View>
  );
}

// --------------------------------------------------
// STAT ITEM
// --------------------------------------------------

type StatItemProps = {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  color: string;
};

function StatItem({ icon, label, value, color }: StatItemProps) {
  return (
    <View style={styles.statBox}>
      <View style={styles.statHeading}>
        {icon}
        <Text style={styles.statLabel} numberOfLines={1}>
          {label}
        </Text>
      </View>

      <Text style={[styles.statValue, { color }]}>
        {typeof value === "number"
          ? String(value).padStart(2, "0")
          : value}
      </Text>
    </View>
  );
}

// --------------------------------------------------
// STYLES
// --------------------------------------------------

const styles = StyleSheet.create({
  container: {
    marginBottom: 14,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 7,
    marginBottom: 9,
    paddingHorizontal: 3,
  },

  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  sectionTitle: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  subtitle: {
    color: "#A99BBE",
    fontSize: 10,
  },

  card: {
    backgroundColor: "rgba(27, 19, 43, 0.82)",
    borderRadius: 17,
    padding: 10,
    paddingTop: 12,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  monthHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 5,
    marginBottom: 13,
  },

  monthTitle: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "800",
  },

  monthSubtitle: {
    color: "#A99BBE",
    fontSize: 9,
    marginTop: 3,
  },

  navigation: {
    flexDirection: "row",
    gap: 6,
  },

  arrow: {
    width: 29,
    height: 29,
    borderRadius: 9,
    backgroundColor: "rgba(185,154,255,0.13)",
    borderWidth: 1,
    borderColor: "rgba(185,154,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  weekRow: {
    flexDirection: "row",
    marginBottom: 5,
  },

  weekCell: {
    width: `${100 / 7}%`,
    alignItems: "center",
    height: 22,
    justifyContent: "center",
  },

  weekText: {
    color: "#A99BBE",
    fontSize: 9,
    fontWeight: "700",
  },

  dateGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  dateCell: {
    width: `${100 / 7}%`,
    alignItems: "center",
    paddingVertical: 2,
  },

  dateButton: {
    width: 34,
    height: 37,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },

  dateText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },

  otherMonthText: {
    color: "#625B70",
  },

  selectedDate: {
    backgroundColor: "#783BFF",
  },

  selectedDateText: {
    color: "#FFFFFF",
    fontWeight: "800",
  },

  todayDate: {
    borderWidth: 1,
    borderColor: "#B99AFF",
  },

  todayText: {
    color: "#C5A7FF",
  },

  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "transparent",
  },

  taskDot: {
    backgroundColor: "#B99AFF",
  },

  selectedDot: {
    backgroundColor: "#FFFFFF",
  },

  statsContainer: {
    marginTop: 9,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.10)",
  },

  statsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 9,
    paddingHorizontal: 3,
  },

  selectedDateTitle: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },

  selectedDateSubtitle: {
    color: "#A99BBE",
    fontSize: 9,
    marginTop: 3,
  },

  totalBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "rgba(185,154,255,0.13)",
    borderRadius: 8,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },

  totalNumber: {
    color: "#C9AEFF",
    fontSize: 13,
    fontWeight: "800",
  },

  totalLabel: {
    color: "#B8ADC9",
    fontSize: 8,
    fontWeight: "700",
  },

  statsRow: {
    flexDirection: "row",
    gap: 6,
  },

  statBox: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "rgba(255,255,255,0.045)",
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.07)",
  },

  statHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
  },

  statLabel: {
    color: "#B8ADC9",
    fontSize: 8,
    flexShrink: 1,
  },

  statValue: {
    fontSize: 17,
    fontWeight: "800",
    marginTop: 4,
  },

  progressTrack: {
    height: 4,
    borderRadius: 10,
    backgroundColor: "rgba(255,255,255,0.10)",
    overflow: "hidden",
    marginTop: 9,
  },

  progressFill: {
    height: "100%",
    borderRadius: 10,
    backgroundColor: "#70D6A2",
  },

  emptyText: {
    color: "#A99BBE",
    fontSize: 9,
    marginTop: 7,
  },

  addTaskButton: {
    backgroundColor: "#7654D6",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
  },

  addTaskText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
  },
});
