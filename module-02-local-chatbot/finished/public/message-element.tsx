import { Text } from "@/components/ui/text"
import Visibility from "@/components/ui/visible"
import { Message } from "@/lib/types/shared"
import React from "react"
import { View } from "react-native"
import Markdown from "react-native-markdown-display"



const MessageElement: React.FC<{ message: Message }> = ({ message }) => {
    return (
        <Visibility fallback={<View>
            <Markdown>{message.content}</Markdown>
        </View>} visible={message.role === 'user'}>

            <View className="p-4 bg-white/15 rounded-tr-2xl rounded-br-sm rounded-tl-sm my-3">

                <View className="w-full">
                    <Text className="text-black bg-white size-10 rounded-full p-2 text-center align-middle font-semibold">Me</Text>
                    <Text className="mt-3">{message.content}</Text>
                </View>

            </View>

        </Visibility>
    )
}

export default MessageElement