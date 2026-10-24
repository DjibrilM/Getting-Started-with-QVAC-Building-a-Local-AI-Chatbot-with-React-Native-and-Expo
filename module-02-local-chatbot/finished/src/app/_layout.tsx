import "../global.css";

import { NAV_THEME } from "@/lib/theme";
import { PortalHost } from "@rn-primitives/portal";
import { Stack, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { colorScheme } from "nativewind";

const queryClient = new QueryClient();

// Ensure NativeWind uses dark mode
colorScheme.set("dark");

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: "#000000" }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={NAV_THEME.dark}>
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: "#1a1a1a" },
              headerTintColor: "#fff",
              contentStyle: { backgroundColor: "#000000" },
            }}
          />
          <PortalHost />
          <StatusBar style="light" />
        </ThemeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
