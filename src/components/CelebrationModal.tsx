import React from 'react';
import { Award, CheckCircle2, Crown, Stamp, X } from 'lucide-react';
import type { CelebrationPayload } from '../types';
import { BADGE_COLOR_CLASSES, BadgeIcon } from './BadgeIcon';

interface CelebrationModalProps {
  payload: CelebrationPayload | null;
  onClose: () => void;
}

// ランク昇格・バッジ獲得・ボーナス達成時に表示するクリーンなダイアログ
export const CelebrationModal: React.FC<CelebrationModalProps> = ({
  payload,
  onClose,
}) => {
  if (!payload) return null;

  const isRankUp = Boolean(payload.rankUpTo);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-modal-title"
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
        <div className="flex items-start gap-3 pr-8">
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
              isRankUp
                ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                : 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
            }`}
          >
            {isRankUp ? (
              <Crown className="h-5 w-5" strokeWidth={1.75} />
            ) : (
              <Award className="h-5 w-5" strokeWidth={1.75} />
            )}
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-wider text-[#64748B] uppercase">
              達成通知
            </p>
            <h2
              id="celebration-modal-title"
              className="mt-0.5 text-lg font-bold leading-snug text-[#0F172A]"
            >
              {payload.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#334155]">
              {payload.subtitle}
            </p>
          </div>
        </div>

        {/* 獲得内容サマリー */}
        <div className="mt-4 space-y-2.5">
          {typeof payload.pointsAdded === 'number' && payload.pointsAdded > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2
                  className="h-5 w-5 text-[#1E3A8A]"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="text-xs font-bold text-[#0F172A]">
                    ポイント獲得
                  </div>
                  {typeof payload.newTotalEarnedPoints === 'number' && (
                    <div className="text-[11px] text-[#334155]">
                      累計獲得ポイント：{payload.newTotalEarnedPoints} pt
                    </div>
                  )}
                </div>
              </div>
              <span className="text-lg font-bold text-[#1E3A8A] tabular-nums">
                +{payload.pointsAdded} pt
              </span>
            </div>
          )}

          {payload.rankUpTo && (
            <div className="flex items-center justify-between rounded-xl border border-[#D97706] bg-[#FFFBEB] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Crown className="h-5 w-5 text-[#B45309]" strokeWidth={1.75} />
                <div>
                  <div className="text-[11px] font-bold text-[#B45309]">
                    ランク昇格
                  </div>
                  <div className="text-sm font-bold text-[#0F172A]">
                    {payload.rankUpTo}ランクへ昇格しました
                  </div>
                </div>
              </div>
            </div>
          )}

          {payload.stampProgress && (
            <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3">
              <div className="flex items-center gap-2.5">
                <Stamp className="h-5 w-5 text-[#1E3A8A]" strokeWidth={1.75} />
                <div className="text-xs font-bold text-[#0F172A]">
                  来館スタンプを獲得
                </div>
              </div>
              <span className="text-sm font-bold text-[#0F172A] tabular-nums">
                {payload.stampProgress.current} / {payload.stampProgress.max} 個
              </span>
            </div>
          )}

          {payload.unlockedBadges && payload.unlockedBadges.length > 0 && (
            <div className="space-y-2">
              {payload.unlockedBadges.map((badge) => {
                const colors = BADGE_COLOR_CLASSES[badge.accentColor];
                return (
                  <div
                    key={badge.id}
                    className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3"
                  >
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${colors.bg} ${colors.border} ${colors.text}`}
                    >
                      <BadgeIcon iconKey={badge.iconKey} className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-[#047857]">
                        新規デジタルバッジ獲得
                      </div>
                      <div className="text-sm font-bold text-[#0F172A]">
                        {badge.name}
                      </div>
                      <div className="text-[11px] text-[#334155]">
                        {badge.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {payload.extraNote && (
            <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-[#334155]">
              {payload.extraNote}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full rounded-lg bg-[#1E3A8A] py-2.5 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF]"
        >
          確認して閉じる
        </button>
      </div>
    </div>
  );
};
