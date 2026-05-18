import { View } from "react-native";

import BottomRowTools from "@/components/bottom-row-tools";
import MainRowActions from "@/components/main-row-actions";
import { CameraMode, CameraView } from "expo-camera";
import { useRef, useState } from "react";

export default function HomeScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("picture");

  return (
    <View style={{ flex: 1 }}>
      <CameraView ref={cameraRef} mode={cameraMode} style={{ flex: 1 }}>
        <MainRowActions
          cameraMode={cameraMode}
          handleTakePicture={() => {}}
          isRecording={false}
        />
        <BottomRowTools cameraMode={cameraMode} setCameraMode={setCameraMode} />
      </CameraView>
    </View>
  );
}
