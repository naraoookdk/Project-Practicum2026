import React from 'react';
import { Award, CheckCircle2, Crown, Stamp, X } from 'lucide-react';
import type { CelebrationPayload } from '../types';
import { BADGE_COLOR_CLASSES, BadgeIcon } from './BadgeIcon';

interface CelebrationModalProps {
  payload: CelebrationPayload | null;
  onClose: () => void;
}

// ランク昇格・バッジ獲得・ボーナス達成時に表示するクリーンな通知ダイアログ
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
    >
      <div className="relative w-full max-w-xl rounded-2xl border border-[#2A3441] bg-[#161F30] p-6 sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="閉じる"
          className="absolute top-5 right-5 rounded-lg border border-[#2A3441] bg-[#0D131F] p-2 text-[#94A3B8] transition-colors hover:border-[#38BDF8] hover:text-[#F1F5F9]"
        >
          <X className="h-5 w-5" strokeWidth={1.75} />
        </button>

        {/* ヘッダー */}
        <div className="flex items-start gap-4 pr-10">
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${
              isRankUp
                ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                : 'border-[#10B981]/50 bg-[#10B981]/15 text-[#10B981]'
            }`}
          >
            {isRankUp ? (
              <Crown className="h-6 w-6" strokeWidth={1.75} />
            ) : (
              <Award className="h-6 w-6" strokeWidth={1.75} />
            )}
          </div>
          <div>
            <p className="text-xs font-bold tracking-wider text-[#94A3B8] uppercase">
              達成通知
            </p>
            <h2
              id="celebration-modal-title"
              className="mt-1 text-xl font-bold text-[#F1F5F9] sm:text-2xl"
            >
              {payload.title}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
              {payload.subtitle}
            </p>
          </div>
        </div>

        {/* 獲得内容サマリー */}
        <div className="mt-6 space-y-3">
          {typeof payload.pointsAdded === 'number' && payload.pointsAdded > 0 && (
            <div className="flex items-center justify-between rounded-xl border border-[#2A3441] bg-[#0D131F] px-5 py-4">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  className="h-5 w-5 text-[#38BDF8]"
                  strokeWidth={1.75}
                />
                <div>
                  <div className="text-sm font-bold text-[#F1F5F9]">
                    ポイント獲得
                  </div>
                  {typeof payload.newTotalPoints === 'number' && (
                    <div className="text-xs text-[#94A3B8]">
                      現在の保有ポイント：{payload.newTotalPoints} pt
                    </div>
                  )}
                </div>
              </div>
              <span className="text-xl font-bold text-[#38BDF8] tabular-nums">
                +{payload.pointsAdded} pt
              </span>
            </div>
          )}

          {payload.rankUpTo && (
            <div className="flex items-center justify-between rounded-xl border border-[#D97706] bg-[#D97706]/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Crown className="h-6 w-6 text-[#F59E0B]" strokeWidth={1.75} />
                <div>
                  <div className="text-xs font-bold text-[#F59E0B]">
                    ランク昇格
                  </div>
                  <div className="text-base font-bold text-[#F1F5F9]">
                    シルバーから{' '}
                    <span className="text-[#F59E0B]">
                      {payload.rankUpTo}ランク
                    </span>{' '}
                    へ昇格しました
                  </div>
                </div>
              </div>
              <Award className="h-6 w-6 text-[#F59E0B]" strokeWidth={1.75} />
            </div>
          )}

          {payload.stampProgress && (
            <div className="flex items-center justify-between rounded-xl border border-[#2A3441] bg-[#0D131F] px-5 py-4">
              <div className="flex items-center gap-3">
                <Stamp className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.75} />
                <div className="text-sm font-bold text-[#F1F5F9]">
                  来館スタンプを1つ獲得しました
                </div>
              </div>
              <span className="text-base font-bold text-[#F1F5F9] tabular-nums">
                {payload.stampProgress.current} / {payload.stampProgress.max} 個
              </span>
            </div>
          )}

          {payload.unlockedBadges && payload.unlockedBadges.length > 0 && (
            <div className="space-y-3">
              {payload.unlockedBadges.map((badge) => {
                const colors = BADGE_COLOR_CLASSES[badge.accentColor];
                return (
                  <div
                    key={badge.id}
                    className="flex items-center gap-4 rounded-xl border border-[#2A3441] bg-[#0D131F] px-5 py-4"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border ${colors.bg} ${colors.border} ${colors.text}`}
                    >
                      <BadgeIcon iconKey={badge.iconKey} className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-[#10B981]">
                        新規デジタルバッジ獲得
                      </div>
                      <div className="text-base font-bold text-[#F1F5F9]">
                        {badge.name}
                      </div>
                      <div className="text-xs text-[#94A3B8]">
                        {badge.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {payload.extraNote && (
            <div className="rounded-xl border border-[#2A3441] bg-[#0D131F] px-4 py-3 text-sm text-[#94A3B8]">
              {payload.extraNote}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-lg bg-[#38BDF8] py-3 text-base font-bold text-[#0D131F] transition-colors hover:bg-[#0EA5E9]"
        >
          確認して閉じる
        </button>
      </div>
    </div>
  );
};
