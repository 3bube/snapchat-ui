import { Add01Icon, Compass01Icon, PlayIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import React from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { useColorScheme } from "@/hooks/use-color-scheme";

const { width } = Dimensions.get("window");
const DISCOVER_CARD_WIDTH = (width - 48) / 2;

// ── Data ──────────────────────────────────────────────────────────────────────

interface StoryUser {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  hasNew: boolean;
  ringColor?: string;
}

interface FollowingItem {
  id: string;
  name: string;
  avatar: ImageSourcePropType;
  preview: ImageSourcePropType;
  time: string;
}

interface DiscoverItem {
  id: string;
  title: string;
  publisher: string;
  cover: ImageSourcePropType;
  tag: string;
  tagColor: string;
}

const STORIES: StoryUser[] = [
  { id: "1", name: "Sarah K.",  avatar: require("@/assets/bitmojis/bitmoji2.jpeg"), hasNew: true,  ringColor: "#C154E0" },
  { id: "2", name: "Jake M.",   avatar: require("@/assets/bitmojis/bitmoji3.jpeg"), hasNew: true,  ringColor: "#E53935" },
  { id: "3", name: "Mia L.",    avatar: require("@/assets/bitmojis/bitmoji4.jpeg"), hasNew: false },
  { id: "4", name: "Chris P.",  avatar: require("@/assets/bitmojis/bitmoji5.jpeg"), hasNew: true,  ringColor: "#FFD700" },
  { id: "5", name: "Ava T.",    avatar: require("@/assets/bitmojis/bitmoji6.jpeg"), hasNew: true,  ringColor: "#C154E0" },
  { id: "6", name: "Liam R.",   avatar: require("@/assets/bitmojis/bitmoji1.jpeg"), hasNew: false },
];

const FOLLOWING: FollowingItem[] = [
  { id: "1", name: "Sarah K.",  avatar: require("@/assets/bitmojis/bitmoji2.jpeg"), preview: require("@/assets/bitmojis/bitmoji2.jpeg"), time: "2m ago" },
  { id: "2", name: "Jake M.",   avatar: require("@/assets/bitmojis/bitmoji3.jpeg"), preview: require("@/assets/bitmojis/bitmoji3.jpeg"), time: "14m ago" },
  { id: "3", name: "Mia L.",    avatar: require("@/assets/bitmojis/bitmoji4.jpeg"), preview: require("@/assets/bitmojis/bitmoji4.jpeg"), time: "1h ago" },
  { id: "4", name: "Chris P.",  avatar: require("@/assets/bitmojis/bitmoji5.jpeg"), preview: require("@/assets/bitmojis/bitmoji5.jpeg"), time: "3h ago" },
];

const DISCOVER: DiscoverItem[] = [
  { id: "1", title: "Top Hits This Week",    publisher: "Music Daily",  cover: require("@/assets/bitmojis/bitmoji1.jpeg"), tag: "Music",   tagColor: "#C154E0" },
  { id: "2", title: "Around the World",      publisher: "Travel Now",   cover: require("@/assets/bitmojis/bitmoji2.jpeg"), tag: "Travel",  tagColor: "#E53935" },
  { id: "3", title: "Best Anime of 2025",    publisher: "Otaku Zone",   cover: require("@/assets/bitmojis/bitmoji3.jpeg"), tag: "Anime",   tagColor: "#FF6B00" },
  { id: "4", title: "Street Food Culture",   publisher: "Foodie Lens",  cover: require("@/assets/bitmojis/bitmoji4.jpeg"), tag: "Food",    tagColor: "#00C853" },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function SectionHeader({ title, icon, iconColor }: { title: string; icon: any; iconColor: string }) {
  return (
    <View style={styles.sectionHeader}>
      <HugeiconsIcon icon={icon} size={18} color={iconColor} />
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}

function MyStoryButton({ subColor }: { subColor: string }) {
  return (
    <Pressable style={styles.storyItem}>
      <View style={styles.myStoryRing}>
        <View style={styles.myStoryInner}>
          <HugeiconsIcon icon={Add01Icon} size={22} color="#fff" />
        </View>
      </View>
      <Text style={[styles.storyName, { color: subColor }]} numberOfLines={1}>My Story</Text>
    </Pressable>
  );
}

function StoryBubble({ user, subColor }: { user: StoryUser; subColor: string }) {
  return (
    <Pressable style={styles.storyItem}>
      <View
        style={[
          styles.storyRingOuter,
          user.hasNew
            ? { borderColor: user.ringColor ?? "#C154E0" }
            : styles.storyRingViewed,
        ]}
      >
        <Image source={user.avatar} style={styles.storyAvatar} />
      </View>
      <Text style={[styles.storyName, { color: subColor }]} numberOfLines={1}>
        {user.name}
      </Text>
    </Pressable>
  );
}

function FollowingCard({ item }: { item: FollowingItem }) {
  return (
    <Pressable style={styles.followingCard}>
      <Image source={item.preview} style={styles.followingPreview} />
      <View style={styles.followingOverlay}>
        <Image source={item.avatar} style={styles.followingAvatar} />
        <View style={styles.followingMeta}>
          <Text style={styles.followingName}>{item.name}</Text>
          <Text style={styles.followingTime}>{item.time}</Text>
        </View>
        <View style={styles.playBtn}>
          <HugeiconsIcon icon={PlayIcon} size={14} color="#fff" />
        </View>
      </View>
    </Pressable>
  );
}

function DiscoverCard({ item }: { item: DiscoverItem }) {
  return (
    <Pressable style={[styles.discoverCard, { width: DISCOVER_CARD_WIDTH }]}>
      <Image source={item.cover} style={styles.discoverCover} />
      <View style={styles.discoverOverlay}>
        <View style={[styles.discoverTag, { backgroundColor: item.tagColor }]}>
          <Text style={styles.discoverTagText}>{item.tag}</Text>
        </View>
        <Text style={styles.discoverTitle} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.discoverPublisher}>{item.publisher}</Text>
      </View>
    </Pressable>
  );
}

// ── Screen ────────────────────────────────────────────────────────────────────

export default function StoriesScreen() {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";
  const bgColor = isDark ? "#0e0e0e" : "#fff";
  const subColor = isDark ? "#888" : "#9E9E9E";
  const borderColor = isDark ? "#1e1e1e" : "#f0f0f0";

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: bgColor }]}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* ── Friends Stories ── */}
      <SectionHeader title="Friends" icon={Add01Icon} iconColor="#C154E0" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.storiesRow}
      >
        <MyStoryButton subColor={subColor} />
        {STORIES.map((user) => (
          <StoryBubble key={user.id} user={user} subColor={subColor} />
        ))}
      </ScrollView>

      <View style={[styles.divider, { backgroundColor: borderColor }]} />

      {/* ── Following ── */}
      <SectionHeader title="Following" icon={Compass01Icon} iconColor="#E53935" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.followingRow}
      >
        {FOLLOWING.map((item) => (
          <FollowingCard key={item.id} item={item} />
        ))}
      </ScrollView>

      <View style={[styles.divider, { backgroundColor: borderColor }]} />

      {/* ── Discover ── */}
      <SectionHeader title="Discover" icon={Compass01Icon} iconColor="#FF6B00" />
      <View style={styles.discoverGrid}>
        {DISCOVER.map((item) => (
          <DiscoverCard key={item.id} item={item} />
        ))}
      </View>
    </ScrollView>
  );
}

