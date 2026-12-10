
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  Bot,
  User,
  Send,
  Sparkles,
  MessageCircle,
} from "lucide-react-native";

type Message = {
  id: string;
  text: string;
  sender: "user" | "ai";
};

export default function AIGenerationScreen() {
  const [message, setMessage] = useState("");

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hey! I'm your Kry-Task AI assistant. I can help you manage tasks, plan your day, organize projects, and improve your productivity. What would you like to do?",
      sender: "ai",
    },
  ]);

  const handleSendMessage = () => {
    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: trimmedMessage,
      sender: "user",
    };

    setMessages((previous) => [...previous, userMessage]);
    setMessage("");

    // Temporary response until the RAG backend is connected.
    setTimeout(() => {
      const aiMessage: Message = {
        id: `${Date.now()}-ai`,
        text: "I can help you with that! Tell me a little more about your deadline and priorities, and we can organize it into manageable tasks.",
        sender: "ai",
      };

      setMessages((previous) => [...previous, aiMessage]);
    }, 600);
  };

  const handleQuickPrompt = (prompt: string) => {
    setMessage(prompt);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 85 : 0}
    >
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <View style={styles.botAvatar}>
            <Bot size={22} color="#FFFFFF" />
            <View style={styles.onlineIndicator} />
          </View>

          <View>
            <Text style={styles.heading}>Kry AI Assistant</Text>

            <View style={styles.statusRow}>
              <View style={styles.onlineDot} />
              <Text style={styles.statusText}>Ready to assist</Text>
            </View>
          </View>
        </View>

        <View style={styles.aiBadge}>
          <Sparkles size={12} color="#C4B5FD" />
          <Text style={styles.aiBadgeText}>AI POWERED</Text>
        </View>
      </View>

      {/* CHAT AREA */}
      <ScrollView
        style={styles.chatArea}
        contentContainerStyle={styles.chatContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.dateDivider}>
          <View style={styles.dividerLine} />
          <Text style={styles.dateText}>TODAY</Text>
          <View style={styles.dividerLine} />
        </View>

        {messages.map((item) => {
          const isAI = item.sender === "ai";

          return (
            <View
              key={item.id}
              style={[
                styles.messageRow,
                !isAI && styles.userMessageRow,
              ]}
            >
              {isAI && (
                <View style={styles.messageAvatar}>
                  <Bot size={15} color="#C4B5FD" />
                </View>
              )}

              <View
                style={[
                  styles.messageBubble,
                  isAI ? styles.aiBubble : styles.userBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    !isAI && styles.userMessageText,
                  ]}
                >
                  {item.text}
                </Text>
              </View>

              {!isAI && (
                <View style={styles.userAvatar}>
                  <User size={15} color="#FFFFFF" />
                </View>
              )}
            </View>
          );
        })}

        {/* QUICK PROMPTS */}
        <View style={styles.quickPromptSection}>
          <Text style={styles.quickPromptHeading}>
            TRY ASKING
          </Text>

          <View style={styles.quickPrompts}>
            {[
              "Plan my day",
              "Create a study schedule",
              "Show my priorities",
              "Help me organize my projects",
            ].map((prompt) => (
              <Pressable
                key={prompt}
                style={styles.quickPrompt}
                onPress={() => handleQuickPrompt(prompt)}
              >
                <Text style={styles.quickPromptText}>
                  {prompt}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* MESSAGE INPUT */}
      <View style={styles.inputSection}>
        <View style={styles.inputBox}>
          <TextInput
            value={message}
            onChangeText={setMessage}
            placeholder="Ask Kry AI anything..."
            placeholderTextColor="#81758F"
            style={styles.textInput}
            multiline
            maxLength={1000}
          />

          <Pressable
            onPress={handleSendMessage}
            disabled={!message.trim()}
            style={[
              styles.sendButton,
              !message.trim() && styles.disabledSendButton,
            ]}
          >
            <Send size={17} color="#FFFFFF" />
          </Pressable>
        </View>

        <Text style={styles.inputHint}>
          <MessageCircle size={10} color="#81758F" />{" "}
          Your AI productivity assistant
        </Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#100D18",
  },

  // Header
  header: {
    height: 76,
    paddingHorizontal: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#30263D",
  },
  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
  },
  botAvatar: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: "#7654D6",
    justifyContent: "center",
    alignItems: "center",
  },
  onlineIndicator: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: "#4ADE80",
    borderWidth: 2,
    borderColor: "#100D18",
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "800",
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    marginTop: 5,
  },
  onlineDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#4ADE80",
  },
  statusText: {
    color: "#958BA4",
    fontSize: 9,
  },
  aiBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#7654D625",
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: 8,
  },
  aiBadgeText: {
    color: "#C4B5FD",
    fontSize: 8,
    fontWeight: "800",
  },

  // Chat
  chatArea: {
    flex: 1,
  },
  chatContent: {
    padding: 16,
    paddingBottom: 25,
  },
  dateDivider: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    marginVertical: 12,
    marginBottom: 24,
  },
  dividerLine: {
    width: 48,
    height: 1,
    backgroundColor: "#382C4C",
  },
  dateText: {
    color: "#81758F",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1.2,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 18,
  },
  userMessageRow: {
    justifyContent: "flex-end",
  },
  messageAvatar: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#7654D630",
    justifyContent: "center",
    alignItems: "center",
  },
  userAvatar: {
    width: 30,
    height: 30,
    borderRadius: 10,
    backgroundColor: "#49375F",
    justifyContent: "center",
    alignItems: "center",
  },
  messageBubble: {
    maxWidth: "82%",
    paddingHorizontal: 13,
    paddingVertical: 12,
    borderRadius: 14,
  },
  aiBubble: {
    backgroundColor: "#261E35",
    borderWidth: 1,
    borderColor: "#382C4C",
    borderBottomLeftRadius: 4,
  },
  userBubble: {
    backgroundColor: "#7654D6",
    borderBottomRightRadius: 4,
  },
  messageText: {
    color: "#E7DFF3",
    fontSize: 12,
    lineHeight: 19,
  },
  userMessageText: {
    color: "#FFFFFF",
  },

  // Quick Prompts
  quickPromptSection: {
    marginLeft: 38,
    marginTop: 5,
  },
  quickPromptHeading: {
    color: "#81758F",
    fontSize: 8,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 10,
  },
  quickPrompts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  quickPrompt: {
    borderWidth: 1,
    borderColor: "#49375F",
    backgroundColor: "#211A30",
    paddingHorizontal: 11,
    paddingVertical: 9,
    borderRadius: 9,
  },
  quickPromptText: {
    color: "#C4B5FD",
    fontSize: 10,
    fontWeight: "600",
  },

  // Input
  inputSection: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: Platform.OS === "ios" ? 18 : 70,
    borderTopWidth: 1,
    borderTopColor: "#30263D",
    backgroundColor: "#181321",
  },
  inputBox: {
    minHeight: 50,
    backgroundColor: "#211A30",
    borderWidth: 1,
    borderColor: "#49375F",
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 11,
  },
  textInput: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 12,
    maxHeight: 90,
    paddingVertical: 11,
  },
  sendButton: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: "#7654D6",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
  disabledSendButton: {
    backgroundColor: "#49375F",
  },
  inputHint: {
    color: "#81758F",
    fontSize: 9,
    marginTop: 9,
    textAlign: "center",
  },
});
