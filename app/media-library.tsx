import { Image } from "expo-image";
import { Asset, getAssetsAsync } from "expo-media-library";
import React, { useEffect, useState } from "react";
import { ScrollView } from "react-native";

const MediaLibrary = () => {
  const [assets, setAssets] = useState<Asset[]>([]);

  const getAlbums = async () => {
    const albumAsset = await getAssetsAsync({
      mediaType: "photo",
      sortBy: "creationTime",
    });
    setAssets(albumAsset.assets);
  };

  useEffect(() => {
    getAlbums();
  }, []);
  return (
    <>
      <ScrollView
        contentContainerStyle={{
          flexDirection: "row",
          flexWrap: "wrap",
        }}
      >
        {assets.map((photo) => (
          <Image
            key={photo.id}
            source={photo.uri}
            style={{
              width: "25%",
              height: 100,
            }}
          />
        ))}
      </ScrollView>
    </>
  );
};

export default MediaLibrary;
