import { Ionicons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import {
  Keyboard,
  Platform,
  TextInput,
  TouchableHighlight,
  useColorScheme,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

export type Props = {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit: (text: string) => void;
  onAbort?: () => void;
  isGenerating?: boolean;
};

const ChatInput = ({
  value,
  onChangeText,
  onSubmit,
  onAbort,
  isGenerating,
}: Props) => {
  const { bottom } = useSafeAreaInsets();
  const inputRef = useRef<TextInput>(null);
  const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  useEffect(() => {
    const showSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      () => setKeyboardVisible(true),
    );
    const hideSub = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => setKeyboardVisible(false),
    );
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  const colorScheme = useColorScheme();
  const isDark = colorScheme === "dark";

  const onSend = () => {
    if (value.trim().length > 0) {
      onSubmit(value);
    }
  };

  const textColor = isDark ? "#FFFFFF" : "#000000";
  const placeholderColor = isDark ? "#8E8E93" : "#A1A1AA";

  const hasContent = value.trim().length > 0;

  return (
    <View
      className="pt-3 px-4"
      style={[{ paddingBottom: isKeyboardVisible ? 12 : bottom + 12 }]}
    >
      <View className="flex-row gap-3 items-end min-h-[50px] rounded-[25px] px-2 py-2">
        {/* Input */}
        <View className="flex-1 py-3 bg-white/5 rounded-lg border border-white/20 px-3">
          <TextInput
            style={{ color: "#ffff" }}
            ref={inputRef}
            className=" w-full"
            value={value}
            onChangeText={onChangeText}
            placeholder="Ask QVAC...."
            placeholderTextColor={placeholderColor}
            multiline
            autoFocus
          />
        </View>

        {/* Right Actions */}
        <View className="flex-row items-center h-[34px] gap-1">
          {isGenerating ? (
            <TouchableHighlight
              className="size-[34px] items-center justify-center bg-white rounded-full"
              onPress={onAbort}
            >
              <Ionicons name="stop-circle" size={32} color={"black"} />
            </TouchableHighlight>
          ) : (
            hasContent && (
              <TouchableHighlight
                className="size-[34px] bg-white rounded-full items-center justify-center"
                onPress={isGenerating ? onAbort : onSend}
              >
                <Ionicons name="arrow-up-circle" size={32} color={"black"} />
              </TouchableHighlight>
            )
          )}
        </View>
      </View>
    </View>
  );
};

export { ChatInput };
