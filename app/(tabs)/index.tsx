import { View } from "react-native";

import BottomRowTools from "@/components/bottom-row-tools";
import MainRowActions from "@/components/main-row-actions";
import QrCodeButton from "@/components/qr-code-button";
import { BarcodeScanningResult, CameraMode, CameraView } from "expo-camera";
import * as WebBrowser from "expo-web-browser";
import { useRef, useState } from "react";

export default function HomeScreen() {
  const cameraRef = useRef<CameraView>(null);
  const [cameraMode, setCameraMode] = useState<CameraMode>("picture");
  const [qrCodeDetected, setQrCodeDetected] = useState("");
  const [isBrowsing, setIsBrowsing] = useState(false);
  const timeoutRef = useRef<number | null>(null);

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

  return (
    <View style={{ flex: 1 }}>
      <CameraView
        ref={cameraRef}
        mode={cameraMode}
        style={{ flex: 1 }}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"],
        }}
        onBarcodeScanned={handleBarCodeScanned}
      >
        {qrCodeDetected ? (
          <QrCodeButton handleOpenQrCode={handleOpenQrCode} />
        ) : null}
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
