# Snapchat-style Header — Design Spec

**Date:** 2026-04-07

## Overview

A simple, Snapchat-styled global header rendered above the PagerView in `app/(tabs)/_layout.tsx`. Transparent background, no border.

## Layout

Single row, three zones:

```
[ Avatar ]       [ AddFriend ] [ Search ]
  left               right (spaced)
```

- Height: ~52px
- Horizontal padding: 16px
- Background: transparent

## Elements

### Avatar (left)
- Circular image, diameter 38px, border-radius 19
- Source: `assets/bitmojis/bitmoji1.jpeg`
- Rendered with `expo-image` (already a project dependency)
- No border or shadow

### Icons (right)
- Library: `@hugeicons/core-free-icons` + `@hugeicons/react-native` (same as tab bar)
- **Add Friend:** `UserAdd01Icon` or closest equivalent
- **Search:** `Search01Icon`
- Size: 26
- Color: `Colors[colorScheme].icon` from `constants/theme.ts`
- Gap between icons: 16px

## Component API

```tsx
<Header />
```

No props — self-contained, static for now.

## Files Changed

- `components/Header.tsx` — full implementation (currently empty shell)

## Out of Scope

- Tap handlers / navigation
- Dynamic avatar (user profile data)
- Badge counts on icons
