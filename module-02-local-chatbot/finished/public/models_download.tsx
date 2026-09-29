import { Text } from '@/components/ui/text'
import { Stack } from 'expo-router'

const ModelsDownload = () => {
    return (
        <Stack.Screen
            options={{
                headerTitle: "Models",
                headerShown: true
            }}
        >
            <Text className='text-center text-white'>Download</Text>
        </Stack.Screen>
    )
}

export default ModelsDownload