// ── Styles ────────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingBottom: 32 },

  // Section header
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 10,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#9E9E9E",
    textTransform: "uppercase",
    letterSpacing: 0.6,
  },
  divider: {
    height: 6,
    marginVertical: 4,
  },

  // Stories row
  storiesRow: {
    paddingHorizontal: 12,
    gap: 4,
  },
  storyItem: {
    alignItems: "center",
    width: 72,
    gap: 6,
    paddingVertical: 4,
  },

  // My Story button
  myStoryRing: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#C154E0",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  myStoryInner: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#C154E0",
    alignItems: "center",
    justifyContent: "center",
  },

  // Story bubble
  storyRingOuter: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  storyRingViewed: {
    borderColor: "#ccc",
  },
  storyAvatar: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  storyName: {
    fontSize: 11,
    fontWeight: "500",
    textAlign: "center",
    width: "100%",
  },

  // Following
  followingRow: {
    paddingHorizontal: 16,
    gap: 12,
  },
  followingCard: {
    width: 140,
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#111",
  },
  followingPreview: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  followingOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 6,
    backgroundColor: "rgba(0,0,0,0.45)",
  },
  followingAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: "#fff",
  },
  followingMeta: {
    flex: 1,
  },
  followingName: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  followingTime: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 10,
  },
  playBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },

  // Discover grid
  discoverGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 16,
    gap: 12,
  },
  discoverCard: {
    height: 200,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: "#111",
  },
  discoverCover: {
    ...StyleSheet.absoluteFillObject,
    width: undefined,
    height: undefined,
  },
  discoverOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: "rgba(0,0,0,0.5)",
    gap: 4,
  },
  discoverTag: {
    alignSelf: "flex-start",
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  discoverTagText: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  discoverTitle: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
    lineHeight: 17,
  },
  discoverPublisher: {
    color: "rgba(255,255,255,0.65)",
    fontSize: 11,
  },
});
