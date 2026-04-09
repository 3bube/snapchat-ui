import {
  Camera01Icon,
  ChatEdit01Icon,
  FireIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { useRouter } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  ImageSourcePropType,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type SnapStatus = "received" | "sent" | "opened" | "pending";

interface ChatItem {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  status: SnapStatus;
  time: string;
  streaks?: number;
  isStory?: boolean;
  unread?: boolean;
}

const CHATS: ChatItem[] = [
  {
    id: "1",
    name: "Sarah K.",
    avatar: require("@/assets/bitmojis/bitmoji2.jpeg"),
    status: "received",
    time: "now",
    streaks: 47,
    unread: true,
  },
  {
    id: "2",
    name: "Jake M.",
    avatar: require("@/assets/bitmojis/bitmoji3.jpeg"),
    status: "opened",
    time: "1m",
    streaks: 132,
  },
  {
    id: "3",
    name: "Mia L.",
    avatar: require("@/assets/bitmojis/bitmoji4.jpeg"),
    status: "sent",
    time: "5m",
    streaks: 8,
    unread: true,
  },
  {
    id: "4",
    name: "Chris P.",
    avatar: require("@/assets/bitmojis/bitmoji5.jpeg"),
    status: "pending",
    time: "12m",
    streaks: 21,
  },
  {
    id: "5",
    name: "Ava T.",
    avatar: require("@/assets/bitmojis/bitmoji6.jpeg"),
    status: "received",
    time: "1h",
    streaks: 305,
    unread: true,
  },
  {
    id: "6",
    name: "Liam R.",
    avatar: require("@/assets/bitmojis/bitmoji1.jpeg"),
    status: "opened",
    time: "2h",
    streaks: 60,
  },
  {
    id: "7",
    name: "Zoe N.",
    avatar: require("@/assets/bitmojis/bitmoji2.jpeg"),
    status: "sent",
    time: "3h",
    streaks: 14,
  },
  {
    id: "8",
    name: "Noah B.",
    avatar: require("@/assets/bitmojis/bitmoji3.jpeg"),
    status: "opened",
    time: "5h",
    streaks: 88,
  },
];

const STATUS_CONFIG: Record<
  SnapStatus,
  { color: string; label: string; filled: boolean }
> = {
  received: { color: "#C154E0", label: "Received", filled: true },
  sent:     { color: "#E53935", label: "Sent",     filled: false },
  opened:   { color: "#9E9E9E", label: "Opened",   filled: false },
  pending:  { color: "#FFD700", label: "Pending",  filled: true },
};

function SnapIndicator({ status }: { status: SnapStatus }) {
  const { color, filled } = STATUS_CONFIG[status];
  return (
    <View
      style={[
        styles.snapDot,
        filled
          ? { backgroundColor: color }
          : { borderColor: color, borderWidth: 2, backgroundColor: "transparent" },
      ]}
    />
  );
}

function ChatRow({ item, textColor, subColor }: { item: ChatItem; textColor: string; subColor: string }) {
  const config = STATUS_CONFIG[item.status];
  const router = useRouter();
  return (
    <Pressable style={styles.row} android_ripple={{ color: "rgba(0,0,0,0.06)" }} onPress={() => router.push("/conversation")}>
      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <Image source={item.avatar} style={styles.avatar} />
        <View style={styles.dotWrap}>
          <SnapIndicator status={item.status} />
        </View>
      </View>

      {/* Info */}
      <View style={styles.info}>
        <Text style={[styles.name, { color: textColor }, item.unread && styles.nameBold]}>
          {item.name}
        </Text>
        <Text style={[styles.sub, { color: subColor }]}>
          {config.label} · {item.time}
        </Text>
      </View>

      {/* Streak + camera */}
      <View style={styles.trailing}>
        {item.streaks !== undefined && item.streaks > 0 && (
          <View style={styles.streak}>
            <HugeiconsIcon icon={FireIcon} size={14} color="#FF6B00" />
            <Text style={styles.streakText}>{item.streaks}</Text>
          </View>
        )}
        <Pressable style={styles.cameraBtn} hitSlop={10}>
          <HugeiconsIcon icon={Camera01Icon} size={22} color={subColor} />
        </Pressable>
      </View>
    </Pressable>
  );
}

export default function ChatScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const isDark = colorScheme === "dark";
  const bgColor = isDark ? "#0e0e0e" : "#fff";
  const subColor = isDark ? "#888" : "#9E9E9E";
  const borderColor = isDark ? "#1e1e1e" : "#f0f0f0";
  const searchBg = isDark ? "#1a1a1a" : "#f2f2f2";

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Search bar */}
      <View style={[styles.searchBar, { backgroundColor: searchBg }]}>
        <HugeiconsIcon icon={Search01Icon} size={18} color={subColor} />
        <Text style={[styles.searchPlaceholder, { color: subColor }]}>Search</Text>
      </View>

      {/* Section header */}
      <View style={[styles.sectionHeader, { borderBottomColor: borderColor }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Friends</Text>
        <Pressable hitSlop={10}>
          <HugeiconsIcon icon={ChatEdit01Icon} size={22} color={subColor} />
        </Pressable>
      </View>

      <FlatList
        data={CHATS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatRow item={item} textColor={colors.text} subColor={subColor} />
        )}
        ItemSeparatorComponent={() => (
          <View style={[styles.separator, { backgroundColor: borderColor }]} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
  },
  searchPlaceholder: {
    fontSize: 14,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  list: {
    paddingBottom: 24,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 12,
  },
  avatarWrap: {
    position: "relative",
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  dotWrap: {
    position: "absolute",
    bottom: 0,
    right: -2,
  },
  snapDot: {
    width: 16,
    height: 16,
    borderRadius: 4,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 15,
    fontWeight: "500",
  },
  nameBold: {
    fontWeight: "700",
  },
  sub: {
    fontSize: 13,
  },
  trailing: {
    alignItems: "center",
    gap: 6,
  },
  streak: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
  streakText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#FF6B00",
  },
  cameraBtn: {
    padding: 4,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 84,
  },
});
