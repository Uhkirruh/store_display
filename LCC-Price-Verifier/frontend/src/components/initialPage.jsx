import { StyleSheet, View } from 'react-native';
import { StoreDisplay } from './storeDisplay';

export function InitialPage() {
    return (
        <View style={styles.container}>
            <StoreDisplay />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
});
