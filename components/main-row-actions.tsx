import { Colors } from "@/constants/theme";
import { Ionicons } from "@expo/vector-icons";
import { CameraMode } from "expo-camera";
import { Image } from "expo-image";
import { Asset, getAssetsAsync } from "expo-media-library";
import { SymbolView } from "expo-symbols";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

interface MainRowActionsProps {
  handleTakePicture: () => void;
  cameraMode: CameraMode;
  isRecording: boolean;
}

const MainRowActions = ({
  cameraMode,
  handleTakePicture,
  isRecording,
}: MainRowActionsProps) => {
  const [assets, setAssets] = useState<Asset[]>([]);

  const getAlbums = async () => {
    // const fetchedAlbums = await getAlbumsAsync();
    const albumAsset = await getAssetsAsync({
      mediaType: "photo",
      sortBy: "creationTime",
      first: 4,
    });
    setAssets(albumAsset.assets);
  };

  useEffect(() => {
    getAlbums();
  }, []);
  return (
    <View style={styles.container}>
      <FlatList
        data={assets}
        inverted
        renderItem={({ item }) => (
          <Image
            key={item.id}
            source={item.uri}
            style={{
              width: 40,
              height: 40,
              borderRadius: 5,
            }}
          />
        )}
        horizontal
        contentContainerStyle={{ gap: 6 }}
      />

      <TouchableOpacity onPress={handleTakePicture}>
        <SymbolView
          name={
            cameraMode === "picture"
              ? "circle"
              : isRecording
                ? "record.circle"
                : "circle.circle"
          }
          size={90}
          type="hierarchical"
          tintColor={isRecording ? Colors.light.snapPrimary : "white"}
          animationSpec={{
            effect: {
              type: isRecording ? "pulse" : "bounce",
            },
            repeating: isRecording,
          }}
          fallback={
            <Ionicons
              name={
                cameraMode === "picture"
                  ? "ellipse-outline"
                  : isRecording
                    ? "radio-button-on-outline"
                    : "radio-button-off-outline"
              }
              size={90}
              type="hierarchical"
              color={isRecording ? Colors.light.snapPrimary : "white"}
              animationSpec={{
                effect: {
                  type: isRecording ? "pulse" : "bounce",
                },
                repeating: isRecording,
              }}
            />
          }
        />
      </TouchableOpacity>

      <ScrollView
        horizontal
        contentContainerStyle={{ gap: 2 }}
        showsHorizontalScrollIndicator={false}
      >
        {[0, 1, 2, 3].map((item) => (
          <SymbolView
            key={item}
            name="face.dashed"
            size={40}
            type="hierarchical"
            tintColor={"white"}
            fallback={
              <Ionicons name="happy-outline" size={40} color={"white"} />
            }
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default MainRowActions;

const styles = StyleSheet.create({
  container: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    height: 100,
    bottom: 45,
  },
});
