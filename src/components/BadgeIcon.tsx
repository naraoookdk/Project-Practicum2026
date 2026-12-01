import React from 'react';
import { CloudRain, Globe, QrCode, Rocket, Sparkles } from 'lucide-react';
import type { Badge } from '../types';

interface BadgeIconProps {
  iconKey: Badge['iconKey'];
  className?: string;
}

// バッジ種別ごとの線画アイコン描画ヘルパー（ストローク幅 1.75px で統一）
export const BadgeIcon: React.FC<BadgeIconProps> = ({
  iconKey,
  className = 'h-6 w-6',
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

// バッジのアクセントカラー定義（発光表現を排し、明確な境界線と落ち着いた背景色で統一）
export const BADGE_COLOR_CLASSES: Record<
  Badge['accentColor'],
  {
    bg: string;
    border: string;
    text: string;
    chip: string;
  }
> = {
  cyan: {
    bg: 'bg-[#0EA5E9]/10',
    border: 'border-[#0EA5E9]/40',
    text: 'text-[#38BDF8]',
    chip: 'bg-[#0EA5E9]/15 text-[#38BDF8] border-[#0EA5E9]/40',
  },
  purple: {
    bg: 'bg-[#38BDF8]/10',
    border: 'border-[#38BDF8]/40',
    text: 'text-[#38BDF8]',
    chip: 'bg-[#38BDF8]/15 text-[#38BDF8] border-[#38BDF8]/40',
  },
  sky: {
    bg: 'bg-[#0EA5E9]/10',
    border: 'border-[#0EA5E9]/40',
    text: 'text-[#38BDF8]',
    chip: 'bg-[#0EA5E9]/15 text-[#38BDF8] border-[#0EA5E9]/40',
  },
  amber: {
    bg: 'bg-[#D97706]/15',
    border: 'border-[#D97706]/50',
    text: 'text-[#F59E0B]',
    chip: 'bg-[#D97706]/15 text-[#F59E0B] border-[#D97706]/50',
  },
  emerald: {
    bg: 'bg-[#10B981]/15',
    border: 'border-[#10B981]/40',
    text: 'text-[#10B981]',
    chip: 'bg-[#10B981]/15 text-[#10B981] border-[#10B981]/40',
  },
};
