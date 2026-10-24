import { ChatInput } from "@/components/chat-input";
import MessageElement from "@/components/message-element";
import useChat from "@/lib/hooks/useChat";
import { getModels } from "@/lib/services/models.service";
import { useQuery } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { KeyboardAvoidingView, Text, View } from "react-native";
import { ScrollView } from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [inputValue, setInputValue] = useState("");
  const { messages, isGenerating, setModel, abortQuery, handleQuery } = useChat();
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
    } else if (models && models.length >= 1) {
      setModel(models[0])
    }
  }, [models]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-background">
        <Text className="text-white">Loading....</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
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
        <ScrollView className="flex-1 px-4 py-2">
          {messages.map((message) => (
            <MessageElement key={message.id} message={message} />
          ))}
        </ScrollView>

        <ChatInput
          value={inputValue}
          isGenerating={isGenerating}
          onAbort={abortQuery}
          onChangeText={setInputValue}
          onSubmit={(text) => {
            setInputValue("");
            handleQuery(text)
          }}
        />
      </KeyboardAvoidingView>
    </View>
  );
}


