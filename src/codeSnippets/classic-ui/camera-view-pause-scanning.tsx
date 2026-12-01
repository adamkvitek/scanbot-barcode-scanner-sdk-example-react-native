import React, { useState } from 'react';
import { Button } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [scanningEnabled, setScanningEnabled] = useState(true);

  return (
    <ScanbotBarcodeCameraView
      scanningEnabled={scanningEnabled}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
        setScanningEnabled(false);
      }}
      contentContainerStyle={{ justifyContent: 'flex-end' }}
    >
      <Button title="Scan next" onPress={() => setScanningEnabled(true)} />
    </ScanbotBarcodeCameraView>
  );
}
