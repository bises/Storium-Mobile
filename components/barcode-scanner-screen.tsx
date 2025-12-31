import { CameraView, useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

export default function BarcodeScannerScreen({ onScanned }: { onScanned: (data: string) => void }) {
  const [scanned, setScanned] = useState(false);
  const [scannedData, setScannedData] = useState<string | null>(null);

  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ marginBottom: 12 }}>We need your permission to show the camera</Text>
        <Button title="Grant permission" onPress={() => requestPermission()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        onBarcodeScanned={scanned ? undefined : ({ data }: { data: string }) => {
          setScanned(true);
          setScannedData(data);
        }}
        style={StyleSheet.absoluteFillObject}
        barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        ratio="16:9"
      />

      {scanned && (
        <View style={styles.overlay} pointerEvents="box-none">
          <View style={styles.resultCard}>
            <Text style={styles.resultLabel}>Scanned</Text>
            <Text style={styles.resultText}>{scannedData}</Text>
            <View style={styles.actions}>
              <Button title="Use" onPress={() => {
                if (scannedData) onScanned(scannedData);
              }} />
              <Button title="Scan Again" onPress={() => {
                setScanned(false);
                setScannedData(null);
              }} />
            </View>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  overlay: {
    position: 'absolute',
    bottom: 40,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  resultCard: {
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 16,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  resultText: {
    fontSize: 16,
    color: '#000',
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
    justifyContent: 'space-between',
  },
});
