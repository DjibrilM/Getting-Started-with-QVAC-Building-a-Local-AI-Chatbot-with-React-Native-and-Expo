import { Text } from "@/components/ui/text";
import { Stack } from "expo-router";
import { KeyboardAvoidingView } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { top } = useSafeAreaInsets();
  const headerHeight = top + 44;
  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: "Home",
        }}
      />
      <KeyboardAvoidingView
        behavior="padding"
        keyboardVerticalOffset={headerHeight}
        className="flex-1"
      >
        <ScrollView className="flex-1 py-px-2 px-4">
          <Text className="text-center py-4 text-white">Hello world</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </>
  );
}
