import React from 'react';
import {
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  CloudRain,
  Crown,
  Gift,
  Lock,
  Stamp,
  Star,
  Ticket,
} from 'lucide-react';
import type { Badge, Coupon, Rank, VisitRecord } from '../types';
import { BADGE_COLOR_CLASSES, BadgeIcon } from './BadgeIcon';

interface MemberCardScreenProps {
  memberId: string;
  userName: string;
  gradeLabel: string;
  rank: Rank;
  totalEarnedPoints: number;
  availablePoints: number;
  stamps: number;
  maxStamps: number;
  badges: Badge[];
  favoriteBadgeIds: string[];
  onToggleFavoriteBadge: (badgeId: string) => void;
  coupons: Coupon[];
  onExchangeCoupon: (couponId: string) => void;
  onOpenCoupon: (coupon: Coupon) => void;
  visitHistory: VisitRecord[];
  hasCheckedInToday: boolean;
  onRainyDayCheckIn: () => void;
}

const MemberQrSvg: React.FC = () => {
  const cells = [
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
    <svg
      viewBox="0 0 90 90"
      className="h-16 w-16 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-1"
      aria-label="入館受付用QRコード"
    >
      {cells.map((filled, idx) => {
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
  );
};

export const MemberCardScreen: React.FC<MemberCardScreenProps> = ({
  memberId,
  userName,
  gradeLabel,
  rank,
  totalEarnedPoints,
  availablePoints,
  stamps,
  maxStamps,
  badges,
  favoriteBadgeIds,
  onToggleFavoriteBadge,
  coupons,
  onExchangeCoupon,
  onOpenCoupon,
  visitHistory,
  hasCheckedInToday,
  onRainyDayCheckIn,
}) => {
  const isGold = rank === 'ゴールド';
  const favoriteBadges = favoriteBadgeIds
    .map((id) => badges.find((b) => b.id === id && b.unlocked))
    .filter((b): b is Badge => Boolean(b));

  return (
    <div className="space-y-4">
      {/* デジタル会員証カード */}
      <section
        className={`rounded-xl border bg-[#FFFFFF] p-4 ${
          isGold ? 'border-[#D97706]' : 'border-[#E2E8F0]'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-3">
          <div>
            <div className="text-[10px] font-bold tracking-wider text-[#64748B] uppercase">
              OSHU SPACE MUSEUM
            </div>
            <div className="text-sm font-bold text-[#0F172A]">
              デジタル会員証
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded border px-2.5 py-1 text-xs font-bold ${
              isGold
                ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#334155]'
            }`}
          >
            {isGold ? (
              <Crown className="h-3.5 w-3.5" strokeWidth={1.75} />
            ) : (
              <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
            )}
            {rank}会員
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-base font-bold text-[#0F172A]">
              {userName}{' '}
              <span className="text-xs font-normal text-[#334155]">
                （{gradeLabel}）
              </span>
            </div>
            <div className="font-mono text-xs font-bold text-[#334155]">
              ID: {memberId}
            </div>
          </div>
          <MemberQrSvg />
        </div>

        {/* 累計獲得ポイント & 利用可能ポイント */}
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              累計獲得ポイント
            </div>
            <div className="mt-0.5 text-lg font-bold text-[#B45309] tabular-nums">
              {totalEarnedPoints}{' '}
              <span className="text-xs font-medium text-[#334155]">pt</span>
            </div>
          </div>
          <div className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-2.5">
            <div className="text-[11px] font-medium text-[#64748B]">
              利用可能ポイント
            </div>
            <div className="mt-0.5 text-lg font-bold text-[#1E3A8A] tabular-nums">
              {availablePoints}{' '}
              <span className="text-xs font-medium text-[#334155]">pt</span>
            </div>
          </div>
        </div>

        {/* お気に入りバッジ */}
        <div className="mt-4 border-t border-[#F1F5F9] pt-3">
          <div className="text-[11px] font-bold text-[#64748B]">
            お気に入りバッジ（最大3つ）
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {favoriteBadges.length > 0 ? (
              favoriteBadges.map((badge) => (
                <span
                  key={badge.id}
                  className="inline-flex items-center gap-1 rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-bold text-[#0F172A]"
                >
                  <BadgeIcon
                    iconKey={badge.iconKey}
                    className="h-3.5 w-3.5 text-[#1E3A8A]"
                  />
                  {badge.name}
                </span>
              ))
            ) : (
              <span className="text-xs text-[#64748B]">
                下のコレクションから設定できます
              </span>
            )}
          </div>
        </div>

        {/* 来館スタンプカード */}
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5 text-[#0F172A]">
              <Stamp className="h-4 w-4 text-[#1E3A8A]" strokeWidth={1.75} />
              来館スタンプ（5個で記念品）
            </span>
            <span className="text-[#B45309] tabular-nums">
              {stamps} / {maxStamps} 個
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-5 gap-2">
            {Array.from({ length: maxStamps }).map((_, idx) => {
              const stamped = idx < stamps;
              return (
                <div
                  key={idx}
                  className={`flex h-10 items-center justify-center rounded-lg border ${
                    stamped
                      ? 'border-[#D97706] bg-[#FFFBEB] text-[#B45309]'
                      : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#94A3B8]'
                  }`}
                >
                  {stamped ? (
                    <Star
                      className="h-4 w-4 fill-[#D97706] text-[#D97706]"
                      strokeWidth={1.75}
                    />
                  ) : (
                    <span className="text-xs font-bold">{idx + 1}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 受付チェックイン（雨の日来館デモ） */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]">
            <CloudRain className="h-4 w-4" strokeWidth={1.75} />
            本日は雨の日ボーナスデー
          </span>
          <span className="rounded border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[10px] font-bold text-[#334155]">
            DEMO
          </span>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[#334155]">
          受付で会員証をスキャンすると、来館ポイント2倍（+20pt）と限定バッジ「雨の日来館マスター」を獲得できます。
        </p>
        <button
          type="button"
          onClick={onRainyDayCheckIn}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg border py-2.5 text-xs font-bold transition-colors ${
            hasCheckedInToday
              ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]'
              : 'border-[#1E3A8A] bg-[#FFFFFF] text-[#1E3A8A] hover:bg-[#EFF6FF]'
          }`}
        >
          <Building2 className="h-4 w-4" strokeWidth={1.75} />
          <span>
            {hasCheckedInToday
              ? '本日の雨の日チェックイン完了（再表示）'
              : '受付で入館スキャン（雨の日来館デモ）'}
          </span>
        </button>
      </section>

      {/* デジタルバッジコレクション */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
            <Award className="h-4 w-4 text-[#1E3A8A]" strokeWidth={1.75} />
            <span>デジタルバッジ</span>
          </h3>
          <span className="text-xs font-bold text-[#64748B]">
            展示中 {favoriteBadgeIds.length} / 3
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {badges.map((badge) => {
            const colors = BADGE_COLOR_CLASSES[badge.accentColor];
            const isFavorite = favoriteBadgeIds.includes(badge.id);

            return (
              <button
                key={badge.id}
                type="button"
                disabled={!badge.unlocked}
                onClick={() => onToggleFavoriteBadge(badge.id)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition-colors ${
                  badge.unlocked
                    ? isFavorite
                      ? 'border-[#D97706] bg-[#FFFBEB]/40'
                      : 'border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC]'
                    : 'cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] opacity-60'
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                    badge.unlocked
                      ? `${colors.bg} ${colors.border} ${colors.text}`
                      : 'border-[#E2E8F0] bg-[#FFFFFF] text-[#94A3B8]'
                  }`}
                >
                  {badge.unlocked ? (
                    <BadgeIcon iconKey={badge.iconKey} className="h-5 w-5" />
                  ) : (
                    <Lock className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-[#0F172A]">
                      {badge.name}
                    </h4>
                    {badge.unlocked && isFavorite && (
                      <span className="rounded border border-[#D97706] bg-[#FFFBEB] px-1.5 py-0.5 text-[10px] font-bold text-[#B45309]">
                        展示中
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#334155]">
                    {badge.unlocked
                      ? badge.description
                      : `獲得条件：${badge.unlockCondition}`}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* ポイント交換・特典クーポン */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
            <Gift className="h-4 w-4 text-[#B45309]" strokeWidth={1.75} />
            <span>特典クーポン交換</span>
          </h3>
          <span className="text-xs font-bold text-[#1E3A8A]">
            残高：{availablePoints} pt
          </span>
        </div>

        <div className="mt-3 space-y-2.5">
          {coupons.map((coupon) => {
            const canAfford = availablePoints >= coupon.costPoints;
            return (
              <div
                key={coupon.id}
                className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded border border-[#E2E8F0] bg-[#FFFFFF] px-2 py-0.5 text-[11px] font-bold text-[#334155]">
                    {coupon.subtitle}
                  </span>
                  {coupon.isOwned && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#047857]">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                      {coupon.isUsed ? '使用済み' : '保有中'}
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-sm font-bold text-[#0F172A]">
                  {coupon.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#334155]">
                  {coupon.description}
                </p>

                <div className="mt-3">
                  {coupon.isOwned ? (
                    <button
                      type="button"
                      onClick={() => onOpenCoupon(coupon)}
                      className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#1E3A8A] bg-[#FFFFFF] py-2 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-[#EFF6FF]"
                    >
                      <Ticket className="h-4 w-4" strokeWidth={1.75} />
                      <span>
                        {coupon.isUsed
                          ? 'クーポンを表示（使用済）'
                          : 'クーポンを提示する'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onExchangeCoupon(coupon.id)}
                      className={`flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-colors ${
                        canAfford
                          ? 'bg-[#1E3A8A] text-[#FFFFFF] hover:bg-[#1E40AF]'
                          : 'cursor-not-allowed border border-[#E2E8F0] bg-[#FFFFFF] text-[#94A3B8]'
                      }`}
                    >
                      <Gift className="h-4 w-4" strokeWidth={1.75} />
                      <span>
                        {canAfford
                          ? `${coupon.costPoints} pt で交換する`
                          : `あと ${coupon.costPoints - availablePoints} pt 必要`}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 来館履歴 */}
      <section className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
          <Calendar className="h-4 w-4 text-[#1E3A8A]" strokeWidth={1.75} />
          <span>来館履歴</span>
        </h3>
        <div className="mt-3 divide-y divide-[#F1F5F9] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
          {visitHistory.map((record) => (
            <div
              key={record.id}
              className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs"
            >
              <div>
                <div className="font-bold text-[#0F172A]">{record.date}</div>
                <div className="text-[11px] text-[#334155]">{record.label}</div>
              </div>
              <span className="shrink-0 font-bold text-[#B45309] tabular-nums">
                +{record.pointsEarned} pt
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
