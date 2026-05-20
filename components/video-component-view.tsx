import { saveToLibraryAsync } from "expo-media-library";
import { shareAsync } from "expo-sharing";
import { useVideoPlayer, VideoView } from "expo-video";
import React, { useEffect, useRef, useState } from "react";
import { Alert, View } from "react-native";
import IconButton from "./icon-button";

interface VideoViewComponentProps {
  video: string;
  setVideo: React.Dispatch<React.SetStateAction<string>>;
}

const VideoComponentView = ({ video, setVideo }: VideoViewComponentProps) => {
  const videoViewRef = useRef<VideoView>(null);
  const player = useVideoPlayer(video, (player) => {
    player.loop = true;
    player.muted = true;
    player.play();
  });

  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const subscription = player.addListener("playingChange", (isPlaying) => {
      setIsPlaying(isPlaying.isPlaying);
    });

    return () => subscription.remove();
  }, [player]);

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
            await saveToLibraryAsync(video);
            Alert.alert("Video saved!!!");
          }}
        />

        <IconButton
          iosName={isPlaying ? "play" : "pause"}
          androidName={isPlaying ? "play" : "pause"}
          onPress={() => {
            if (isPlaying) {
              player.pause();
            } else {
              player.play();
            }

            setIsPlaying(!isPlaying);
          }}
        />

        <IconButton
          iosName="square.and.arrow.up"
          androidName="share"
          onPress={async () => {
            await shareAsync(video);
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
          onPress={() => setVideo("")}
        />
      </View>
      <VideoView
        ref={videoViewRef}
        style={{
          width: "100%",
          height: "100%",
        }}
        player={player}
        allowsFullscreen
        nativeControls
      />
    </View>
  );
};

export default VideoComponentView;
