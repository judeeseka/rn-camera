import { FlashMode } from "expo-camera";
import React from "react";
import { View } from "react-native";
import IconButton from "./icon-button";

interface CameraToolsProps {
  cameraZoom: number;
  cameraFlash: FlashMode;
  cameraTorch: boolean;
  setCameraZoom: React.Dispatch<React.SetStateAction<number>>;
  setCameraFlash: React.Dispatch<React.SetStateAction<FlashMode>>;
  setCameraTorch: React.Dispatch<React.SetStateAction<boolean>>;
  setCameraFacing: React.Dispatch<React.SetStateAction<"front" | "back">>;
}

const CameraTools = ({
  cameraFlash,
  cameraTorch,
  cameraZoom,
  setCameraFacing,
  setCameraFlash,
  setCameraTorch,
  setCameraZoom,
}: CameraToolsProps) => {
  return (
    <View
      style={{
        position: "absolute",
        right: 6,
        gap: 16,
        zIndex: 1,
      }}
    >
      <IconButton
        iosName={
          cameraTorch ? "flashlight.off.circle" : "flashlight.slash.circle"
        }
        androidName={cameraTorch ? "flashlight" : "flashlight-outline"}
        onPress={() => setCameraTorch((prev) => !prev)}
      />

      <IconButton
        iosName="arrow.triangle.2.circlepath.camera"
        androidName="camera-reverse"
        onPress={() =>
          setCameraFacing((prev) => (prev === "back" ? "front" : "back"))
        }
        width={25}
        height={21}
      />

      <IconButton
        iosName={cameraFlash === "on" ? "bolt.circle" : "bolt.slash.circle"}
        androidName={cameraFlash === "on" ? "flash" : "flash-off"}
        onPress={() =>
          setCameraFlash((prev) => (prev === "off" ? "on" : "off"))
        }
      />

      <IconButton
        onPress={() => {}}
        iosName="speaker"
        androidName="volume-high"
      />

      <IconButton
        onPress={() => {
          if (cameraZoom < 1) {
            setCameraZoom((prev) => prev + 0.01);
          }
        }}
        iosName="plus.magnifyingglass"
        androidName="add-circle-outline"
      />

      <IconButton
        onPress={() => {
          if (cameraZoom > 0) {
            setCameraZoom((prev) => prev - 0.01);
          }
        }}
        iosName="minus.magnifyingglass"
        androidName="remove-circle-outline"
      />
    </View>
  );
};

export default CameraTools;
