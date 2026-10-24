import { ModelElementType } from '@/lib/types/shared'
import { View } from 'react-native'
import { Button } from './ui/button'
import { Card } from './ui/card'
import { IconSymbol } from './ui/IconSymbol'
import { Text } from './ui/text'

function formatSize(bytes: number) {
    return `${(bytes / 1024 ** 3).toFixed(3)} GB`
}

const ModelElement = ({ model }: { model: ModelElementType }) => {
    return (
        <Card className="w-full p-4 my-2 gap-3 bg-card border border-white/10 rounded-xl">
            <View className="flex-row items-center gap-2.5">
                <View className="w-7 h-7 rounded-md bg-white/10 items-center justify-center border border-white/10">
                    <IconSymbol name="cpu" size={15} color="white" />
                </View>
                <Text className="text-[15px] font-bold font-mono text-white flex-1 tracking-wider" numberOfLines={1}>
                    {model.name}
                </Text>
            </View>

            <View className="border-t border-white/10 pt-3 w-full flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                    <View className="bg-[#1C1C1E] border border-white/10 px-3 py-1.5 rounded-lg">
                        <Text className="text-xs text-gray-400 font-mono font-semibold">
                            {formatSize(model.expectedSize)}
                        </Text>
                    </View>

                    <View className="bg-[#1C1C1E] border border-white/10 px-3 py-1.5 rounded-lg">
                        <Text className="text-xs text-gray-400 font-mono font-semibold">
                            {model.params}
                        </Text>
                    </View>
                </View>

                <Button size="sm" className="flex-row items-center gap-1.5 px-4 bg-[#089993] hover:bg-[#089993]/90 rounded-lg">
                    <Text className="text-white font-bold text-sm">Download</Text>
                </Button>
            </View>
        </Card>
    )
}

export default ModelElement
