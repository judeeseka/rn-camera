import { Redirect, Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useFirstTimeOpen } from "@/hooks/use-first-time-open";
import { Ionicons } from "@expo/vector-icons";
import { Platform } from "react-native";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  const { isFirstTime, isLoading } = useFirstTimeOpen();

  if (isLoading) return <></>;

  if (isFirstTime) return <Redirect href="/onboarding" />;

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) =>
            Platform.OS === "ios" ? (
              <IconSymbol size={28} name="camera" color={color} />
            ) : (
              <Ionicons name="camera" size={20} color={color} />
            ),
        }}
      />
    </Tabs>
  );
}
