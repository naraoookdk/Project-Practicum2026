import React from 'react';

// 落ち着いた深い夜空の単色背景（過度なアニメーションやぼかしを排し、視認性を最優先）
export const StarfieldBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#0D131F]"
    />
  );
};
