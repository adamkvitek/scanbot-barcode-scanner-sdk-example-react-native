import React, { useState } from 'react';
import { Button } from 'react-native';
import { BarcodeItem, ScanbotBarcodeCameraView } from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const [flashEnabled, setFlashEnabled] = useState(false);

  return (
    <ScanbotBarcodeCameraView
      flashEnabled={flashEnabled}
      onBarcodeScannerResult={(result: BarcodeItem[]) => {
        console.log(result);
      }}
      contentContainerStyle={{ justifyContent: 'flex-end' }}
    >
      <Button title="Flash" onPress={() => setFlashEnabled(!flashEnabled)} />
    </ScanbotBarcodeCameraView>
  );
}
