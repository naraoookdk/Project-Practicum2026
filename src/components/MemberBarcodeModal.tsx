import React from 'react';
import { Award, Building2, CloudRain, Crown, X } from 'lucide-react';
import type { Rank } from '../types';

interface MemberBarcodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  memberId: string;
  userName: string;
  gradeLabel: string;
  rank: Rank;
  totalEarnedPoints: number;
  availablePoints: number;
  hasCheckedInToday: boolean;
  onRainyDayCheckIn: () => void;
}

// 会員証バーコード・QRコードをワンタップで大きく表示するモーダル
export const MemberBarcodeModal: React.FC<MemberBarcodeModalProps> = ({
  isOpen,
  onClose,
  memberId,
  userName,
  gradeLabel,
  rank,
  totalEarnedPoints,
  availablePoints,
  hasCheckedInToday,
  onRainyDayCheckIn,
}) => {
  if (!isOpen) return null;

  const isGold = rank === 'ゴールド';
  const bars = [
    3, 1, 2, 1, 4, 1, 2, 2, 1, 3, 1, 2, 4, 1, 1, 3, 2, 1, 2, 3, 1, 4, 1, 2, 1,
    3, 2, 1, 2, 1, 3, 2, 1, 2,
  ];
  const qrCells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 1, 1, 1, 1,
    0, 1, 0, 1, 1, 0, 0, 1, 0,
    1, 0, 1, 0, 1, 1, 1, 0, 1,
    0, 1, 1, 1, 0, 0, 1, 1, 0,
    1, 1, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 1, 1, 0, 1, 0, 1, 1,
    1, 1, 1, 0, 1, 1, 1, 1, 0,
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="barcode-modal-title"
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

        {/* ヘッダー */}
        <div className="pr-8">
          <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
            OSHU SPACE MUSEUM
          </p>
          <h2
            id="barcode-modal-title"
            className="mt-0.5 text-lg font-bold text-[#0F172A]"
          >
            デジタル会員証バーコード
          </h2>
        </div>

        {/* 会員情報・ランク */}
        <div className="mt-4 flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
          <div>
            <div className="text-sm font-bold text-[#0F172A]">
              {userName}{' '}
              <span className="text-xs font-normal text-[#334155]">
                （{gradeLabel}）
              </span>
            </div>
            <div className="mt-0.5 font-mono text-xs font-bold text-[#334155]">
              ID: {memberId}
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-bold ${
              isGold
                ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#334155]'
            }`}
          >
            {isGold ? (
              <Crown className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
            {rank}
          </span>
        </div>

        {/* バーコード＋QRコード表示エリア */}
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 text-center">
          <p className="text-xs font-bold text-[#334155]">
            受付スキャナーにかざしてください
          </p>

          {/* バーコード */}
          <div className="mt-3 flex h-16 items-stretch justify-center gap-[2.5px]">
            {bars.map((w, idx) => (
              <div
                key={idx}
                className="bg-[#0F172A]"
                style={{ width: `${w * 1.8}px` }}
              />
            ))}
          </div>
          <div className="mt-1.5 font-mono text-xs font-bold tracking-widest text-[#0F172A]">
            {memberId}
          </div>

          {/* QRコード */}
          <div className="mt-4 flex justify-center border-t border-[#F1F5F9] pt-4">
            <svg
              viewBox="0 0 90 90"
              className="h-24 w-24 rounded border border-[#E2E8F0] bg-[#FFFFFF] p-1.5"
              aria-label="会員証QRコード"
            >
              {qrCells.map((filled, idx) => {
                if (!filled) return null;
                const x = (idx % 9) * 10;
                const y = Math.floor(idx / 9) * 10;
                return (
                  <rect
                    key={idx}
                    x={x}
                    y={y}
                    width="8.5"
                    height="8.5"
                    rx="1.2"
                    fill="#0F172A"
                  />
                );
              })}
            </svg>
          </div>
        </div>

        {/* ポイント概要 */}
        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
            <div className="text-[11px] font-medium text-[#64748B]">
              累計獲得ポイント
            </div>
            <div className="text-sm font-bold text-[#B45309] tabular-nums">
              {totalEarnedPoints} pt
            </div>
          </div>
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
            <div className="text-[11px] font-medium text-[#64748B]">
              利用可能ポイント
            </div>
            <div className="text-sm font-bold text-[#1E3A8A] tabular-nums">
              {availablePoints} pt
            </div>
          </div>
        </div>

        {/* デモ用：その場からチェックイン体験 */}
        <div className="mt-4 border-t border-[#E2E8F0] pt-4">
          <div className="mb-2 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1 font-bold text-[#1E3A8A]">
              <CloudRain className="h-3.5 w-3.5" strokeWidth={1.75} />
              雨の日来館ポイント2倍デー
            </span>
            <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-1.5 py-0.5 text-[10px] font-bold text-[#334155]">
              DEMO
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRainyDayCheckIn();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#1E3A8A] bg-[#FFFFFF] py-2.5 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-[#EFF6FF]"
          >
            <Building2 className="h-4 w-4" strokeWidth={1.75} />
            <span>
              {hasCheckedInToday
                ? '本日の雨の日チェックイン完了（再表示）'
                : '受付で入館スキャン（雨の日来館デモ）'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
