import React, { useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { X } from 'lucide-react';

interface BarcodeScannerProps {
  onScan: (decodedText: string) => void;
  onClose: () => void;
}

export const BarcodeScanner: React.FC<BarcodeScannerProps> = ({ onScan, onClose }) => {
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);
  const regionId = "barcode-scanner-region";

  useEffect(() => {
    // Create configured scanner
    const scanner = new Html5QrcodeScanner(
      regionId,
      { 
        fps: 15, 
        qrbox: { width: 250, height: 150 },
        aspectRatio: 1.0,
      },
      /* verbose= */ false
    );

    scanner.render(
      (decodedText) => {
        onScan(decodedText);
        scanner.clear().then(() => onClose()).catch(e => console.error(e));
      },
      (error) => {
        // Silently ignore scan errors (they happen every frame if no code found)
      }
    );

    scannerRef.current = scanner;

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().catch(e => console.error(e));
      }
    };
  }, [onScan, onClose]);

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'black', zIndex: 3000, display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white' }}>
        <h3 className="luxury-font">Escaneando Código</h3>
        <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '8px', borderRadius: '50%' }}>
          <X size={24} />
        </button>
      </div>
      
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#000' }}>
        <div id={regionId} style={{ width: '100%', maxWidth: '500px' }} />
      </div>

      <div style={{ padding: '2rem', textAlign: 'center', color: 'white', fontSize: '0.9rem' }}>
        Alinea el código de barras dentro del recuadro
      </div>
    </div>
  );
};
