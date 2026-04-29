import { useState, useRef, useEffect } from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as NavigationBar from 'expo-navigation-bar';
import { Image } from 'expo-image';
import { usePriceVerifier } from '@/hooks/usePriceVerifier';
import { Logo } from '@/components/logo';
import { ScanResult } from '@/components/scanResult';
import { ScanIndicator } from '@/components/scanIndicator';
import promos from '../assets/promos';
import { InitialPage } from '@/components/initialPage';

export default function HomeScreen() {
    const [barcode, setBarcode] = useState('');
    const [scanResult, setScanResult] = useState(false);
    const [currentPromo, setCurrentPromo] = useState(0);
    const inputRef = useRef(null);
    const { product, isLoading, isSuccess } = usePriceVerifier(barcode);

    useEffect(() => {
        NavigationBar.setVisibilityAsync('hidden');
        inputRef.current?.focus();
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentPromo((prev) => (prev + 1) % promos.length);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (product && isSuccess) {
            setScanResult(true);
        }
    }, [product]);

    const handleScan = (newBarcode) => {
        const cleanCode = newBarcode.trim();
        setBarcode(cleanCode);
        setScanResult(false);
    };

    return (
        <InitialPage />
        // <View style={styles.container}>
        //     <StatusBar hidden={true} />
        //     <View style={styles.leftColumn}>
        //         <Image
        //             style={styles.image}
        //             source={promos[currentPromo]}
        //             contentFit="fill"
        //         />
        //     </View>
        //     <View style={styles.rightColumn}>
        //         <Logo />
        //         <TextInput
        //             ref={inputRef}
        //             style={styles.textBox}
        //             value={barcode}
        //             onChangeText={handleScan}
        //             onBlur={() => inputRef.current?.focus()}
        //             showSoftInputOnFocus={false}
        //             pointerEvents="none"
        //             caretHidden={true}
        //             autoCorrect={false}
        //             contextMenuHidden={true}
        //         />
        //         {scanResult ? (
        //             <>
        //                 {!isLoading && (
        //                     <ScanResult
        //                         productDescription={product?.description}
        //                         productPrice={product?.price}
        //                     />
        //                 )}
        //             </>
        //         ) : (
        //             <ScanIndicator />
        //         )}
        //     </View>
        // </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
    },
    leftColumn: {
        flex: 1,
    },
    textBox: {
        position: 'absolute',
        top: 0,
        left: 0,
        opacity: 1,
        width: 'auto',
        backgroundColor: 'white',
        borderWidth: 1,
        borderRadius: 10,
        borderColor: '#d0d0d0',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    rightColumn: {
        flex: 1.2,
        justifyContent: 'center',
        alignItems: 'center',
        gap: 20,
    },
});
