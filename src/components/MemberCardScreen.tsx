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
  Sparkles,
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
  points: number;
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

// 受付用QRコードSVGパターン（会員番号と連動した見た目）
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
      className="h-20 w-20 rounded-lg border border-[#2A3441] bg-[#F1F5F9] p-1.5"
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
            rx="1.5"
            fill="#0D131F"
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
  points,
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
    <div className="space-y-6">
      {/* 上部：デジタル会員証カード＆チェックインデモ */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* デジタル会員証カード（左7カラム） */}
        <div className="lg:col-span-7">
          <div
            className={`rounded-xl border bg-[#161F30] p-6 ${
              isGold ? 'border-[#D97706]' : 'border-[#2A3441]'
            }`}
          >
            {/* カードヘッダー：種別とランク */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#2A3441] pb-4">
              <div>
                <div className="text-xs font-bold tracking-wider text-[#94A3B8] uppercase">
                  OSHU SPACE MUSEUM MEMBER CARD
                </div>
                <div className="mt-1 text-sm font-bold text-[#F1F5F9]">
                  奥州宇宙遊学館 デジタル会員証
                </div>
              </div>
              <span
                className={`inline-flex items-center gap-1.5 rounded border px-3 py-1 text-xs font-bold ${
                  isGold
                    ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                    : 'border-[#2A3441] bg-[#0D131F] text-[#F1F5F9]'
                }`}
              >
                {isGold ? (
                  <Crown className="h-4 w-4" strokeWidth={1.75} />
                ) : (
                  <Award className="h-4 w-4" strokeWidth={1.75} />
                )}
                {rank}会員
              </span>
            </div>

            {/* 会員情報グリッド（氏名・ID・ポイント・QRコード） */}
            <div className="mt-5 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
              <div className="space-y-3 sm:col-span-8">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#94A3B8]">氏名</div>
                    <div className="mt-0.5 text-xl font-bold text-[#F1F5F9]">
                      {userName}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#94A3B8]">
                      区分・学年
                    </div>
                    <div className="mt-0.5 text-base font-bold text-[#F1F5F9]">
                      {gradeLabel}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#94A3B8]">
                      会員番号
                    </div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-[#F1F5F9]">
                      {memberId}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-[#94A3B8]">
                      保有ポイント
                    </div>
                    <div className="mt-0.5 text-2xl font-bold text-[#38BDF8] tabular-nums">
                      {points}{' '}
                      <span className="text-sm font-medium text-[#94A3B8]">
                        pt
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-start gap-2 sm:col-span-4 sm:items-end">
                <MemberQrSvg />
                <span className="text-[11px] font-medium text-[#94A3B8]">
                  受付提示用QRコード
                </span>
              </div>
            </div>

            {/* お気に入りバッジ表示エリア（最大3つ） */}
            <div className="mt-6 border-t border-[#2A3441] pt-4">
              <div className="text-xs font-bold text-[#94A3B8]">
                お気に入りバッジ（プロフィール展示中）
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {favoriteBadges.length > 0 ? (
                  favoriteBadges.map((badge) => (
                    <span
                      key={badge.id}
                      className="inline-flex items-center gap-1.5 rounded border border-[#2A3441] bg-[#0D131F] px-3 py-1 text-xs font-bold text-[#F1F5F9]"
                    >
                      <BadgeIcon
                        iconKey={badge.iconKey}
                        className="h-3.5 w-3.5 text-[#38BDF8]"
                      />
                      {badge.name}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#94A3B8]">
                    下のコレクションから最大3つまで設定できます
                  </span>
                )}
              </div>
            </div>

            {/* 来館スタンプカード（5個で特典交換） */}
            <div className="mt-6 rounded-xl border border-[#2A3441] bg-[#0D131F] p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-bold text-[#F1F5F9]">
                  <Stamp className="h-4 w-4 text-[#38BDF8]" strokeWidth={1.75} />
                  <span>来館スタンプカード（5個で特別記念品と交換）</span>
                </div>
                <span className="text-sm font-bold text-[#F59E0B] tabular-nums">
                  {stamps} / {maxStamps} 個
                </span>
              </div>
              <div className="mt-3 grid grid-cols-5 gap-3">
                {Array.from({ length: maxStamps }).map((_, idx) => {
                  const stamped = idx < stamps;
                  return (
                    <div
                      key={idx}
                      className={`flex h-12 items-center justify-center rounded-lg border ${
                        stamped
                          ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                          : 'border-[#2A3441] bg-[#161F30] text-[#94A3B8]'
                      }`}
                    >
                      {stamped ? (
                        <div className="flex flex-col items-center">
                          <Star
                            className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                            strokeWidth={1.75}
                          />
                          <span className="text-[10px] font-bold">済</span>
                        </div>
                      ) : (
                        <span className="text-xs font-bold">{idx + 1}</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* 右5カラム：受付で入館スキャン（デモ用） */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-[#2A3441] bg-[#0D131F] px-2 py-0.5 text-xs font-bold text-[#F1F5F9]">
                  DEMO
                </span>
                <span className="inline-flex items-center gap-1.5 rounded border border-[#38BDF8]/40 bg-[#38BDF8]/10 px-2.5 py-0.5 text-xs font-bold text-[#38BDF8]">
                  <CloudRain className="h-3.5 w-3.5" strokeWidth={1.75} />
                  本日は雨の日ボーナスデー
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-[#F1F5F9]">
                遊学館 受付チェックイン体験
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                遊学館の受付でデジタル会員証をスキャンした際の動作を体験できます。雨の日の来館特典としてポイント2倍と限定バッジが付与されます。
              </p>

              <ul className="mt-4 space-y-2.5 rounded-xl border border-[#2A3441] bg-[#0D131F] p-4 text-sm text-[#F1F5F9]">
                <li className="flex items-center gap-2.5">
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-[#38BDF8]"
                    strokeWidth={1.75}
                  />
                  <span>来館ポイント +20 pt（雨の日2倍）</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Crown
                    className="h-4 w-4 shrink-0 text-[#F59E0B]"
                    strokeWidth={1.75}
                  />
                  <span>100 pt 到達で「ゴールドランク」へ昇格</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Stamp
                    className="h-4 w-4 shrink-0 text-[#38BDF8]"
                    strokeWidth={1.75}
                  />
                  <span>来館スタンプ +1個 押印</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <CloudRain
                    className="h-4 w-4 shrink-0 text-[#38BDF8]"
                    strokeWidth={1.75}
                  />
                  <span>限定「雨の日来館マスター」バッジ獲得</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onRainyDayCheckIn}
              className={`mt-6 flex w-full items-center justify-center gap-2.5 rounded-lg border px-5 py-3.5 text-sm font-bold transition-colors ${
                hasCheckedInToday
                  ? 'border-[#10B981]/50 bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20'
                  : 'border-[#38BDF8] bg-[#0D131F] text-[#38BDF8] hover:bg-[#38BDF8]/10'
              }`}
            >
              <Building2 className="h-4 w-4" strokeWidth={1.75} />
              <span>
                {hasCheckedInToday
                  ? '本日の雨の日チェックイン完了（結果を再表示）'
                  : '受付で入館スキャン（雨の日来館デモ）'}
              </span>
              <span className="rounded bg-[#2A3441] px-1.5 py-0.5 text-[10px] font-bold text-[#F1F5F9]">
                DEMO
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 中部：デジタルバッジコレクション（お気に入りバッジ展示） */}
      <section className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#F1F5F9]">
              <Award className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.75} />
              <span>デジタルバッジコレクション</span>
            </h3>
            <p className="mt-1 text-sm text-[#94A3B8]">
              獲得したバッジを選択すると、会員証カードに表示する「お気に入りバッジ（最大3つ）」に設定できます。
            </p>
          </div>
          <span className="rounded border border-[#2A3441] bg-[#0D131F] px-3 py-1.5 text-xs font-bold text-[#F1F5F9]">
            展示中：{favoriteBadgeIds.length} / 3
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {badges.map((badge) => {
            const colors = BADGE_COLOR_CLASSES[badge.accentColor];
            const isFavorite = favoriteBadgeIds.includes(badge.id);

            return (
              <button
                key={badge.id}
                type="button"
                disabled={!badge.unlocked}
                onClick={() => onToggleFavoriteBadge(badge.id)}
                className={`relative flex flex-col items-start rounded-xl border p-4 text-left transition-colors ${
                  badge.unlocked
                    ? isFavorite
                      ? 'border-[#D97706] bg-[#0D131F]'
                      : 'border-[#2A3441] bg-[#0D131F] hover:border-[#38BDF8]'
                    : 'cursor-not-allowed border-[#2A3441] bg-[#0D131F]/50 opacity-60'
                }`}
              >
                {badge.unlocked && isFavorite && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded border border-[#D97706] bg-[#D97706]/15 px-2 py-0.5 text-[10px] font-bold text-[#F59E0B]">
                    <Star className="h-3 w-3 fill-[#F59E0B]" strokeWidth={1.75} />
                    展示中
                  </span>
                )}

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg border ${
                    badge.unlocked
                      ? `${colors.bg} ${colors.border} ${colors.text}`
                      : 'border-[#2A3441] bg-[#161F30] text-[#94A3B8]'
                  }`}
                >
                  {badge.unlocked ? (
                    <BadgeIcon iconKey={badge.iconKey} className="h-5 w-5" />
                  ) : (
                    <Lock className="h-5 w-5" strokeWidth={1.75} />
                  )}
                </div>

                <h4 className="mt-3 text-base font-bold text-[#F1F5F9]">
                  {badge.name}
                </h4>

                {badge.unlocked ? (
                  <>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {badge.description}
                    </p>
                    <div className="mt-auto pt-3 text-[11px] font-bold text-[#38BDF8]">
                      獲得日：{badge.unlockedAt}
                    </div>
                  </>
                ) : (
                  <div className="mt-2 rounded-lg border border-[#2A3441] bg-[#161F30] p-2.5 text-xs text-[#94A3B8]">
                    <span className="font-bold text-[#F59E0B]">獲得条件：</span>
                    {badge.unlockCondition}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 下部：ポイント交換・特典クーポン一覧 ＆ 来館履歴リスト */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* ポイント交換・特典クーポン一覧（左7カラム） */}
        <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#F1F5F9]">
              <Gift className="h-5 w-5 text-[#F59E0B]" strokeWidth={1.75} />
              <span>ポイント交換・特典クーポン</span>
            </h3>
            <span className="rounded border border-[#2A3441] bg-[#0D131F] px-3 py-1 text-xs font-bold text-[#38BDF8]">
              利用可能ポイント：{points} pt
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {coupons.map((coupon) => {
              const canAfford = points >= coupon.costPoints;
              return (
                <div
                  key={coupon.id}
                  className="flex flex-col justify-between rounded-xl border border-[#2A3441] bg-[#0D131F] p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded border border-[#2A3441] bg-[#161F30] px-2 py-0.5 text-[11px] font-bold text-[#94A3B8]">
                        {coupon.subtitle}
                      </span>
                      {coupon.isOwned && (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#10B981]">
                          <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                          {coupon.isUsed ? '使用済み' : '保有中'}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2.5 text-base font-bold text-[#F1F5F9]">
                      {coupon.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                      {coupon.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    {coupon.isOwned ? (
                      <button
                        type="button"
                        onClick={() => onOpenCoupon(coupon)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#38BDF8] bg-[#161F30] py-2.5 text-sm font-bold text-[#38BDF8] transition-colors hover:bg-[#38BDF8]/10"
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
                        className={`flex w-full items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition-colors ${
                          canAfford
                            ? 'bg-[#38BDF8] text-[#0D131F] hover:bg-[#0EA5E9]'
                            : 'cursor-not-allowed border border-[#2A3441] bg-[#161F30] text-[#94A3B8]/60'
                        }`}
                      >
                        <Gift className="h-4 w-4" strokeWidth={1.75} />
                        <span>
                          {canAfford
                            ? `${coupon.costPoints} pt で交換する`
                            : `あと ${coupon.costPoints - points} pt 必要`}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 来館履歴リスト（右5カラム） */}
        <div className="rounded-xl border border-[#2A3441] bg-[#161F30] p-6 lg:col-span-5">
          <h3 className="flex items-center gap-2 text-lg font-bold text-[#F1F5F9]">
            <Calendar className="h-5 w-5 text-[#38BDF8]" strokeWidth={1.75} />
            <span>来館履歴</span>
          </h3>
          <p className="mt-1 text-xs text-[#94A3B8]">
            遊学館の来館記録と獲得ポイントの一覧です。
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-[#2A3441] bg-[#0D131F]">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#2A3441] bg-[#161F30] text-xs font-bold text-[#94A3B8]">
                <tr>
                  <th className="px-4 py-3">来館日</th>
                  <th className="px-4 py-3">内容</th>
                  <th className="px-4 py-3 text-right">獲得pt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#2A3441]">
                {visitHistory.map((record) => (
                  <tr
                    key={record.id}
                    className={
                      record.isRainyDay
                        ? 'bg-[#38BDF8]/5'
                        : 'hover:bg-[#161F30]/60'
                    }
                  >
                    <td className="px-4 py-3 font-bold whitespace-nowrap text-[#F1F5F9]">
                      {record.date}
                    </td>
                    <td className="px-4 py-3 text-xs text-[#94A3B8]">
                      {record.label}
                    </td>
                    <td className="px-4 py-3 text-right font-bold whitespace-nowrap text-[#F59E0B] tabular-nums">
                      +{record.pointsEarned} pt
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
