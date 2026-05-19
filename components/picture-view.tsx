import { Image } from "expo-image";
import { saveToLibraryAsync } from "expo-media-library";
import { shareAsync } from "expo-sharing";
import React from "react";
import { Alert, View } from "react-native";
import IconButton from "./icon-button";

interface PictureViewProps {
  picture: string;
  setPicture: React.Dispatch<React.SetStateAction<string>>;
}

const PictureView = ({ picture, setPicture }: PictureViewProps) => {
  return (
    <View>
      <View
        style={{
          position: "absolute",
          right: 6,
          zIndex: 1,
          paddingTop: 50,
          gap: 16,
        }}
      >
        <IconButton
          iosName="arrow.down"
          androidName="save"
          onPress={async () => {
            await saveToLibraryAsync(picture);
            Alert.alert("Picture saved!!!");
          }}
        />

        <IconButton
          iosName="square.and.arrow.up"
          androidName="share"
          onPress={async () => {
            await shareAsync(picture);
          }}
        />
      </View>

      <View
        style={{
          position: "absolute",
          zIndex: 1,
          paddingTop: 50,
          left: 6,
        }}
      >
        <IconButton
          iosName="xmark"
          androidName="close"
          onPress={() => setPicture("")}
        />
      </View>
      <Image
        source={picture}
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </View>
  );
};

export default PictureView;
