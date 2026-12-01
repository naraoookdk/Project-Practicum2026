import React from 'react';
import {
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCheck,
  CloudRain,
  Flame,
  GraduationCap,
  MailOpen,
  Sparkles,
} from 'lucide-react';
import type { NotificationItem } from '../types';

interface NotificationsScreenProps {
  notifications: NotificationItem[];
  selectedId: string;
  onSelectNotification: (id: string) => void;
  onMarkAllRead: () => void;
  onNavigateFromNotification: (item: NotificationItem) => void;
}

const getCategoryBadge = (category: NotificationItem['category']) => {
  switch (category) {
    case 'イベント':
      return {
        style: 'border-[#38BDF8]/40 bg-[#38BDF8]/10 text-[#38BDF8]',
        icon: <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />,
      };
    case 'お得情報':
      return {
        style: 'border-[#D97706]/50 bg-[#D97706]/10 text-[#F59E0B]',
        icon: <CloudRain className="h-3.5 w-3.5" strokeWidth={1.75} />,
      };
    case '学習記録':
      return {
        style: 'border-[#10B981]/40 bg-[#10B981]/10 text-[#10B981]',
        icon: <Flame className="h-3.5 w-3.5" strokeWidth={1.75} />,
      };
    case '新着クイズ':
      return {
        style: 'border-[#0EA5E9]/40 bg-[#0EA5E9]/10 text-[#38BDF8]',
        icon: <GraduationCap className="h-3.5 w-3.5" strokeWidth={1.75} />,
      };
  }
};

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  notifications,
  selectedId,
  onSelectNotification,
  onMarkAllRead,
  onNavigateFromNotification,
}) => {
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const selectedItem =
    notifications.find((n) => n.id === selectedId) ?? notifications[0];

  return (
    <div className="space-y-6">
      {/* ヘッダーバー */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#2A3441] bg-[#161F30] p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#2A3441] bg-[#0D131F] text-[#38BDF8]">
            <Bell className="h-5 w-5" strokeWidth={1.75} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#F1F5F9]">
              お知らせ・イベント通知
            </h2>
            <p className="mt-0.5 text-sm text-[#94A3B8]">
              観望会イベントや雨の日ポイント2倍デーなど、来館・学習に関するお知らせを確認できます。
            </p>
          </div>
        </div>

        <button
          type="button"
          disabled={unreadCount === 0}
          onClick={onMarkAllRead}
          className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-bold transition-colors ${
            unreadCount > 0
              ? 'border-[#38BDF8] bg-[#0D131F] text-[#38BDF8] hover:bg-[#38BDF8]/10'
              : 'cursor-not-allowed border-[#2A3441] bg-[#0D131F] text-[#94A3B8]/50'
          }`}
        >
          <CheckCheck className="h-4 w-4" strokeWidth={1.75} />
          <span>すべて既読にする（未読 {unreadCount}件）</span>
        </button>
      </div>

      {/* 2カラム：左リスト / 右詳細 */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* 通知リスト（左5カラム） */}
        <div className="space-y-3 lg:col-span-5">
          {notifications.map((item) => {
            const isSelected = selectedItem?.id === item.id;
            const cat = getCategoryBadge(item.category);

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectNotification(item.id)}
                className={`w-full rounded-xl border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-[#38BDF8] bg-[#161F30]'
                    : item.isRead
                      ? 'border-[#2A3441] bg-[#161F30]/60 hover:border-[#94A3B8]/50 hover:bg-[#161F30]'
                      : 'border-[#D97706]/60 bg-[#161F30] hover:border-[#F59E0B]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-2 py-0.5 text-xs font-bold ${cat.style}`}
                  >
                    {cat.icon}
                    {item.category}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#94A3B8]">{item.date}</span>
                    {!item.isRead && (
                      <span className="inline-flex items-center rounded bg-[#EF4444] px-2 py-0.5 text-[11px] font-bold text-[#F1F5F9]">
                        未読
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#F1F5F9]">
                  {item.title}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#94A3B8]">
                  {item.summary}
                </p>
              </button>
            );
          })}
        </div>

        {/* 通知詳細エリア（右7カラム） */}
        <div className="lg:col-span-7">
          {selectedItem ? (
            <div className="flex h-full flex-col justify-between rounded-xl border border-[#2A3441] bg-[#161F30] p-6 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs font-bold ${
                      getCategoryBadge(selectedItem.category).style
                    }`}
                  >
                    {getCategoryBadge(selectedItem.category).icon}
                    {selectedItem.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#94A3B8]">
                    <CalendarClock className="h-4 w-4" strokeWidth={1.75} />
                    {selectedItem.date}
                  </span>
                </div>

                <h3 className="mt-4 text-xl leading-snug font-bold text-[#F1F5F9] sm:text-2xl">
                  {selectedItem.title}
                </h3>

                <div className="mt-5 rounded-xl border border-[#2A3441] bg-[#0D131F] p-5 text-base leading-[1.7] text-[#F1F5F9]">
                  {selectedItem.body}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#2A3441] pt-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#94A3B8]">
                  <MailOpen
                    className="h-4 w-4 text-[#10B981]"
                    strokeWidth={1.75}
                  />
                  <span>既読になりました</span>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateFromNotification(selectedItem)}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#38BDF8] px-5 py-3 text-sm font-bold text-[#0D131F] transition-colors hover:bg-[#0EA5E9]"
                >
                  <span>{selectedItem.actionLabel}</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={2} />
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
