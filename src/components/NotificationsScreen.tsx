import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarClock,
  CheckCheck,
  CloudRain,
  Sparkles,
  Telescope,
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
        style: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1E3A8A]',
        icon: <Sparkles className="h-3.5 w-3.5" strokeWidth={1.75} />,
      };
    case '科学のお話':
      return {
        style: 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857]',
        icon: <Telescope className="h-3.5 w-3.5" strokeWidth={1.75} />,
      };
    case 'お得情報':
      return {
        style: 'border-[#FDE68A] bg-[#FFFBEB] text-[#B45309]',
        icon: <CloudRain className="h-3.5 w-3.5" strokeWidth={1.75} />,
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
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const selectedItem =
    notifications.find((n) => n.id === selectedId) ?? notifications[0];

  if (isDetailOpen && selectedItem) {
    const cat = getCategoryBadge(selectedItem.category);
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setIsDetailOpen(false)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-bold text-[#334155] transition-colors hover:bg-[#F8FAFC]"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
          <span>お知らせ一覧に戻る</span>
        </button>

        <article className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-bold ${cat.style}`}
            >
              {cat.icon}
              {selectedItem.category}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
              <CalendarClock className="h-3.5 w-3.5" strokeWidth={1.75} />
              {selectedItem.date}
            </span>
          </div>

          <h2 className="mt-3 text-base font-bold leading-snug text-[#0F172A]">
            {selectedItem.title}
          </h2>

          <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 text-sm leading-[1.7] text-[#0F172A]">
            {selectedItem.body}
          </div>

          <button
            type="button"
            onClick={() => onNavigateFromNotification(selectedItem)}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E3A8A] py-3 text-sm font-bold text-[#FFFFFF] transition-colors hover:bg-[#1E40AF]"
          >
            <span>{selectedItem.actionLabel}</span>
            <ArrowRight className="h-4 w-4" strokeWidth={2} />
          </button>
        </article>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* ヘッダー */}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#0F172A]">
            <Bell className="h-4 w-4 text-[#1E3A8A]" strokeWidth={1.75} />
            <span>お知らせ・イベント情報</span>
          </h2>
          <button
            type="button"
            disabled={unreadCount === 0}
            onClick={onMarkAllRead}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-bold transition-colors ${
              unreadCount > 0
                ? 'border-[#1E3A8A] bg-[#FFFFFF] text-[#1E3A8A] hover:bg-[#EFF6FF]'
                : 'cursor-not-allowed border-[#E2E8F0] bg-[#F8FAFC] text-[#94A3B8]'
            }`}
          >
            <CheckCheck className="h-3.5 w-3.5" strokeWidth={1.75} />
            <span>すべて既読（{unreadCount}）</span>
          </button>
        </div>
        <p className="mt-1 text-xs text-[#334155]">
          奥州宇宙遊学館の企画展・ガイドツアー・ワークショップ等の最新情報です。
        </p>
      </div>

      {/* お知らせリスト */}
      <div className="space-y-2.5">
        {notifications.map((item) => {
          const cat = getCategoryBadge(item.category);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectNotification(item.id);
                setIsDetailOpen(true);
              }}
              className={`w-full rounded-xl border p-4 text-left transition-colors ${
                item.isRead
                  ? 'border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC]'
                  : 'border-[#1E3A8A]/40 bg-[#EFF6FF]/40 hover:bg-[#EFF6FF]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-[11px] font-bold ${cat.style}`}
                >
                  {cat.icon}
                  {item.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-[#64748B]">{item.date}</span>
                  {!item.isRead && (
                    <span className="rounded bg-[#DC2626] px-1.5 py-0.5 text-[10px] font-bold text-[#FFFFFF]">
                      未読
                    </span>
                  )}
                </div>
              </div>

              <h3 className="mt-2 text-sm font-bold leading-snug text-[#0F172A]">
                {item.title}
              </h3>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#334155]">
                {item.summary}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
