import React, { useEffect, useState } from 'react';
import { Camera, CheckCircle2, QrCode, X } from 'lucide-react';

interface QrScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScanComplete: () => void;
}

// 館内展示QRスキャンを擬似体験するカメラモーダル
export const QrScannerModal: React.FC<QrScannerModalProps> = ({
  isOpen,
  onClose,
  onScanComplete,
}) => {
  const [phase, setPhase] = useState<'scanning' | 'detected'>('scanning');

  useEffect(() => {
    if (!isOpen) {
      setPhase('scanning');
      return;
    }
    setPhase('scanning');

    const detectTimer = window.setTimeout(() => {
      setPhase('detected');
    }, 1450);

    const completeTimer = window.setTimeout(() => {
      onScanComplete();
    }, 2350);

    return () => {
      window.clearTimeout(detectTimer);
      window.clearTimeout(completeTimer);
    };
  }, [isOpen, onScanComplete]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#2A3441] bg-[#161F30] p-6 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-4 right-4 rounded-lg border border-[#2A3441] bg-[#0D131F] p-2 text-[#94A3B8] transition-colors hover:border-[#38BDF8] hover:text-[#F1F5F9]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <div className="inline-flex items-center gap-2 rounded border border-[#2A3441] bg-[#0D131F] px-3 py-1 text-xs font-bold text-[#38BDF8]">
          <Camera className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>館内展示QRスキャン</span>
          <span className="rounded bg-[#2A3441] px-1.5 py-0.5 text-[10px] font-bold text-[#F1F5F9]">
            DEMO
          </span>
        </div>

        <h3
          id="qr-modal-title"
          className="mt-3 text-lg font-bold text-[#F1F5F9]"
        >
          展示パネルのQRコードを読み取り中
        </h3>

        {/* カメラファインダー風エリア */}
        <div className="relative mx-auto mt-5 flex h-60 w-60 items-center justify-center overflow-hidden rounded-xl border border-[#2A3441] bg-[#0D131F]">
          <div className="absolute top-4 left-4 h-6 w-6 rounded-tl border-t-2 border-l-2 border-[#38BDF8]" />
          <div className="absolute top-4 right-4 h-6 w-6 rounded-tr border-t-2 border-r-2 border-[#38BDF8]" />
          <div className="absolute bottom-4 left-4 h-6 w-6 rounded-bl border-b-2 border-l-2 border-[#38BDF8]" />
          <div className="absolute right-4 bottom-4 h-6 w-6 rounded-br border-r-2 border-b-2 border-[#38BDF8]" />

          {phase === 'scanning' ? (
            <>
              <QrCode className="h-28 w-28 text-[#94A3B8]/50" strokeWidth={1.5} />
              <div className="animate-scanline absolute right-5 left-5 h-0.5 bg-[#38BDF8]" />
            </>
          ) : (
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]">
                <CheckCircle2 className="h-8 w-8" strokeWidth={1.75} />
              </div>
              <span className="text-sm font-bold text-[#10B981]">
                展示QRを認識しました
              </span>
            </div>
          )}
        </div>

        <p className="mt-4 text-sm text-[#94A3B8]">
          {phase === 'scanning'
            ? '2階「VERA電波望遠鏡・惑星重さ体験」パネルを読み取っています。'
            : '館内限定スペシャルクイズを解放します。'}
        </p>
      </div>
    </div>
  );
};
