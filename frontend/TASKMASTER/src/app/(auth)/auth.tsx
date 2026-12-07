
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

export default function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = () => {
    if (isLogin) {
      console.log("Login:", email, password);
    } else {
      console.log("Signup:", name, email, password, confirmPassword);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Background Decoration */}
        <View style={styles.glowOne} />
        <View style={styles.glowTwo} />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.logo}>TASKMASTER</Text>
          <Text style={styles.tagline}>
            Organize your work. Own your time.
          </Text>
        </View>

        {/* Glass Card */}
        <View style={styles.card}>

          {/* Toggle */}
          <View style={styles.toggleContainer}>
            <Pressable
              onPress={() => setIsLogin(true)}
              style={[
                styles.toggleButton,
                isLogin && styles.activeToggle,
              ]}
            >
              <Text
                style={[
                  styles.toggleText,
                  isLogin && styles.activeToggleText,
                ]}
              >
                Login
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setIsLogin(false)}
              style={[
                styles.toggleButton,
                !isLogin && styles.activeToggle,
              ]}
            >
              <Text
                style={[
                  styles.toggleText,
                  !isLogin && styles.activeToggleText,
                ]}
              >
                Sign Up
              </Text>
            </Pressable>
          </View>

          {/* Title */}
          <Text style={styles.title}>
            {isLogin ? "Welcome Back!" : "Create Account"}
          </Text>

          <Text style={styles.description}>
            {isLogin
              ? "Login to continue managing your tasks."
              : "Join TaskMaster and boost your productivity."}
          </Text>

          {/* Signup Name */}
          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor="#88889A"
                value={name}
                onChangeText={setName}
              />
            </View>
          )}

          {/* Email */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email Address</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#88889A"
              keyboardType="email-address"
              autoCapitalize="none"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Password */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#88889A"
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />
          </View>

          {/* Confirm Password */}
          {!isLogin && (
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Confirm Password</Text>
              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                placeholderTextColor="#88889A"
                secureTextEntry
                value={confirmPassword}
                onChangeText={setConfirmPassword}
              />
            </View>
          )}

          {/* Forgot Password */}
          {isLogin && (
            <Pressable style={styles.forgotButton}>
              <Text style={styles.forgotText}>
                Forgot Password?
              </Text>
            </Pressable>
          )}

          {/* Submit */}
          <Pressable
            onPress={handleSubmit}
            style={styles.submitButton}
          >
            <Text style={styles.submitText}>
              {isLogin ? "Login" : "Create Account"}
            </Text>
          </Pressable>

          {/* Bottom Toggle */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              {isLogin
                ? "Don't have an account? "
                : "Already have an account? "}
            </Text>

            <Pressable
              onPress={() => setIsLogin(!isLogin)}
            >
              <Text style={styles.footerLink}>
                {isLogin ? "Sign Up" : "Login"}
              </Text>
            </Pressable>
          </View>

        </View>

        <Text style={styles.bottomText}>
          Your productivity journey starts here.
        </Text>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0B14",
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 45,
    overflow: "hidden",
  },

  glowOne: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#6D28D9",
    opacity: 0.18,
    top: 50,
    left: -120,
  },

  glowTwo: {
    position: "absolute",
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: "#2563EB",
    opacity: 0.15,
    bottom: 40,
    right: -120,
  },

  header: {
    alignItems: "center",
    marginBottom: 32,
  },

  logo: {
    fontSize: 30,
    fontWeight: "800",
    letterSpacing: 2,
    color: "#FFFFFF",
  },

  tagline: {
    color: "#A1A1AA",
    fontSize: 13,
    marginTop: 8,
  },

  card: {
    width: "100%",
    maxWidth: 440,
    padding: 25,
    borderRadius: 24,
    backgroundColor: "rgba(255,255,255,0.07)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.16)",
  },

  toggleContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: 12,
    padding: 5,
    marginBottom: 30,
  },

  toggleButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center",
    borderRadius: 9,
  },

  activeToggle: {
    backgroundColor: "#7C3AED",
  },

  toggleText: {
    color: "#A1A1AA",
    fontSize: 14,
    fontWeight: "600",
  },

  activeToggleText: {
    color: "#FFFFFF",
  },

  title: {
    fontSize: 27,
    fontWeight: "700",
    color: "#FFFFFF",
  },

  description: {
    fontSize: 13,
    color: "#A1A1AA",
    marginTop: 8,
    marginBottom: 25,
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    color: "#E4E4E7",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 9,
  },

  input: {
    height: 52,
    borderRadius: 12,
    paddingHorizontal: 15,
    color: "#FFFFFF",
    fontSize: 14,
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
  },

  forgotButton: {
    alignSelf: "flex-end",
    marginBottom: 22,
  },

  forgotText: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "600",
  },

  submitButton: {
    height: 54,
    borderRadius: 12,
    backgroundColor: "#7C3AED",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  submitText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  footerText: {
    color: "#A1A1AA",
    fontSize: 13,
  },

  footerLink: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "700",
  },

  bottomText: {
    color: "#71717A",
    fontSize: 12,
    marginTop: 25,
    textAlign: "center",
  },
});
