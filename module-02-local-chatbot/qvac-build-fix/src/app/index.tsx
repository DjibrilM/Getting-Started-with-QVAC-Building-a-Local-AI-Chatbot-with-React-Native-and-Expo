import { ChatInput } from "@/components/chat-input";
import MessageElement from "@/components/message-element";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Text } from "@/components/ui/text";
import { DUMMY_MESSAGES, isExpoGo } from "@/lib/constant";
import useChat from "@/lib/hooks/useChat";
import { getModels } from "@/lib/services/models.service";
import { ModelElementType } from "@/lib/types/shared";
import { useQuery } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [inputValue, setInputValue] = useState("");
  const scrollViewRef = useRef<ScrollView>(null);
  const { setModel, model, handleQuery, messages, isGenerating, cancelStream } =
    useChat();

  const router = useRouter();
  const { top } = useSafeAreaInsets();
  const headerHeight = top + 44;

  const { data: models, isLoading } = useQuery({
    queryKey: ["models"],
    queryFn: getModels,
  });

  useEffect(() => {
    if (models && models.length > 0 && !model) {
      setModel(models[0] as ModelElementType);
    }
  }, [models, model, setModel]);

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        scrollViewRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const displayMessages = messages.length > 0 ? messages : DUMMY_MESSAGES;

  const onSend = () => {
    if (inputValue.trim().length > 0) {
      const query = inputValue;
      setInputValue("");
      handleQuery({ query });
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerTitle: model ? model.name : "QVAC Chat",
          headerTitleStyle: { fontSize: 16 },
          headerRight: () => (
            <Pressable
              onPress={() => router.push("/models_download")}
              className="flex-row items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 active:bg-white/20 mr-2"
            >
              <IconSymbol name="cpu" size={16} color="white" />
              <Text className="text-white text-xs font-semibold">Models</Text>
            </Pressable>
          ),
        }}
      />
      {isLoading ? (
        <View className="flex-1 w-full items-center justify-center bg-background">
          <ActivityIndicator size="large" color="#009393" />
          <Text className="mt-3 text-muted-foreground text-sm">
            Checking local models...
          </Text>
        </View>
      ) : (
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          keyboardVerticalOffset={headerHeight}
          className="flex-1 w-full bg-background"
        >
          {isExpoGo ? (
            <View className="mx-3 mt-2 p-3.5 bg-amber-500/15 border border-amber-500/30 rounded-xl">
              <View className="flex-row items-center gap-2 mb-1">
                <IconSymbol name="alert" size={18} color="#f59e0b" />
                <Text className="text-amber-400 font-bold text-sm">
                  Running in Expo Go
                </Text>
              </View>
              <Text className="text-gray-300 text-xs leading-4">
                QVAC runs on-device AI models using native C++ inference engines (BareKit) which cannot run inside the Expo Go sandbox app.
              </Text>
              <Text className="text-gray-400 text-xs mt-2 leading-4">
                To test local AI: press <Text className="font-bold text-white">s</Text> in terminal to switch to Development Build, or run:
              </Text>
              <View className="bg-black/40 rounded-lg p-2 mt-1.5 border border-white/10">
                <Text className="text-primary text-xs font-mono">
                  pnpm run ios   # or press 'i' in terminal
                </Text>
                <Text className="text-primary text-xs font-mono mt-0.5">
                  pnpm run android   # or press 'a' in terminal
                </Text>
              </View>
            </View>
          ) : (
            models && models.length === 0 && (
              <Pressable
                onPress={() => router.push("/models_download")}
                className="mx-3 mt-2 p-3 bg-primary/20 border border-primary/40 rounded-xl flex-row items-center justify-between"
              >
                <View className="flex-1 pr-2">
                  <Text className="text-white font-bold text-xs">
                    No local models downloaded
                  </Text>
                  <Text className="text-muted-foreground text-xs mt-0.5">
                    Tap here to download a local LLM model to start chatting offline.
                  </Text>
                </View>
                <View className="bg-primary px-3 py-1.5 rounded-lg">
                  <Text className="text-white font-semibold text-xs">Download</Text>
                </View>
              </Pressable>
            )
          )}

          <ScrollView
            ref={scrollViewRef}
            className="flex-1 px-3"
            contentContainerStyle={{ paddingVertical: 12 }}
            showsVerticalScrollIndicator={false}
          >
            {displayMessages.map((message) => (
              <MessageElement key={message.id} message={message} />
            ))}
          </ScrollView>

          <ChatInput
            value={inputValue}
            onChangeText={setInputValue}
            onSubmit={onSend}
            isGenerating={isGenerating}
            onAbort={cancelStream}
          />
        </KeyboardAvoidingView>
      )}
    </>
  );
}
