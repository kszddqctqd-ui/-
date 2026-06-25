// 天干
export const TIAN_GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
// 地支
export const DI_ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];

// 天干五行
export const TIAN_GAN_WUXING: Record<string, string> = {
  '甲': '木', '乙': '木',
  '丙': '火', '丁': '火',
  '戊': '土', '己': '土',
  '庚': '金', '辛': '金',
  '壬': '水', '癸': '水',
};

// 天干阴阳 (1=阳, -1=阴)
export const TIAN_GAN_YINYANG: Record<string, number> = {
  '甲': 1, '乙': -1,
  '丙': 1, '丁': -1,
  '戊': 1, '己': -1,
  '庚': 1, '辛': -1,
  '壬': 1, '癸': -1,
};

// 地支五行
export const DI_ZHI_WUXING: Record<string, string> = {
  '子': '水', '丑': '土', '寅': '木', '卯': '木',
  '辰': '土', '巳': '火', '午': '火', '未': '土',
  '申': '金', '酉': '金', '戌': '土', '亥': '水',
};

// 地支藏干
export const DI_ZHI_CANG_GAN: Record<string, string[]> = {
  '子': ['癸'],
  '丑': ['己', '癸', '辛'],
  '寅': ['甲', '丙', '戊'],
  '卯': ['乙'],
  '辰': ['戊', '乙', '癸'],
  '巳': ['丙', '庚', '戊'],
  '午': ['丁', '己'],
  '未': ['己', '丁', '乙'],
  '申': ['庚', '壬', '戊'],
  '酉': ['辛'],
  '戌': ['戊', '辛', '丁'],
  '亥': ['壬', '甲'],
};

// 地支六合
const LIU_HE: Record<string, string> = {
  '子': '丑', '丑': '子',
  '寅': '亥', '亥': '寅',
  '卯': '戌', '戌': '卯',
  '辰': '酉', '酉': '辰',
  '巳': '申', '申': '巳',
  '午': '未', '未': '午',
};

// 地支三合
const SAN_HE: Record<string, string[]> = {
  '子': ['申', '辰'], '申': ['子', '辰'], '辰': ['子', '申'],
  '丑': ['巳', '酉'], '巳': ['丑', '酉'], '酉': ['丑', '巳'],
  '寅': ['午', '戌'], '午': ['寅', '戌'], '戌': ['寅', '午'],
  '卯': ['亥', '未'], '亥': ['卯', '未'], '未': ['卯', '亥'],
};

// 十神名称
export const SHI_SHEN = {
  // [日干五行][比肩/劫财|食神/伤官|偏财/正财|七杀/正官|偏印/正印]
  '木': ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'],
  '火': ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'],
  '土': ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'],
  '金': ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'],
  '水': ['比肩', '劫财', '食神', '伤官', '偏财', '正财', '七杀', '正官', '偏印', '正印'],
};

// 纳音五行 (60甲子标准纳音，索引0-59)
const NA_YIN: string[] = [
  '海中金','海中金','炉中火','炉中火','大林木','大林木','路旁土','路旁土',
  '剑锋金','剑锋金','山头火','山头火','涧下水','涧下水','城头土','城头土',
  '白蜡金','白蜡金','杨柳木','杨柳木','泉中水','泉中水','屋上土','屋上土',
  '霹雳火','霹雳火','松柏木','松柏木','长流水','长流水','砂中金','砂中金',
  '山下火','山下火','平地木','平地木','壁上土','壁上土','金箔金','金箔金',
  '覆灯火','覆灯火','天河水','天河水','大驿土','大驿土','钗钏金','钗钏金',
  '桑柘木','桑柘木','大溪水','大溪水','沙中土','沙中土','天上火','天上火',
  '石榴木','石榴木','大海水','大海水',
];

// 六十甲子索引 (标准循环，索引0-59)
// 索引i对应: 天干=TIAN_GAN[i%10], 地支=DI_ZHI[i%12]
const LU_JIA_ZI: string[] = [];
for (let i = 0; i < 60; i++) {
  LU_JIA_ZI.push(TIAN_GAN[i % 10] + DI_ZHI[i % 12]);
}

