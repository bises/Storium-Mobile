
import { useState } from 'react';
import { Alert, Modal, StyleSheet, View } from 'react-native';
import BarcodeScannerScreen from '../components/barcode-scanner-screen';
import { ScanButton } from '../components/scan-button';

export default function HomeScreen() {
  const [scannerVisible, setScannerVisible] = useState(false);

  const handleScan = () => {
    setScannerVisible(true);
  };

  const handleBarcodeScanned = (data: string) => {
    setScannerVisible(false);
    console.log('Scanned data:', data);
    Alert.alert('Scanned!', data);
  };

  return (
    <View style={styles.container}>
      <ScanButton onPress={handleScan} />
      <Modal visible={scannerVisible} animationType="slide" presentationStyle="fullScreen">
        <BarcodeScannerScreen onScanned={handleBarcodeScanned} />
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
});
