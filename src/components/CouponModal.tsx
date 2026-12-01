import React from 'react';
import { CheckCircle2, Ticket, X } from 'lucide-react';
import type { Coupon } from '../types';

interface CouponModalProps {
  coupon: Coupon | null;
  onClose: () => void;
  onUseCoupon: (couponId: string) => void;
}

// 受付提示用の擬似バーコード＆使用処理モーダル
export const CouponModal: React.FC<CouponModalProps> = ({
  coupon,
  onClose,
  onUseCoupon,
}) => {
  if (!coupon) return null;

  // バーコード風の線の幅パターン
  const bars = [
    3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 4, 1, 1, 3, 2, 1, 2, 3, 1, 4, 1, 2, 1,
    3, 2, 1, 2, 1, 3,
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coupon-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#2A3441] bg-[#161F30] p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-4 right-4 rounded-lg border border-[#2A3441] bg-[#0D131F] p-2 text-[#94A3B8] transition-colors hover:border-[#38BDF8] hover:text-[#F1F5F9]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>

        <div className="flex items-center gap-3.5 pr-10">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D97706]/50 bg-[#D97706]/15 text-[#F59E0B]">
            <Ticket className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <span className="text-xs font-bold text-[#38BDF8]">
              {coupon.subtitle}
            </span>
            <h3
              id="coupon-modal-title"
              className="text-lg font-bold text-[#F1F5F9]"
            >
              {coupon.title}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
          {coupon.description}
        </p>

        {/* バーコード提示エリア */}
        <div className="mt-5 rounded-xl border border-[#2A3441] bg-[#F1F5F9] p-5 text-center text-[#0D131F]">
          <div className="text-xs font-bold text-[#475569]">
            受付スタッフにご提示ください
          </div>
          <div className="mt-3 flex h-16 items-stretch justify-center gap-[3px]">
            {bars.map((w, idx) => (
              <div
                key={idx}
                className="bg-[#0D131F]"
                style={{
                  width: `${w * 2}px`,
                  opacity: idx % 2 === 0 ? 1 : 0.85,
                }}
              />
            ))}
          </div>
          <div className="mt-2 font-mono text-sm font-bold tracking-widest text-[#0D131F]">
            {coupon.code}
          </div>

          {coupon.isUsed && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded border border-[#10B981]/40 bg-[#10B981]/15 px-3 py-1 text-xs font-bold text-[#047857]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
              使用済み
            </div>
          )}
        </div>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#2A3441] bg-[#0D131F] py-3 text-sm font-bold text-[#F1F5F9] transition-colors hover:border-[#38BDF8]"
          >
            閉じる
          </button>
          {!coupon.isUsed ? (
            <button
              type="button"
              onClick={() => onUseCoupon(coupon.id)}
              className="flex-[1.5] rounded-lg bg-[#38BDF8] py-3 text-sm font-bold text-[#0D131F] transition-colors hover:bg-[#0EA5E9]"
            >
              スタッフ確認・使用済みにする
            </button>
          ) : (
            <div className="flex flex-[1.5] items-center justify-center gap-1.5 rounded-lg border border-[#10B981]/40 bg-[#10B981]/15 py-3 text-sm font-bold text-[#10B981]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
              利用完了しました
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
