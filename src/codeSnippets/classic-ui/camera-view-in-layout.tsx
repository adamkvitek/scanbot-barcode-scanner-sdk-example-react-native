import React from 'react';
import { Text, View } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  return (
    <View style={{ flex: 1, padding: 16, gap: 16 }}>
      <Text>Scan the code on the package</Text>
      <ScanbotBarcodeCameraView
        // The component sets flex: 1. flex: 0 lets the height apply.
        style={{ flex: 0, height: 260 }}
        onBarcodeScannerResult={(result: BarcodeItem[]) => {
          console.log(result);
        }}
      />
    </View>
  );
}
