import { View } from "react-native";
import { Stack } from "expo-router";
import { Text } from "@/components/ui/text";

export default function HomeScreen() {
  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: "Home",
        }}
      />
      <View className="flex-1 items-center justify-center bg-black">
        <Text className="text-white">Home Screen</Text>
      </View>
    </>
  );
}
