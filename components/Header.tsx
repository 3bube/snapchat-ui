import { AddTeamIcon, SearchCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const AVATAR = require("@/assets/bitmojis/bitmoji1.jpeg");

const Header = () => {
  const colorScheme = useColorScheme();
  const iconColor = Colors[colorScheme ?? "light"].icon;

  return (
    <View style={styles.container}>
      <Image source={AVATAR} style={styles.avatar} contentFit="cover" />
      <View style={styles.actions}>
        <TouchableOpacity>
          <HugeiconsIcon icon={AddTeamIcon} size={26} color={iconColor} />
        </TouchableOpacity>
        <TouchableOpacity>
          <HugeiconsIcon icon={SearchCircleIcon} size={26} color={iconColor} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "transparent",
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
  },
});

export default Header;
