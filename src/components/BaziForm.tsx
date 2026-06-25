'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { calculateBaZi, type BaZiResult } from '@/lib/bazi';
import { ZhuPan } from './ZhuPan';
import { WuXingChart } from './WuXingChart';
import { MusicToggle } from './MusicToggle';
import { ShareButton } from './ShareButton';
import { BgTemple, BgRadial, BgGoldTop } from './BgLayers';
import { FloatingParticles } from './FloatingParticles';

type Gender = '男' | '女';

const MIN_YEAR = 1900;
const MAX_YEAR = 2100;
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const DAYS_MAP: Record<number, number[]> = {};
for (let m = 1; m <= 12; m++) {
  DAYS_MAP[m] = Array.from({ length: new Date(2024, m, 0).getDate() }, (_, i) => i + 1);
}
const HOURS = Array.from({ length: 24 }, (_, i) => i);

export function BaziForm() {
  const [year, setYear] = useState(1990);
  const [month, setMonth] = useState(1);
  const [day, setDay] = useState(1);
  const [hour, setHour] = useState(12);
  const [gender, setGender] = useState<Gender>('男');
  const [result, setResult] = useState<BaZiResult | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const maxDay = DAYS_MAP[month]?.length ?? 31;

  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (day > maxDay) setDay(maxDay);
  }, [month, day, maxDay]);

  useEffect(() => {
    if (showResult && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [showResult]);

  const handleCalculate = useCallback(() => {
    setLoading(true);
    // Simulate calculation delay for UX
    setTimeout(() => {
      const res = calculateBaZi(year, month, day, hour);
      setResult(res);
      setShowResult(true);
      setLoading(false);
    }, 400);
  }, [year, month, day, hour]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-xuan via-xuan-card to-xuan relative overflow-hidden">
      {/* Background layers */}
      <BgTemple />
      <BgRadial />
      <BgGoldTop />
      <FloatingParticles />

      {/* Header */}
      <header className="relative z-10 pt-6 pb-2">
        <div className="mx-auto max-w-5xl flex items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="size-10 rounded-full border border-gold/20 bg-gold/5 flex items-center justify-center">
              <span className="text-gold text-lg">☰</span>
            </div>
            <div className="gold-divider w-16 h-px bg-gradient-to-r from-gold/40 to-transparent opacity-0 transition-opacity duration-slow" />
          </div>
          <MusicToggle />
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 mx-auto max-w-5xl space-y-section px-4 pb-24">
        {/* Title */}
        <div className="text-center pt-4">
          <span className="font-display text-[1.4rem] md:text-[1.65rem] block"
            style={{
              fontFamily: "'ZhiMangXing', cursive",
              background: 'linear-gradient(180deg, #f5e6b8 0%, #c9a05c 50%, #8b6914 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              color: 'transparent',
              letterSpacing: '0.12em',
              filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.3))',
            }}>
            菩提苑 · 八字精批
          </span>
          <p className="text-[11px] text-paper-dark/45 mt-1 tracking-widest">
            一念慈悲，福报自来
          </p>
        </div>

        {/* Input Card */}
        <div className="rounded-lg border border-gold/20 bg-xuan-card/95 p-card-pad shadow-paper backdrop-blur-sm transition-all duration-base hover:border-gold/30 hover:shadow-card">
          <div className="space-y-3">
            {/* Gender toggle */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-paper-dark/75">性别：</span>
              <div className="flex rounded-lg overflow-hidden border border-gold/20">
                {(['男', '女'] as Gender[]).map((g) => (
                  <button
                    key={g}
                    onClick={() => setGender(g)}
                    className={`px-4 py-1.5 text-sm transition-all duration-base ${
                      gender === g
                        ? 'bg-gold/20 text-gold border-r border-gold/10'
                        : 'text-paper-dark/50 hover:text-paper-dark/75'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>

            {/* Year picker */}
            <div className="grid gap-3 sm:grid-cols-3">
              <DatePicker
                label="出生年份"
                value={year}
                min={MIN_YEAR}
                max={MAX_YEAR}
                onChange={setYear}
                ariaLabel="年"
              />
              <DatePicker
                label="出生月份"
                value={month}
                min={1}
                max={12}
                onChange={setMonth}
                ariaLabel="月"
              />
              <DatePicker
                label="出生日期"
                value={day}
                min={1}
                max={maxDay}
                onChange={setDay}
                ariaLabel="日"
              />
            </div>

            {/* Hour picker */}
            <div className="grid gap-3 md:grid-cols-2">
              <div className="relative space-y-2">
                <label className="text-xs text-paper-dark/50 ml-1">出生时辰</label>
                <div className="relative flex h-16 items-stretch overflow-visible rounded-xl border border-gold/30 bg-xuan-surface">
                  <button
                    aria-label="减少出生时辰"
                    onClick={() => setHour((h) => (h + 23) % 24)}
                    className="ml-2 text-gold/60 hover:text-gold transition-colors text-lg"
                  >
                    ▾
                  </button>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center">
                      <span className="font-number text-2xl text-gold">{String(hour).padStart(2, '0')}时</span>
                      <span className="text-[10px] text-paper-dark/45 block mt-0.5">
                        {['子时', '丑时', '寅时', '卯时', '辰时', '巳时', '午时', '未时', '申时', '酉时', '戌时', '亥时'][Math.floor((hour + 1) / 2) % 12]}
                      </span>
                    </div>
                  </div>
                  <button
                    aria-label="增加出生时辰"
                    onClick={() => setHour((h) => (h + 1) % 24)}
                    className="mr-2 text-gold/60 hover:text-gold transition-colors text-lg"
                  >
                    ▴
                  </button>
                </div>
              </div>
              <div className="flex items-end">
                <button
                  onClick={handleCalculate}
                  disabled={loading}
                  className="w-full h-12 rounded-xl border border-gold/30 bg-gradient-to-b from-gold/20 to-gold/10 text-gold font-display text-xl tracking-widest hover:from-gold/30 hover:to-gold/20 transition-all duration-base disabled:opacity-50 active:scale-[0.98]"
                >
                  {loading ? '排盘中...' : '开始排盘'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Result */}
        {showResult && result && (
          <div ref={resultRef} className="animate-slide-up space-y-5">
            <ZhuPan result={result} gender={gender} />
            <WuXingChart wuXingCount={result.wuXingCount} />
            <ShareButton />
          </div>
        )}
      </main>
    </div>
  );
}

function DatePicker({
  label, value, min, max, onChange, ariaLabel,
}: {
  label: string; value: number; min: number; max: number; onChange: (v: number) => void; ariaLabel: string;
}) {
  return (
    <div className="relative space-y-2">
      <label className="text-xs text-paper-dark/50 ml-1">{label}</label>
      <div className="relative flex h-16 items-stretch overflow-visible rounded-xl border border-gold/30 bg-xuan-surface">
        <button
          aria-label={`减少${ariaLabel}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          className="ml-2 text-gold/60 hover:text-gold transition-colors text-lg"
        >
          ▾
        </button>
        <div className="flex-1 flex items-center justify-center">
          <span className="font-number text-2xl text-gold">{value}</span>
        </div>
        <button
          aria-label={`增加${ariaLabel}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          className="mr-2 text-gold/60 hover:text-gold transition-colors text-lg"
        >
          ▴
        </button>
      </div>
    </div>
  );
}
