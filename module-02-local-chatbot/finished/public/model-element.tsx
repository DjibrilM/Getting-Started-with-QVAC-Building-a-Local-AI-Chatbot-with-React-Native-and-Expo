import { ModelElementType } from '@/lib/types/shared';
import { downloadAsset } from "@qvac/sdk";
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import React, { useReducer } from 'react';
import { View } from 'react-native';
import { Button } from '../src/components/ui/button';
import { Card } from '../src/components/ui/card';
import { IconSymbol } from '../src/components/ui/IconSymbol';
import { Text } from '../src/components/ui/text';
import Visibility from '../src/components/ui/visible';

function formatSize(bytes: number) {
    return `${(bytes / 1024 ** 3).toFixed(1)} GB`
}


interface States {
    isDownloading: boolean;
    downloadPress: number;
}

const ModelElement: React.FC<{ model: ModelElementType }> = ({ model }) => {
    const queryClient = useQueryClient()
    const router = useRouter();
    const [{ isDownloading, downloadPress }, dispatch] = useReducer((prev: States, next: Partial<States>) => ({ ...prev, ...next }), { isDownloading: false, downloadPress: 0 })


    const download = async () => {
        try {
            dispatch({
                isDownloading: true
            })

            await downloadAsset({
                assetSrc: {
                    src: `registry://${model.registrySource}/${model.registryPath}`,
                    name: model.name,
                    registryPath: model.registryPath,
                    registrySource: model.registrySource
                },
                onProgress: ({ percentage, total, downloaded }) => {
                    dispatch({ downloadPress: percentage });
                    if (downloaded >= total) {
                        dispatch({ isDownloading: false });
                        router.replace("/");
                        console.log("Downloaded completed");
                        queryClient.invalidateQueries({ queryKey: ["models"] });
                    }
                }
            })

        } catch (error) {
            console.log(error);
            alert("Something wen wrong...")
        }
        finally {
            dispatch({ isDownloading: false });
        }
    }

    return (
        <Card className="w-full p-4 my-2 gap-3 bg-card border border-white/10 rounded-xl">
            <View className="flex-row items-center gap-2.5">
                <View className="w-7 h-7 rounded-md bg-white/10 items-center justify-center border border-white/10">
                    <IconSymbol name="cpu" size={15} color="white" />
                </View>
                <Text className="text-base font-semibold text-white flex-1" numberOfLines={1}>
                    {model.name}
                </Text>
            </View>

            <View className="border-t border-white/10 pt-3 w-full flex-row items-center justify-between">
                <View className="flex-row items-center gap-2">
                    <View className="bg-white/10 border border-white/15 px-2.5 py-1 rounded-md">
                        <Text className="text-xs text-muted-foreground font-medium">
                            {formatSize(model.expectedSize)}
                        </Text>
                    </View>

                    <View className="bg-white/10 border border-white/15 px-2.5 py-1 rounded-md">
                        <Text className="text-xs text-muted-foreground font-medium">
                            {model.params}
                        </Text>
                    </View>
                </View>

                <Button onPress={download} disabled={isDownloading} size="sm" className="flex-row items-center gap-1.5 px-3">
                    <Visibility fallback={<Text>Downloading {downloadPress}%</Text>} visible={!isDownloading}>
                        <IconSymbol name="download" size={16} color="white" />
                        <Text>Download</Text>
                    </Visibility>
                </Button>
            </View>
        </Card>
    )
}

export default ModelElement