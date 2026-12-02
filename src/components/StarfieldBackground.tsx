import React from 'react';

// PC閲覧時の外側背景（落ち着いたライトグレー）
export const StarfieldBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#E2E8F0]"
    />
  );
};
