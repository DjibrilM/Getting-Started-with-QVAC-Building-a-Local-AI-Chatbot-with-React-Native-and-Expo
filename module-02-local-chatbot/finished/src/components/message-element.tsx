import { Message } from "@/lib/types/shared";
import { View } from "react-native";
import { Markdown } from "./ui/markdown";
import { Text } from "./ui/text";
import Visibility from "./ui/visible";

const MessageElement: React.FC<{ message: Message }> = ({ message }) => {
  return (
    <Visibility fallback={
      <View>
        <Markdown>{message.content}</Markdown>
      </View>
    } visible={message.role == 'user'}>
      <View className="p-4 bg-white/15 rounded-tr-2xl rounded-bl-2xl rounded-br-sm rounded-tl-sm my-3">
        <Text className="bg-white p-3 size-10 rounded-full text-black">
          Me
        </Text>

        <Text>{message.content}</Text>
      </View>
    </Visibility>
  );
};

export default MessageElement;
