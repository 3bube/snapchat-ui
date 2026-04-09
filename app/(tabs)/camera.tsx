import {
  CameraRotated01Icon,
  FlashIcon,
  FlashOffIcon,
  GalleryHorizontalEndIcon,
  MusicNote01Icon,
  ScissorIcon,
  SmilePlusIcon,
  Timer01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import React, { useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type FlashMode = "off" | "on" | "auto";

const SIDE_ICONS = [
  { icon: SmilePlusIcon, label: "Lenses" },
  { icon: MusicNote01Icon, label: "Music" },
  { icon: Timer01Icon, label: "Timer" },
  { icon: ScissorIcon, label: "Speed" },
];

export default function CameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<"front" | "back">("back");
  const [flash, setFlash] = useState<FlashMode>("off");
  const cameraRef = useRef<CameraView>(null);
  const insets = useSafeAreaInsets();

  const cycleFlash = () => {
    setFlash((prev) => (prev === "off" ? "on" : prev === "on" ? "auto" : "off"));
  };

  const flipCamera = () => {
    setFacing((prev) => (prev === "back" ? "front" : "back"));
  };

  const handleCapture = async () => {
    if (!cameraRef.current) return;
    try {
      await cameraRef.current.takePictureAsync({ quality: 0.85 });
    } catch (_) {}
  };

  if (!permission) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator color="#fff" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.permText}>Camera access needed</Text>
        <Pressable style={styles.permButton} onPress={requestPermission}>
          <Text style={styles.permButtonText}>Allow Camera</Text>
        </Pressable>
      </View>
    );
  }

  const FlashIconComponent = flash === "off" ? FlashOffIcon : FlashIcon;
  const flashColor = flash === "on" ? "#FFD700" : "#fff";

  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        facing={facing}
        flash={flash}
      />

      {/* Top bar */}
      <View style={[styles.topBar, { marginTop: insets.top + 4 }]}>
        <Pressable onPress={cycleFlash} style={styles.topIcon} hitSlop={10}>
          <HugeiconsIcon
            icon={FlashIconComponent}
            size={28}
            color={flashColor}
          />
          {flash === "auto" && <Text style={styles.autoLabel}>A</Text>}
        </Pressable>
      </View>

      {/* Right-side overlay icons */}
      <View style={styles.sideIcons}>
        {SIDE_ICONS.map(({ icon, label }) => (
          <Pressable key={label} style={styles.sideIconBtn} hitSlop={8}>
            <HugeiconsIcon icon={icon} size={26} color="#fff" />
            <Text style={styles.sideLabel}>{label}</Text>
          </Pressable>
        ))}
      </View>

      {/* Bottom controls */}
      <View
        style={[styles.bottomBar, { paddingBottom: insets.bottom + 16 }]}
      >
        {/* Gallery thumbnail */}
        <Pressable style={styles.galleryBtn} hitSlop={8}>
          <HugeiconsIcon
            icon={GalleryHorizontalEndIcon}
            size={32}
            color="#fff"
          />
        </Pressable>

        {/* Capture button */}
        <Pressable onPress={handleCapture} style={styles.captureOuter}>
          <View style={styles.captureInner} />
        </Pressable>

        {/* Flip camera */}
        <Pressable onPress={flipCamera} style={styles.flipBtn} hitSlop={8}>
          <HugeiconsIcon icon={CameraRotated01Icon} size={32} color="#fff" />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  centered: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  permText: {
    color: "#fff",
    fontSize: 16,
  },
  permButton: {
    backgroundColor: "#FFD700",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 24,
  },
  permButtonText: {
    color: "#000",
    fontWeight: "700",
    fontSize: 15,
  },
  topBar: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 20,
  },
  topIcon: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 20,
    padding: 8,
  },
  autoLabel: {
    color: "#FFD700",
    fontSize: 11,
    fontWeight: "700",
    marginLeft: 2,
  },
  sideIcons: {
    position: "absolute",
    right: 16,
    top: "30%",
    gap: 20,
    alignItems: "center",
  },
  sideIconBtn: {
    alignItems: "center",
    gap: 4,
  },
  sideLabel: {
    color: "#fff",
    fontSize: 10,
    fontWeight: "600",
    textShadowColor: "rgba(0,0,0,0.6)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 40,
    paddingTop: 16,
  },
  galleryBtn: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 14,
  },
  captureOuter: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  captureInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
  },
  flipBtn: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 14,
  },
});
