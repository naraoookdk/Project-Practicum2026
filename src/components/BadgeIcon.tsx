import React from 'react';
import { CloudRain, Globe, QrCode, Rocket, Sparkles } from 'lucide-react';
import type { Badge } from '../types';

interface BadgeIconProps {
  iconKey: Badge['iconKey'];
  className?: string;
}

// バッジ種別ごとの線画アイコン描画ヘルパー（ストローク幅 1.75px 統一）
export const BadgeIcon: React.FC<BadgeIconProps> = ({
  iconKey,
  className = 'h-5 w-5',
}) => {
  const strokeWidth = 1.75;
  switch (iconKey) {
    case 'rocket':
      return <Rocket className={className} strokeWidth={strokeWidth} />;
    case 'sparkles':
      return <Sparkles className={className} strokeWidth={strokeWidth} />;
    case 'rain':
      return <CloudRain className={className} strokeWidth={strokeWidth} />;
    case 'qr':
      return <QrCode className={className} strokeWidth={strokeWidth} />;
    case 'globe':
      return <Globe className={className} strokeWidth={strokeWidth} />;
  }
};

// 白基調UI向けのバッジアクセントカラー定義
export const BADGE_COLOR_CLASSES: Record<
  Badge['accentColor'],
  {
    bg: string;
    border: string;
    text: string;
  }
> = {
  navy: {
    bg: 'bg-[#EFF6FF]',
    border: 'border-[#BFDBFE]',
    text: 'text-[#1E3A8A]',
  },
  gold: {
    bg: 'bg-[#FFFBEB]',
    border: 'border-[#FDE68A]',
    text: 'text-[#B45309]',
  },
  emerald: {
    bg: 'bg-[#ECFDF5]',
    border: 'border-[#A7F3D0]',
    text: 'text-[#047857]',
  },
  slate: {
    bg: 'bg-[#F8FAFC]',
    border: 'border-[#E2E8F0]',
    text: 'text-[#334155]',
  },
};
