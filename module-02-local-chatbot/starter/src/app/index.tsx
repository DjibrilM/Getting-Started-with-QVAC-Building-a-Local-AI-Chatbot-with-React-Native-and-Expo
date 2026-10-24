import { getModels } from "@/lib/services/models.service";
import { useQuery } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { KeyboardAvoidingView, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const headerHeight = top + 44;

  const { data: models, isLoading } = useQuery({
    queryKey: ["models"],
    queryFn: getModels,
  });

  useEffect(() => {
    if (models && models.length < 1) {
      router.replace("/models_download");
    }
  }, [models]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-white">Loading....</Text>
      </View>
    );
  }

  return (
    <Stack.Screen
      options={{
        headerTitle: "Home",
      }}
    >
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
        className="flex-1"
      >
        <ScrollView className="flex-1 py-px-2 px-4">
          <Text className="text-center py-4 text-white">Hello world</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </Stack.Screen>
  );
}