// 旬首（每旬的第一个天干）
const XUN_SHOU = ['甲子', '甲戌', '甲申', '甲午', '甲辰', '甲寅'];

// 空亡（旬空）- 根据日柱在六十甲子中的位置计算
// 每旬10个干支，剩余2个地支为空亡
export function getXunKong(dayLuIdx: number): [number, number] {
  const xunStart = Math.floor(dayLuIdx / 10) * 10;
  return [
    (xunStart + 10) % 12,
    (xunStart + 11) % 12,
  ];
}
function dayFromJieQi(year: number, month: number, day: number): number {
  // 使用儒略日数计算日柱
  // 基准: 2024-01-01 = 甲子日 (六十甲子索引0)
  // JDN(2024-01-01) = 2460311
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  const jdn = day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
  return ((jdn - 2460311) % 60 + 60) % 60;
}

// 获取天干索引 (0-9)
export function getTianGanIndex(year: number): number {
  return (year - 4) % 10;
}

// 获取地支索引 (0-11)
export function getDiZhiIndex(year: number): number {
  return (year - 4) % 12;
}

// 获取月柱天干（五虎遁）
// 甲己之年丙作首，乙庚之岁戊为头，丙辛必定寻庚起，丁壬壬位顺行流，若问戊癸何处发，甲寅之上好推求。
export function getMonthTianGan(yearTianGanIndex: number, month: number): number {
  const startIdx = [2, 4, 6, 8, 0][yearTianGanIndex % 5]; // 丙戊庚壬甲
  return (startIdx + month - 1) % 10;
}

// 月支对应（节气简化：按农历月份映射）
export function getMonthDiZhi(month: number): number {
  // 正月寅(0), 二月卯(1)... 十二月丑(11)
  // 但实际应按节气，这里简化处理
  return (month + 1) % 12; // 寅=2, 卯=3...
}

// 获取时柱天干（五鼠遁）
// 甲己还加甲，乙庚丙作初，丙辛从戊起，丁壬庚子居，戊癸何方发，壬子是真途。
export function getTimeTianGan(dayTianGanIndex: number, hourBranch: number): number {
  const startIdx = [0, 2, 4, 6, 8][dayTianGanIndex % 5]; // 甲丙戊庚壬
  return (startIdx + hourBranch) % 10;
}

// 时辰地支映射
export function getHourBranch(hour: number): number {
  // 子时 23-1, 丑时 1-3, 寅时 3-5...
  if (hour === 23 || hour === 0) return 0;  // 子
  return Math.floor((hour + 1) / 2) % 12;
}

// 获取纳音
export function getNaYin(tianGanIdx: number, diZhiIdx: number): string {
  // 在六十甲子中找到对应位置
  for (let i = 0; i < 60; i++) {
    if (i % 10 === tianGanIdx && i % 12 === diZhiIdx) {
      return NA_YIN[i];
    }
  }
  return '';
}

// 获取十神
export function getShiShen(gan: string, riGan: string): string {
  const woWuXing = TIAN_GAN_WUXING[gan];
  const taWuXing = TIAN_GAN_WUXING[riGan];

  if (woWuXing === taWuXing) {
    return TIAN_GAN_YINYANG[gan] === TIAN_GAN_YINYANG[riGan] ? '比肩' : '劫财';
  }

  // 我生者
  const shengCycle = ['木', '火', '土', '金', '水'];
  const woIdx = shengCycle.indexOf(woWuXing);
  const taIdx = shengCycle.indexOf(taWuXing);

  if ((taIdx - woIdx + 5) % 5 === 1) {
    // 我生者 = 食神/伤官
    return TIAN_GAN_YINYANG[gan] === TIAN_GAN_YINYANG[riGan] ? '食神' : '伤官';
  }

  if ((taIdx - woIdx + 5) % 5 === 4) {
    // 生我者 = 偏印/正印
    return TIAN_GAN_YINYANG[gan] === TIAN_GAN_YINYANG[riGan] ? '偏印' : '正印';
  }

  if ((taIdx - woIdx + 5) % 5 === 2) {
    // 克我者 = 七杀/正官
    return TIAN_GAN_YINYANG[gan] === TIAN_GAN_YINYANG[riGan] ? '七杀' : '正官';
  }

  if ((taIdx - woIdx + 5) % 5 === 3) {
    // 我克者 = 偏财/正财
    return TIAN_GAN_YINYANG[gan] === TIAN_GAN_YINYANG[riGan] ? '偏财' : '正财';
  }

  return '?';
}

