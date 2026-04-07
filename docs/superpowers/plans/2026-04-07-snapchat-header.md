# Snapchat Header Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement a Snapchat-styled transparent header with a bitmoji avatar on the left and add-friend + search icons on the right.

**Architecture:** Single self-contained component `components/Header.tsx`. Uses `expo-image` for the circular avatar and `@hugeicons/react-native` for icons — both already in the project. No props needed; static for now.

**Tech Stack:** React Native, expo-image, @hugeicons/react-native, @hugeicons/core-free-icons, theme constants

---

### Task 1: Implement Header component

**Files:**
- Modify: `components/Header.tsx`

- [ ] **Step 1: Replace the empty shell with the full implementation**

Open `components/Header.tsx` and replace its contents with:

```tsx
import { AddTeamIcon, SearchCircleIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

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
```

- [ ] **Step 2: Verify the app renders without errors**

Run the app:
```bash
cd /Users/mac/Desktop/snapchat-ui
npx expo start --ios
```

Expected: Header appears at the top of all screens with the bitmoji avatar on the left and two icons on the right. No red error screen.

- [ ] **Step 3: Commit**

```bash
git add components/Header.tsx
git commit -m "feat: add snapchat-style header with bitmoji avatar and action icons"
```
