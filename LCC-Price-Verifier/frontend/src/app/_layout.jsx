import { Stack } from 'expo-router';
import {
    QueryClient,
    QueryClientProvider,
} from 'node_modules/@tanstack/react-query/build/legacy';
import * as Updates from 'expo-updates';
import { useEffect } from 'react';

const queryClient = new QueryClient();

export default function RootLayout() {
    useEffect(() => {
        async function checkForUpdates() {
            if (__DEV__) return;

            try {
                const update = await Updates.checkForUpdateAsync();
                if (update.isAvailable) {
                    await Updates.fetchUpdateAsync();
                    await Updates.reloadAsync(); // silent, automatic
                }
            } catch (error) {
                console.log('Update check failed:', error);
            }
        }

        checkForUpdates();
    }, []);

    return (
        <QueryClientProvider client={queryClient}>
            <Stack
                screenOptions={{
                    headerShown: false,
                }}
            />
        </QueryClientProvider>
    );
}
