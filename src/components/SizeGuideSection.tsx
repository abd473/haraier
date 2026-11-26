import { useState } from 'react';
import { CRAFT_IMAGE } from '../data/abayas';
import { ResilientImage } from './ResilientImage';

const SIZE_CHART = [
  { size: '50', lengthCm: '127', heightRange: '150 – 155', chestCm: '104' },
  { size: '52', lengthCm: '132', heightRange: '156 – 160', chestCm: '108' },
  { size: '54', lengthCm: '137', heightRange: '161 – 165', chestCm: '112' },
  { size: '56', lengthCm: '142', heightRange: '166 – 170', chestCm: '116' },
  { size: '58', lengthCm: '147', heightRange: '171 – 175', chestCm: '120' },
  { size: '60', lengthCm: '152', heightRange: '176 – 182', chestCm: '124' },
];

export function SizeGuideSection() {
  const [heightCm, setHeightCm] = useState<number>(163);
  const [fitPreference, setFitPreference] = useState<'standard' | 'heels'>('standard');

  const getRecommendedSize = () => {
    const adjustedHeight = fitPreference === 'heels' ? heightCm + 4 : heightCm;
    if (adjustedHeight <= 155) return '50';
    if (adjustedHeight <= 160) return '52';
    if (adjustedHeight <= 165) return '54';
    if (adjustedHeight <= 170) return '56';
    if (adjustedHeight <= 175) return '58';
    return '60';
  };

  const recommended = getRecommendedSize();

  return (
    <section id="craftsmanship" className="py-16 md:py-24 border-t border-[#E6E1D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-20">
        {/* Craftsmanship Story Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 overflow-hidden rounded-lg bg-[#EFECE6]">
            <div className="aspect-[4/3] lg:h-full w-full">
              <ResilientImage
                src={CRAFT_IMAGE}
                alt="أقمشة الحرير الطبيعي والكريب الياباني وخيوط التطريز في مشغل حراير"
                title="حرفية الأقمشة في حراير"
                className="w-full h-full object-cover"
                containerClassName="w-full h-full min-h-[280px]"
              />
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#9A7B4F]">حرفية الأتيليه والخامات</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171615] leading-snug text-balance">
                أنسجة منتقاة من اليابان وتطريز يدوي يدوم لسنوات
              </h2>
            </div>

            <p className="text-base text-[#4A4640] leading-relaxed">
              في دار حراير، تبدأ كل عباية باختيار النسيج قبل رسم القصة. نعتمد على الكريب الياباني
              عالي الكثافة، الحرير الطبيعي المغسول، والكتان الصيفي البارد، ثم تُنفذ اللمسات
              النهائية باليد لضمان انسدال متوازن وخياطة نظيفة من الداخل والخارج.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4 border-t border-[#E6E1D8]">
              <div>
                <p className="font-display text-2xl font-bold text-[#171615] tabular-nums">100%</p>
                <p className="mt-1 text-xs text-[#5C5852]">كريب وحرير مستورد</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#171615] tabular-nums">72</p>
                <p className="mt-1 text-xs text-[#5C5852]">ساعة تفصيل وتجهيز</p>
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#171615] tabular-nums">14</p>
                <p className="mt-1 text-xs text-[#5C5852]">يوماً للاستبدال والتعديل</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Size Guide & Chart */}
        <div
          id="size-guide"
          className="pt-16 border-t border-[#E6E1D8] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Interactive Calculator */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-medium text-[#9A7B4F]">حاسبة المقاس الدقيق</p>
              <h2 className="font-display text-3xl font-bold text-[#171615] text-balance">
                اعرفي مقاس عبايتك المثالي خلال ثوانٍ
              </h2>
              <p className="text-sm text-[#5C5852] leading-relaxed">
                حددي طولك بالسنتيمتر وتفضيلك لارتداء الكعب لنرشح لك طول العباية المناسب بالإنش.
              </p>
            </div>

            <div className="bg-[#EFECE6]/70 border border-[#E6E1D8] rounded-lg p-5 space-y-5">
              <div>
                <div className="flex items-center justify-between text-sm mb-2">
                  <label htmlFor="height-range" className="font-medium text-[#171615]">
                    الطول بالسنتيمتر
                  </label>
                  <span className="font-semibold text-[#171615] tabular-nums">{heightCm} سم</span>
                </div>
                <input
                  id="height-range"
                  type="range"
                  min={148}
                  max={182}
                  value={heightCm}
                  onChange={(e) => setHeightCm(Number(e.target.value))}
                  className="w-full accent-[#171615] cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-[#6B655E] tabular-nums mt-1">
                  <span>148 سم</span>
                  <span>165 سم</span>
                  <span>182 سم</span>
                </div>
              </div>

              <div>
                <span className="block text-sm font-medium text-[#171615] mb-2">
                  تفضيل الطول المعتاد
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 bg-[#FAF8F5] border border-[#E6E1D8] rounded-md">
                  <button
                    type="button"
                    onClick={() => setFitPreference('standard')}
                    className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer ${
                      fitPreference === 'standard'
                        ? 'bg-[#171615] text-[#FAF8F5]'
                        : 'text-[#5C5852] hover:text-[#171615]'
                    }`}
                  >
                    طول يومي مريح
                  </button>
                  <button
                    type="button"
                    onClick={() => setFitPreference('heels')}
                    className={`py-2 px-3 text-xs font-medium rounded transition-colors cursor-pointer ${
                      fitPreference === 'heels'
                        ? 'bg-[#171615] text-[#FAF8F5]'
                        : 'text-[#5C5852] hover:text-[#171615]'
                    }`}
                  >
                    أرتدي الكعب غالباً
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E6E1D8] flex items-center justify-between">
                <span className="text-sm text-[#5C5852]">المقاس المقترح لك</span>
                <span className="font-display text-3xl font-bold text-[#171615] tabular-nums">
                  {recommended}
                </span>
              </div>
            </div>
          </div>

          {/* Size Table */}
          <div className="lg:col-span-7 overflow-x-auto bg-white border border-[#E6E1D8] rounded-lg">
            <table className="w-full text-right text-sm border-collapse">
              <thead>
                <tr className="border-b border-[#E6E1D8] bg-[#EFECE6]/50 text-xs text-[#5C5852]">
                  <th className="py-3.5 px-4 font-semibold">المقاس (إنش)</th>
                  <th className="py-3.5 px-4 font-semibold">طول العباية (سم)</th>
                  <th className="py-3.5 px-4 font-semibold">الطول المناسب للجسم (سم)</th>
                  <th className="py-3.5 px-4 font-semibold">عرض الصدر (سم)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E6E1D8] tabular-nums">
                {SIZE_CHART.map((row) => {
                  const isRecommended = row.size === recommended;
                  return (
                    <tr
                      key={row.size}
                      className={`transition-colors ${
                        isRecommended ? 'bg-[#EFECE6] font-semibold text-[#171615]' : 'text-[#4A4640]'
                      }`}
                    >
                      <td className="py-3.5 px-4">{row.size}</td>
                      <td className="py-3.5 px-4">{row.lengthCm} سم</td>
                      <td className="py-3.5 px-4">{row.heightRange} سم</td>
                      <td className="py-3.5 px-4">{row.chestCm} سم</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
