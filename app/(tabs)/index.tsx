import { View } from "react-native";

import BottomRowTools from "@/components/bottom-row-tools";
import CameraTools from "@/components/camera-tools";
import MainRowActions from "@/components/main-row-actions";
import PictureView from "@/components/picture-view";
import QrCodeButton from "@/components/qr-code-button";
import VideoComponentView from "@/components/video-component-view";
import {
  BarcodeScanningResult,
  CameraMode,
  CameraView,
  FlashMode,
} from "expo-camera";
import * as WebBrowser from "expo-web-browser";
import { useRef, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("picture");
  const [qrCodeDetected, setQrCodeDetected] = useState("");
  const [isBrowsing, setIsBrowsing] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  // camera tools state
  const [cameraZoom, setCameraZoom] = useState(0);
  const [cameraTorch, setCameraTorch] = useState(false);
  const [cameraFlash, setCameraFlash] = useState<FlashMode>("off");
  const [cameraFacing, setCameraFacing] = useState<"front" | "back">("back");

  const [picture, setPicture] = useState("");
  const [video, setVideo] = useState("");
  const [isRecording, setIsRecording] = useState(false);

  const handleTakePicture = async () => {
    const response = await cameraRef.current?.takePictureAsync();

    setPicture(response?.uri as string);
  };

  const toggleRecord = async () => {
    if (isRecording) {
      cameraRef.current?.stopRecording();
      setIsRecording(false);
    } else {
      setIsRecording(true);
      const response = await cameraRef.current?.recordAsync();
      setVideo(response?.uri as string);
    }
  };

  const handleOpenQrCode = async () => {
    setIsBrowsing(true);

    const browserResult = await WebBrowser.openBrowserAsync(qrCodeDetected, {
      presentationStyle: WebBrowser.WebBrowserPresentationStyle.FORM_SHEET,
    });

    if (browserResult.type === "cancel") {
      setIsBrowsing(false);
    }
  };

  const handleBarCodeScanned = (scanningResult: BarcodeScanningResult) => {
    if (scanningResult.data) {
      setQrCodeDetected(scanningResult.data);

      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        setQrCodeDetected("");
      }, 1000);
    }
  };

  if (isBrowsing) return <></>;

  if (picture) return <PictureView picture={picture} setPicture={setPicture} />;

  if (video) return <VideoComponentView video={video} setVideo={setVideo} />;

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        mode={cameraMode}
        zoom={cameraZoom}
        flash={cameraFlash}
        enableTorch={cameraTorch}
        facing={cameraFacing}
        style={{ flex: 1 }}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={handleBarCodeScanned}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <View style={{ flex: 1 }}>
            {qrCodeDetected ? (
              <QrCodeButton handleOpenQrCode={handleOpenQrCode} />
            ) : null}
            <CameraTools
              cameraFlash={cameraFlash}
              cameraTorch={cameraTorch}
              cameraZoom={cameraZoom}
              setCameraFacing={setCameraFacing}
              setCameraFlash={setCameraFlash}
              setCameraTorch={setCameraTorch}
              setCameraZoom={setCameraZoom}
            />
            <MainRowActions
              cameraMode={cameraMode}
              handleTakePicture={
                cameraMode === "picture" ? handleTakePicture : toggleRecord
              }
              isRecording={isRecording}
            />
            <BottomRowTools
              cameraMode={cameraMode}
              setCameraMode={setCameraMode}
            />
          </View>
        </SafeAreaView>
      </CameraView>
    </View>
  );
}
