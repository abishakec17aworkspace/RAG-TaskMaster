
import { View, Text, Pressable } from "react-native";

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-slate-950 px-6">
      
      <Text className="text-4xl font-bold text-white">
        TASKMASTER
      </Text>

      <Text className="mt-3 text-base text-slate-400">
        Manage your tasks smarter.
      </Text>

      <View className="mt-8 w-full rounded-2xl bg-slate-800 p-5">
        <Text className="text-xl font-bold text-white">
          Today's Tasks
        </Text>

        <Text className="mt-2 text-sm text-slate-300">
          Complete NativeWind configuration
        </Text>

        <Pressable className="mt-5 rounded-xl bg-violet-600 p-4">
          <Text className="text-center font-bold text-white">
            Get Started
          </Text>
        </Pressable>
      </View>
    </View>
  );
}
