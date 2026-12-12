
import React, { useEffect, useState } from "react";

import {
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
} from "react-native";

import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AuthProvider } from "@/context/AuthContext";

import QueryProvider from "@/providers/QueryProvider";
import { initializeDatabase } from "@/database/localDatabase";

import FloatingAISuggestions from "../components/FloatingAISuggestions";

export default function RootLayout() {
  const [databaseReady, setDatabaseReady] = useState(false);
  const [databaseError, setDatabaseError] = useState<string | null>(null);

  // Initialize SQLite before rendering application screens.
  useEffect(() => {
    let mounted = true;

    async function setupDatabase() {
      try {
        await initializeDatabase();

        if (mounted) {
          setDatabaseReady(true);
          console.log("Kry-Task SQLite database initialized");
        }
      } catch (error) {
        console.error("SQLite initialization failed:", error);

        if (mounted) {
          setDatabaseError("Unable to initialize local storage.");
        }
      }
    }

    setupDatabase();

    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <AuthProvider>
          {!databaseReady ? (
            <View style={styles.loadingContainer}>
              {databaseError ? (
                <Text style={styles.errorText}>
                  {databaseError}
                </Text>
              ) : (
                <>
                  <ActivityIndicator
                    size="large"
                    color="#F04452"
                  />

                  <Text style={styles.loadingText}>
                    Preparing Kry-Task...
                  </Text>
                </>
              )}
            </View>
          ) : (
            <>
              <Stack
                screenOptions={{
                  headerShown: false,
                }}
              >
                <Stack.Screen name="index" />
                <Stack.Screen name="(auth)" />
                <Stack.Screen name="(tabs)" />
                <Stack.Screen name="today-tasks" />
                <Stack.Screen name="add-task" />
              </Stack>

              <FloatingAISuggestions />
            </>
          )}
        </AuthProvider>
      </QueryProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: "#080808",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  loadingText: {
    color: "#FFFFFF",
    fontSize: 14,
    marginTop: 14,
  },

  errorText: {
    color: "#F04452",
    fontSize: 15,
    textAlign: "center",
  },
});
