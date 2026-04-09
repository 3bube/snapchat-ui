import { Search01Icon, UserAdd01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import React from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const Header = () => {
  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme ?? "light"].text;
  const bgColor = Colors[colorScheme ?? "light"].background;

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      {/* Profile Avatar */}
      <Pressable style={styles.avatarWrapper}>
        <Image
          source={require("@/assets/bitmojis/bitmoji1.jpeg")}
          style={styles.avatar}
        />
      </Pressable>

      {/* Right Actions */}
      <View style={styles.actions}>
        <Pressable style={styles.iconButton} hitSlop={8}>
          <HugeiconsIcon icon={Search01Icon} size={26} color={iconColor} />
        </Pressable>
        <Pressable style={styles.iconButton} hitSlop={8}>
          <HugeiconsIcon icon={UserAdd01Icon} size={26} color={iconColor} />
        </Pressable>
      </View>
    </View>
  );
};

export default Header;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  avatarWrapper: {
    borderRadius: 22,
    overflow: "hidden",
    width: 44,
    height: 44,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconButton: {
    padding: 6,
  },
});
