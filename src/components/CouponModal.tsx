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

  const bars = [
    3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 4, 1, 1, 3, 2, 1, 2, 3, 1, 4, 1, 2, 1,
    3, 2, 1, 2, 1, 3,
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="coupon-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 p-4"
    >
      <div className="relative w-full max-w-[358px] rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-4 right-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1.5 text-[#334155] transition-colors hover:bg-[#E2E8F0]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="flex items-center gap-3 pr-8">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]">
            <Ticket className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <span className="text-[11px] font-bold text-[#1E3A8A]">
              {coupon.subtitle}
            </span>
            <h3
              id="coupon-modal-title"
              className="text-base font-bold leading-snug text-[#0F172A]"
            >
              {coupon.title}
            </h3>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#334155]">
          {coupon.description}
        </p>

        {/* バーコード提示エリア */}
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-center">
          <div className="text-xs font-bold text-[#334155]">
            受付スタッフにご提示ください
          </div>
          <div className="mt-3 flex h-14 items-stretch justify-center gap-[2.5px]">
            {bars.map((w, idx) => (
              <div
                key={idx}
                className="bg-[#0F172A]"
                style={{ width: `${w * 1.8}px` }}
              />
            ))}
          </div>
          <div className="mt-2 font-mono text-xs font-bold tracking-widest text-[#0F172A]">
            {coupon.code}
          </div>

          {coupon.isUsed && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded border border-[#A7F3D0] bg-[#ECFDF5] px-3 py-1 text-xs font-bold text-[#047857]">
              <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
              使用済み
            </div>
          )}
        </div>

        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] py-2.5 text-xs font-bold text-[#334155] transition-colors hover:bg-[#F8FAFC]"
          >
            閉じる
          </button>
          {!coupon.isUsed ? (
            <button
              type="button"
              onClick={() => onUseCoupon(coupon.id)}
              className="flex-[1.6] rounded-lg bg-[#1E3A8A] py-2.5 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF]"
            >
              スタッフ確認・使用済みにする
            </button>
          ) : (
            <div className="flex flex-[1.6] items-center justify-center gap-1.5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5] py-2.5 text-xs font-bold text-[#047857]">
              <CheckCircle2 className="h-4 w-4" strokeWidth={1.75} />
              利用完了しました
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
