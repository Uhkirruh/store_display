import { StyleSheet, View, Text, Pressable } from 'react-native';
import { ScanBarcode, Barcode, CircleCheck } from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';

function CheckItem({ label }) {
    return (
        <View style={styles.checkRow}>
            <CircleCheck color="#FDC500" size={18} />
            <Text style={styles.checkText}>{label}</Text>
        </View>
    );
}

export function StoreDisplay() {
    const router = useRouter();
    return (
        <View style={styles.container}>
            <View style={styles.storeDisplay}>
                <View style={styles.topRow}>
                    <View style={styles.iconBox}>
                        <ScanBarcode
                            size={50}
                            color="#F5C400"
                            strokeWidth={2}
                        />
                    </View>
                    <Barcode
                        size={100}
                        strokeWidth={1}
                        opacity={0.7}
                        color="#000"
                        style={{ marginRight: 30 }}
                    />
                </View>
                <View style={styles.storeDisplayText}>
                    <Text style={styles.storeTitle}>Store Display Mode</Text>
                </View>
                <Text style={styles.storeDescription}>
                    Lorem Ipsum is simply dummy text of the printing and
                    typesetting industry. Lorem Ipsum has been the industry's
                    standard dummy text ever since the 1500s, when an unknown
                    printer took a galley of type and scrambled it to make a
                    type specimen book
                </Text>
                <CheckItem label="For price verification" />
                <CheckItem label="Lorem ipsum lorem unknown to" />
                <View style={styles.buttonContainer}>
                    <Pressable // ✅ fixed — no self-closing slash
                        style={styles.launchButton}
                        onPress={() => router.push('samplee')}
                    >
                        <Text style={styles.launchButtonText}>
                            Launch Store Display →
                        </Text>
                    </Pressable>
                </View>
            </View>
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
    storeDisplay: {
        width: 500,
        height: 450,
        backgroundColor: 'white',
        borderRadius: 12,
        borderLeftWidth: 4,
        borderLeftColor: '#FDC500',
    },
    storeDisplayText: {
        paddingHorizontal: 25,
    },
    storeTitle: {
        fontSize: 25,
        fontWeight: '800',
        color: '#1a1a1a',
    },
    storeDescription: {
        fontSize: 14,
        color: '#666',
        marginTop: 12,
        marginHorizontal: 25,
        lineHeight: 22,
    },
    topRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    iconBox: {
        width: 75,
        height: 75,
        backgroundColor: '#FFF8CC',
        borderRadius: 12,
        margin: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
    checkRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 25,
        marginTop: 12,
    },
    checkText: {
        marginLeft: 8,
        fontSize: 14,
        color: '#444',
    },
    buttonContainer: {
        marginHorizontal: 25,
        marginTop: 20,
    },
    launchButton: {
        backgroundColor: '#FDC50099',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        alignItems: 'flex-start',
        width: 250,
    },
    launchButtonText: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1a1a1a',
    },
});
