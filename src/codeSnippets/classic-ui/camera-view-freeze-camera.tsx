import React, { useRef } from 'react';
import { Button } from 'react-native';
import {
  BarcodeItem,
  ScanbotBarcodeCameraView,
  ScanbotBarcodeCameraViewHandle,
} from 'react-native-scanbot-barcode-scanner-sdk';

export default function BarcodeScanner() {
  const cameraViewRef = useRef<ScanbotBarcodeCameraViewHandle>(null);

  return (
    <>
      <ScanbotBarcodeCameraView
        ref={cameraViewRef}
        onBarcodeScannerResult={(result: BarcodeItem[]) => {
          console.log(result);
        }}
      />
      <Button title="Freeze" onPress={() => cameraViewRef.current?.freezeCamera()} />
      <Button title="Unfreeze" onPress={() => cameraViewRef.current?.unfreezeCamera()} />
    </>
  );
}
