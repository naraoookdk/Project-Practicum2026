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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="relative w-full max-w-[358px] rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 text-center">
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-4 right-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 text-[#334155] transition-colors hover:bg-[#E2E8F0]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-bold text-[#1E3A8A]">
          <Camera className="h-3.5 w-3.5" strokeWidth={1.75} />
          <span>館内展示QRスキャン</span>
          <span className="rounded bg-[#E2E8F0] px-1.5 py-0.5 text-[10px] font-bold text-[#334155]">
            DEMO
          </span>
        </div>

        <h3
          id="qr-modal-title"
          className="mt-3 text-base font-bold text-[#0F172A]"
        >
          展示パネルのQRコードを読み取り中
        </h3>

        {/* カメラファインダー風エリア */}
        <div className="relative mx-auto mt-4 flex h-52 w-52 items-center justify-center overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="absolute top-3 left-3 h-5 w-5 rounded-tl border-t-2 border-l-2 border-[#1E3A8A]" />
          <div className="absolute top-3 right-3 h-5 w-5 rounded-tr border-t-2 border-r-2 border-[#1E3A8A]" />
          <div className="absolute bottom-3 left-3 h-5 w-5 rounded-bl border-b-2 border-l-2 border-[#1E3A8A]" />
          <div className="absolute right-3 bottom-3 h-5 w-5 rounded-br border-r-2 border-b-2 border-[#1E3A8A]" />

          {phase === 'scanning' ? (
            <>
              <QrCode className="h-24 w-24 text-[#94A3B8]" strokeWidth={1.5} />
              <div className="animate-scanline absolute right-4 left-4 h-0.5 bg-[#1E3A8A]" />
            </>
          ) : (
            <div className="flex flex-col items-center gap-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]">
                <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
              </div>
              <span className="text-sm font-bold text-[#047857]">
                展示QRを認識しました
              </span>
            </div>
          )}
        </div>

        <p className="mt-4 text-xs leading-relaxed text-[#334155]">
          {phase === 'scanning'
            ? '2階「VERA電波望遠鏡・惑星重さ体験」パネルを読み取っています。'
            : '館内限定スペシャルクイズを解放します。'}
        </p>
      </div>
    </div>
  );
};
