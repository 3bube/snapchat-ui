import {
  Add01Icon,
  ArrowLeft01Icon,
  CallIcon,
  Camera01Icon,
  SmileIcon,
  Video01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import React, { useRef, useState } from "react";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type MessageType = "text" | "snap";

interface Message {
  id: string;
  text?: string;
  type: MessageType;
  fromMe: boolean;
  time: string;
  read?: boolean;
}

const INITIAL_MESSAGES: Message[] = [
  { id: "1",  type: "text", text: "hey!! 👋",                        fromMe: false, time: "Mon 9:01 AM" },
  { id: "2",  type: "text", text: "omg hi!! what are you up to?",    fromMe: true,  time: "Mon 9:02 AM", read: true },
  { id: "3",  type: "snap",                                           fromMe: false, time: "Mon 9:03 AM" },
  { id: "4",  type: "text", text: "lol sent you a snap 👀",           fromMe: false, time: "Mon 9:03 AM" },
  { id: "5",  type: "text", text: "just opened it 😭 so funny",       fromMe: true,  time: "Mon 9:05 AM", read: true },
  { id: "6",  type: "text", text: "are you coming tonight?",          fromMe: false, time: "Mon 9:10 AM" },
  { id: "7",  type: "text", text: "yeah for sure! what time?",        fromMe: true,  time: "Mon 9:11 AM", read: true },
  { id: "8",  type: "text", text: "like 8ish",                        fromMe: false, time: "Mon 9:12 AM" },
  { id: "9",  type: "snap",                                           fromMe: true,  time: "Mon 9:14 AM", read: true },
  { id: "10", type: "text", text: "perfect see you then! 🔥",         fromMe: false, time: "Mon 9:15 AM" },
];

function TimestampDivider({ label }: { label: string }) {
  return (
    <View style={styles.divider}>
      <Text style={styles.dividerText}>{label}</Text>
    </View>
  );
}

function SnapBubble({ fromMe }: { fromMe: boolean }) {
  const snapColor = fromMe ? "#E53935" : "#C154E0";
  return (
    <View style={[styles.snapBubble, { borderColor: snapColor, alignSelf: fromMe ? "flex-end" : "flex-start" }]}>
      <HugeiconsIcon icon={Camera01Icon} size={18} color={snapColor} />
      <Text style={[styles.snapBubbleText, { color: snapColor }]}>
        {fromMe ? "Snap Sent" : "New Snap"}
      </Text>
    </View>
  );
}

function Bubble({
  msg,
  bubbleBg,
  myBubbleBg,
  textColor,
  subColor,
}: {
  msg: Message;
  bubbleBg: string;
  myBubbleBg: string;
  textColor: string;
  subColor: string;
}) {
  const isMe = msg.fromMe;

  if (msg.type === "snap") {
    return <SnapBubble fromMe={isMe} />;
  }

  return (
    <View style={[styles.bubbleWrap, isMe ? styles.bubbleWrapMe : styles.bubbleWrapThem]}>
      <View style={[styles.bubble, { backgroundColor: isMe ? myBubbleBg : bubbleBg }]}>
        <Text style={[styles.bubbleText, { color: isMe ? "#fff" : textColor }]}>
          {msg.text}
        </Text>
      </View>
      {isMe && msg.read && (
        <Text style={[styles.readReceipt, { color: subColor }]}>Read</Text>
      )}
    </View>
  );
}

export default function ConversationScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const colors = Colors[colorScheme ?? "light"];
  const insets = useSafeAreaInsets();

  const bgColor     = isDark ? "#0e0e0e" : "#fff";
  const headerBg    = isDark ? "#111"    : "#fff";
  const borderColor = isDark ? "#1e1e1e" : "#eee";
  const subColor    = isDark ? "#888"    : "#9E9E9E";
  const bubbleBg    = isDark ? "#1e1e1e" : "#f2f2f2";
  const myBubbleBg  = "#C154E0";
  const inputBg     = isDark ? "#1a1a1a" : "#f2f2f2";

  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [text, setText] = useState("");
  const listRef = useRef<FlatList>(null);

  const sendMessage = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessages((prev) => [
      ...prev,
      { id: String(Date.now()), type: "text", text: trimmed, fromMe: true, time, read: false },
    ]);
    setText("");
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 80);
  };

  return (
    <KeyboardAvoidingView
      style={[styles.root, { backgroundColor: bgColor }]}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View
        style={[
          styles.header,
          { backgroundColor: headerBg, borderBottomColor: borderColor, paddingTop: insets.top + 4 },
        ]}
      >
        <Pressable style={styles.backBtn} hitSlop={10}>
          <HugeiconsIcon icon={ArrowLeft01Icon} size={24} color={colors.text} />
        </Pressable>

        <Pressable style={styles.headerCenter}>
          <Image
            source={require("@/assets/bitmojis/bitmoji2.jpeg")}
            style={styles.headerAvatar}
          />
          <View>
            <Text style={[styles.headerName, { color: colors.text }]}>Sarah K.</Text>
            <Text style={[styles.headerSub, { color: subColor }]}>🔥 47 day streak</Text>
          </View>
        </Pressable>

        <View style={styles.headerActions}>
          <Pressable hitSlop={10} style={styles.headerIcon}>
            <HugeiconsIcon icon={CallIcon} size={22} color={colors.text} />
          </Pressable>
          <Pressable hitSlop={10} style={styles.headerIcon}>
            <HugeiconsIcon icon={Video01Icon} size={22} color={colors.text} />
          </Pressable>
        </View>
      </View>

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={<TimestampDivider label="Monday" />}
        renderItem={({ item, index }) => {
          const prevMsg = messages[index - 1];
          const showTime =
            !prevMsg || prevMsg.fromMe !== item.fromMe || item.time !== prevMsg.time;
          return (
            <View style={[styles.msgRow, item.fromMe ? styles.msgRowMe : styles.msgRowThem]}>
              {!item.fromMe && (
                <Image
                  source={require("@/assets/bitmojis/bitmoji2.jpeg")}
                  style={styles.msgAvatar}
                />
              )}
              <View style={styles.msgContent}>
                {showTime && (
                  <Text style={[styles.msgTime, { color: subColor, alignSelf: item.fromMe ? "flex-end" : "flex-start" }]}>
                    {item.time}
                  </Text>
                )}
                <Bubble
                  msg={item}
                  bubbleBg={bubbleBg}
                  myBubbleBg={myBubbleBg}
                  textColor={colors.text}
                  subColor={subColor}
                />
              </View>
            </View>
          );
        }}
        onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: false })}
      />

      {/* Input bar */}
      <View
        style={[
          styles.inputBar,
          { backgroundColor: bgColor, borderTopColor: borderColor, paddingBottom: insets.bottom + 8 },
        ]}
      >
        <Pressable style={styles.inputAction} hitSlop={8}>
          <HugeiconsIcon icon={Camera01Icon} size={26} color={subColor} />
        </Pressable>

        <View style={[styles.inputWrap, { backgroundColor: inputBg }]}>
          <Pressable hitSlop={8}>
            <HugeiconsIcon icon={SmileIcon} size={22} color={subColor} />
          </Pressable>
          <TextInput
            style={[styles.input, { color: colors.text }]}
            placeholder="Send a message…"
            placeholderTextColor={subColor}
            value={text}
            onChangeText={setText}
            onSubmitEditing={sendMessage}
            returnKeyType="send"
            multiline
          />
          <Pressable hitSlop={8}>
            <HugeiconsIcon icon={Add01Icon} size={22} color={subColor} />
          </Pressable>
        </View>

        <Pressable
          style={[styles.sendBtn, { backgroundColor: myBubbleBg, opacity: text.trim() ? 1 : 0.4 }]}
          onPress={sendMessage}
          disabled={!text.trim()}
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={18} color="#fff" style={{ transform: [{ rotate: "180deg" }] }} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  backBtn: {
    padding: 4,
  },
  headerCenter: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  headerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  headerName: {
    fontSize: 15,
    fontWeight: "700",
  },
  headerSub: {
    fontSize: 12,
  },
  headerActions: {
    flexDirection: "row",
    gap: 4,
  },
  headerIcon: {
    padding: 6,
  },
  messageList: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 6,
  },
  divider: {
    alignItems: "center",
    marginVertical: 12,
  },
  dividerText: {
    fontSize: 12,
    color: "#9E9E9E",
    fontWeight: "600",
  },
  msgRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    marginBottom: 4,
    gap: 6,
  },
  msgRowMe: {
    justifyContent: "flex-end",
  },
  msgRowThem: {
    justifyContent: "flex-start",
  },
  msgAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginBottom: 2,
  },
  msgContent: {
    maxWidth: "72%",
    gap: 2,
  },
  msgTime: {
    fontSize: 11,
    marginBottom: 2,
  },
  bubbleWrap: {
    gap: 2,
  },
  bubbleWrapMe: {
    alignItems: "flex-end",
  },
  bubbleWrapThem: {
    alignItems: "flex-start",
  },
  bubble: {
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  bubbleText: {
    fontSize: 15,
    lineHeight: 20,
  },
  readReceipt: {
    fontSize: 11,
    marginTop: 1,
  },
  snapBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 2,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  snapBubbleText: {
    fontWeight: "700",
    fontSize: 13,
  },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    gap: 8,
  },
  inputAction: {
    paddingBottom: 6,
  },
  inputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 24,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    maxHeight: 100,
    paddingTop: 0,
    paddingBottom: 0,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
});
