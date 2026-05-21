import { CameraMode } from "expo-camera";
import { Link } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import IconButton from "./icon-button";
import { ThemedText } from "./themed-text";

interface BottomRowToolsProps {
  cameraMode: CameraMode;
  setCameraMode: React.Dispatch<React.SetStateAction<CameraMode>>;
}

const BottomRowTools = ({ cameraMode, setCameraMode }: BottomRowToolsProps) => {
  return (
    <View style={[styles.directionRowItemsCenter, styles.bottomContainer]}>
      <Link href={"/media-library"} asChild>
        <IconButton
          androidName="library"
          iosName="photo.stack"
          onPress={() => {}}
        />
      </Link>

      <View style={[styles.directionRowItemsCenter]}>
        <TouchableOpacity onPress={() => setCameraMode("picture")}>
          <ThemedText
            style={{
              fontWeight: cameraMode === "picture" ? "bold" : "100",
            }}
          >
            Snap
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setCameraMode("video")}>
          <ThemedText
            style={{
              fontWeight: cameraMode === "video" ? "bold" : "100",
            }}
          >
            Video
          </ThemedText>
        </TouchableOpacity>
      </View>

      <IconButton androidName="add" iosName="magnifyingglass" />
    </View>
  );
};

export default BottomRowTools;

const styles = StyleSheet.create({
  directionRowItemsCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  bottomContainer: {
    width: "100%",
    justifyContent: "space-between",
    position: "absolute",
    alignSelf: "center",
    bottom: 6,
  },
});
