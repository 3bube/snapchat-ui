import {
  CameraIcon,
  MessageSquare,
  PlayIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import React, { useRef, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import PagerView from "react-native-pager-view";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

import Header from "@/components/Header";
import CameraScreen from "./camera";
import ChatScreen from "./chat";
import StoriesScreen from "./index";

const iconMap = {
  message: MessageSquare,
  camera: CameraIcon,
  stories: PlayIcon,
};

const screens = [
  {
    name: "Explore",
    component: ChatScreen,
    icon: "message",
  },
  { name: "Camera", component: CameraScreen, icon: "camera" },
  { name: "Home", component: StoriesScreen, icon: "stories" },
];

export default function TabLayout() {
  const colorScheme = useColorScheme();
  const insets = useSafeAreaInsets();
  const pagerRef = useRef<PagerView>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const tintColor = Colors[colorScheme ?? "light"].tint;
  const tabBarBackgroundColor =
    Colors[colorScheme ?? "light"].tabBackgroundColor;

  const handlePageSelected = (e: any) => {
    setCurrentPage(e.nativeEvent.position);
  };

  const handleTabPress = (index: number) => {
    pagerRef.current?.setPage(index);
    setCurrentPage(index);
  };

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      <PagerView
        ref={pagerRef}
        style={styles.pagerView}
        initialPage={1}
        onPageSelected={handlePageSelected}
      >
        {screens.map((screen, index) => (
          <View key={index} style={styles.page}>
            <screen.component />
          </View>
        ))}
      </PagerView>

      {/* Tab Bar */}
      <View
        style={[
          styles.tabBar,
          {
            backgroundColor: "transparent",
            paddingBottom: insets.bottom,
          },
        ]}
      >
        {screens.map((screen, index) => (
          <Pressable
            key={index}
            style={styles.tabButton}
            onPress={() => handleTabPress(index)}
          >
            <HugeiconsIcon
              icon={iconMap[screen.icon as keyof typeof iconMap]}
              size={28}
              color={
                currentPage === index
                  ? "#FFD700"
                  : Colors[colorScheme ?? "light"].tabIconDefault
              }
            />
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "transparent",
  },
  pagerView: {
    flex: 1,
  },
  page: {
    flex: 1,
  },
  tabBar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingTop: 8,
    borderTopColor: "#ccc",
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
  },
});
