import React from 'react';
import { Bell, Compass, CreditCard } from 'lucide-react';
import type { TabId } from '../types';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadCount: number;
}

// スマホ画面下部固定タブバー（クイズ / 会員証 / お知らせ）
export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  onSelectTab,
  unreadCount,
}) => {
  const navItems: {
    id: TabId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: 'quiz',
      label: 'クイズ',
      icon: <Compass className="h-5 w-5" strokeWidth={1.75} />,
    },
    {
      id: 'card',
      label: '会員証',
      icon: <CreditCard className="h-5 w-5" strokeWidth={1.75} />,
    },
    {
      id: 'notifications',
      label: 'お知らせ',
      icon: <Bell className="h-5 w-5" strokeWidth={1.75} />,
      badge: unreadCount,
    },
  ];

  return (
    <nav
      aria-label="メインナビゲーション"
      className="shrink-0 border-t border-[#E2E8F0] bg-[#FFFFFF] px-2 py-1.5"
    >
      <div className="grid grid-cols-3 gap-1">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 text-xs font-bold transition-colors ${
                isActive
                  ? 'bg-[#EFF6FF] text-[#1E3A8A]'
                  : 'text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
              }`}
            >
              <div className="relative">
                {item.icon}
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-[#DC2626] px-1 text-[10px] font-bold text-[#FFFFFF]">
                    {item.badge}
                  </span>
                )}
              </div>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
