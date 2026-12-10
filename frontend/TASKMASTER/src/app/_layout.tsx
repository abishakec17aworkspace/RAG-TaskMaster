
import "../global.css";
import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "@/context/AuthContext";
import FloatingAISuggestions from "../components/FloatingAISuggestions";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="index" />
            <Stack.Screen name="(auth)" />
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="today-tasks" />
            <Stack.Screen name="add-task" />
          </Stack>

          <FloatingAISuggestions />
        </>
      </AuthProvider>
    </SafeAreaProvider>
  );
}
