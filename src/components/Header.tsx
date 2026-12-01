import React from 'react';
import {
  Award,
  Bell,
  Compass,
  CreditCard,
  Crown,
  RotateCcw,
  Telescope,
} from 'lucide-react';
import type { Rank, TabId } from '../types';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  unreadCount: number;
  userName: string;
  gradeLabel: string;
  rank: Rank;
  points: number;
  onResetDemo: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  unreadCount,
  userName,
  gradeLabel,
  rank,
  points,
  onResetDemo,
}) => {
  const isGold = rank === 'ゴールド';

  const navItems: {
    id: TabId;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    {
      id: 'quiz',
      label: 'クイズに挑戦（学習・展示連動）',
      icon: <Compass className="h-5 w-5" strokeWidth={1.75} />,
    },
    {
      id: 'card',
      label: 'デジタル会員証・バッジ',
      icon: <CreditCard className="h-5 w-5" strokeWidth={1.75} />,
    },
    {
      id: 'notifications',
      label: 'お知らせ・イベント通知',
      icon: <Bell className="h-5 w-5" strokeWidth={1.75} />,
      badge: unreadCount,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#2A3441] bg-[#0D131F]">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-8">
        {/* アプリロゴ＆タイトル */}
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#2A3441] bg-[#161F30] text-[#38BDF8]">
            <Telescope className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-xs font-medium tracking-wider text-[#94A3B8]">
                OSHU SPACE LEARNING PORTAL
              </span>
              <button
                type="button"
                onClick={onResetDemo}
                title="デモを初期状態（90pt・シルバー）に戻す"
                className="inline-flex items-center gap-1 rounded border border-[#2A3441] bg-[#161F30] px-2 py-0.5 text-[11px] font-medium text-[#94A3B8] transition-colors hover:border-[#38BDF8] hover:text-[#F1F5F9]"
              >
                <RotateCcw className="h-3 w-3" strokeWidth={1.75} />
                <span>初期化</span>
              </button>
            </div>
            <h1 className="text-lg font-bold tracking-tight text-[#F1F5F9] xl:text-xl">
              奥州宇宙遊学館 学習＆会員ポータル
            </h1>
          </div>
        </div>

        {/* ナビゲーションタブ（3画面切り替え） */}
        <nav
          aria-label="メインナビゲーション"
          className="order-3 flex w-full flex-wrap items-center gap-2 lg:order-2 lg:w-auto"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex flex-1 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-bold transition-colors lg:flex-initial ${
                  isActive
                    ? 'border-[#38BDF8] bg-[#161F30] text-[#F1F5F9]'
                    : 'border-transparent bg-transparent text-[#94A3B8] hover:border-[#2A3441] hover:bg-[#161F30] hover:text-[#F1F5F9]'
                }`}
              >
                <span className={isActive ? 'text-[#38BDF8]' : 'text-[#94A3B8]'}>
                  {item.icon}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="ml-1 inline-flex min-w-[22px] items-center justify-center rounded-full bg-[#EF4444] px-1.5 py-0.5 text-xs font-bold text-[#F1F5F9]">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* 右端：ユーザー簡易ステータス */}
        <div className="order-2 flex items-center gap-4 rounded-xl border border-[#2A3441] bg-[#161F30] px-4 py-2.5 lg:order-3">
          <div className="text-right">
            <div className="text-sm font-bold text-[#F1F5F9]">
              {userName}{' '}
              <span className="text-xs font-normal text-[#94A3B8]">
                / {gradeLabel}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-end gap-2.5">
              <span
                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 text-xs font-bold ${
                  isGold
                    ? 'border-[#D97706] bg-[#D97706]/15 text-[#F59E0B]'
                    : 'border-[#2A3441] bg-[#0D131F] text-[#F1F5F9]'
                }`}
              >
                {isGold ? (
                  <Crown className="h-3.5 w-3.5" strokeWidth={1.75} />
                ) : (
                  <Award className="h-3.5 w-3.5" strokeWidth={1.75} />
                )}
                {rank}ランク
              </span>
              <span className="text-sm font-bold text-[#38BDF8] tabular-nums">
                {points} <span className="text-xs font-medium">pt</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
