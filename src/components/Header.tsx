import React from 'react';
import { Barcode, RotateCcw, Telescope } from 'lucide-react';
import type { Rank } from '../types';

interface HeaderProps {
  userName: string;
  gradeLabel: string;
  rank: Rank;
  availablePoints: number;
  onResetDemo: () => void;
  onOpenBarcodeModal: () => void;
}

// スマホ専用コンパクトタイトルバー
export const Header: React.FC<HeaderProps> = ({
  userName,
  gradeLabel,
  rank,
  availablePoints,
  onResetDemo,
  onOpenBarcodeModal,
}) => {
  const isGold = rank === 'ゴールド';

  return (
    <header className="shrink-0 border-b border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] text-[#1E3A8A]">
            <Telescope className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <h1 className="text-sm font-bold leading-tight text-[#0F172A]">
              奥州宇宙遊学館
            </h1>
            <p className="text-[11px] font-medium text-[#334155]">
              {userName}（{gradeLabel}）
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenBarcodeModal}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E3A8A] px-2.5 py-1.5 text-xs font-bold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF]"
          >
            <Barcode className="h-4 w-4" strokeWidth={1.75} />
            <span>会員証</span>
          </button>

          <button
            type="button"
            onClick={onResetDemo}
            title="デモを初期状態（90pt・シルバー）に戻す"
            aria-label="デモを初期状態に戻す"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#334155] transition-colors hover:bg-[#F8FAFC]"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* サブステータスバー */}
      <div className="mt-2 flex items-center justify-between border-t border-[#F1F5F9] pt-2 text-xs">
        <span
          className={`inline-flex items-center rounded border px-2 py-0.5 font-bold ${
            isGold
              ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
              : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
          }`}
        >
          {rank}会員
        </span>
        <span className="font-medium text-[#334155]">
          利用可能ポイント：
          <strong className="font-bold text-[#1E3A8A] tabular-nums">
            {availablePoints} pt
          </strong>
        </span>
      </div>
    </header>
  );
};
