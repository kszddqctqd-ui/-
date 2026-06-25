'use client';

import { DI_ZHI_CANG_GAN, getShiShen } from '@/lib/bazi';

export function HiddenStems({ gan, zhi, riGan }: { gan: string; zhi: string; riGan: string }) {
  const cangGan = DI_ZHI_CANG_GAN[zhi] || [];
  if (cangGan.length === 0) return null;

  return (
    <div className="flex justify-center gap-2 text-[10px]">
      {cangGan.map((cg) => (
        <span key={cg} className="text-paper-dark/45">
          {cg} <span className="text-paper-dark/25">({getShiShen(cg, riGan)})</span>
        </span>
      ))}
    </div>
  );
}
