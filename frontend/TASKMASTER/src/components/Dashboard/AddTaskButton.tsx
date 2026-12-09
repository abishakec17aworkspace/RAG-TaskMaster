
import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Plus } from "lucide-react-native";

type AddTaskButtonProps = {
  date?: string;
};

export default function AddTaskButton({ date }: AddTaskButtonProps) {
  const router = useRouter();

  const handlePress = () => {
    if (date) {
      router.push({
        pathname: "/add-task",
        params: { date },
      });
    } else {
      router.push("/add-task");
    }
  };

  return (
    <Pressable
      style={styles.container}
      onPress={handlePress}
    >
      <Plus size={18} color="#FFFFFF" />
      <Text style={styles.text}>Add Task</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#7654D6",
    borderRadius: 11,
    paddingVertical: 11,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },

  text: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
});