export interface BaZiResult {
  year: { gan: string; zhi: string; naYin: string; shiShen: string };
  month: { gan: string; zhi: string; naYin: string; shiShen: string };
  day: { gan: string; zhi: string; naYin: string };
  hour: { gan: string; zhi: string; naYin: string; shiShen: string };
  wuXingCount: Record<string, number>;
  riZhu: string;
  xunKong: [number, number];
}

export function calculateBaZi(year: number, month: number, day: number, hour: number): BaZiResult {
  // 年柱
  const yearGanIdx = getTianGanIndex(year);
  const yearZhiIdx = getDiZhiIndex(year);

  // 月柱
  const monthGanIdx = getMonthTianGan(yearGanIdx, month);
  const monthZhiIdx = getMonthDiZhi(month);

  // 日柱
  const dayLuIdx = dayFromJieQi(year, month, day);
  const dayGanIdx = dayLuIdx % 10;
  const dayZhiIdx = dayLuIdx % 12;

  // 时柱
  const hourZhiIdx = getHourBranch(hour);
  const hourGanIdx = getTimeTianGan(dayGanIdx, hourZhiIdx);

  const yearGan = TIAN_GAN[yearGanIdx];
  const yearZhi = DI_ZHI[yearZhiIdx];
  const monthGan = TIAN_GAN[monthGanIdx];
  const monthZhi = DI_ZHI[monthZhiIdx];
  const dayGan = TIAN_GAN[dayGanIdx];
  const dayZhi = DI_ZHI[dayZhiIdx];
  const hourGan = TIAN_GAN[hourGanIdx];
  const hourZhi = DI_ZHI[hourZhiIdx];

  // 十神
  const yearShiShen = getShiShen(yearGan, dayGan);
  const monthShiShen = getShiShen(monthGan, dayGan);
  const hourShiShen = getShiShen(hourGan, dayGan);

  // 五行统计
  const wuXingCount: Record<string, number> = { '金': 0, '木': 0, '水': 0, '火': 0, '土': 0 };
  wuXingCount[TIAN_GAN_WUXING[yearGan]]++;
  wuXingCount[DI_ZHI_WUXING[yearZhi]]++;
  wuXingCount[TIAN_GAN_WUXING[monthGan]]++;
  wuXingCount[DI_ZHI_WUXING[monthZhi]]++;
  wuXingCount[TIAN_GAN_WUXING[dayGan]]++;
  wuXingCount[DI_ZHI_WUXING[dayZhi]]++;
  wuXingCount[TIAN_GAN_WUXING[hourGan]]++;
  wuXingCount[DI_ZHI_WUXING[hourZhi]]++;

  // 旬空 (返回两个空亡地支索引)
  const [xunKong1, xunKong2] = getXunKong(dayLuIdx);

  return {
    year: { gan: yearGan, zhi: yearZhi, naYin: getNaYin(yearGanIdx, yearZhiIdx), shiShen: yearShiShen },
    month: { gan: monthGan, zhi: monthZhi, naYin: getNaYin(monthGanIdx, monthZhiIdx), shiShen: monthShiShen },
    day: { gan: dayGan, zhi: dayZhi, naYin: getNaYin(dayGanIdx, dayZhiIdx) },
    hour: { gan: hourGan, zhi: hourZhi, naYin: getNaYin(hourGanIdx, hourZhiIdx), shiShen: hourShiShen },
    wuXingCount,
    riZhu: `${dayGan}${dayZhi}`,
    xunKong: [xunKong1, xunKong2],
  };
}
