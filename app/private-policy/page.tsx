import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../../components/Logo';

export default function PrivatePolicyPage() {
  const navigate = useNavigate();
  
  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div className="min-h-screen bg-gray-200 text-slate-900">
      {/* Header with Back Button */}
      <header className="bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Logo size={40} />
              <span className="text-xl font-black tracking-tight text-slate-900 uppercase">
                AIMEDX<span className="text-teal-500">X</span>
              </span>
            </div>
            <button
              onClick={handleBack}
              className="flex items-center gap-2 text-slate-600 hover:text-teal-600 transition-colors font-bold text-xs px-4 py-2 rounded-xl hover:bg-teal-50"
            >
              <ArrowLeft size={16} />
              Orqaga
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16 max-w-4xl">
        <div className="bg-white rounded-[3rem] p-8 lg:p-16 shadow-sm border border-slate-200">
          {/* Title */}
          <div className="mb-8">
            <h1 className="text-lg font-semibold tracking-tight text-slate-900 mb-3">
              MAXFIYLIK SIYOSATI
            </h1>
            <div className="w-24 h-1 bg-teal-500 rounded-full"></div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            {/* Section 1 */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                1. Umumiy qoidalar
              </h2>
              <p className="text-[13px] text-slate-600 leading-relaxed">
                Ushbu Siyosat AIMEDX tizimi foydalanuvchilari (Fuqarolar, Brigada xodimlari va Dispetcherlar) tomonidan xizmatdan foydalanish jarayonida olingan shaxsiy va tibbiy ma'lumotlarni qayta ishlash tartibini belgilaydi. Tizimdan foydalanish foydalanuvchining ushbu Siyosat shartlariga to'liq roziligini anglatadi.
              </p>
            </section>

            {/* Section 2 */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                2. Biz qanday ma'lumotlarni to'playmiz?
              </h2>
              <p className="text-[13px] text-slate-600 leading-relaxed mb-3">
                Tizim o'z vazifalarini bajarish uchun quyidagi ma'lumotlarni yig'adi:
              </p>
              <ul className="space-y-2 text-[13px] text-slate-600 leading-relaxed list-none">
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Identifikatsiya ma'lumotlari:</strong> Ism, familiya va 14 xonali PINFL raqami.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Aloqa ma'lumotlari:</strong> Telefon raqami.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Tibbiy ma'lumotlar:</strong> Allergiyalar, surunkali kasalliklar, qon guruhi va o'tgan operatsiyalar tarixi.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Favqulodda holat ma'lumotlari:</strong> AI tomonidan tahlil qilingan simptomlar va ovozli/matnli murojaatlar.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Geolokatsiya:</strong> Chaqiruv nuqtasi va tibbiy brigadalarning real-vaqtdagi joylashuvi.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Texnik ma'lumotlar:</strong> IP-manzil, brauzer turi, qurilma turi va cookie-fayllar.</span>
                </li>
              </ul>
            </section>

            {/* Section 3 */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                3. Ma'lumotlarni qayta ishlash maqsadlari
              </h2>
              <p className="text-[13px] text-slate-600 leading-relaxed mb-3">
                Biz sizning ma'lumotlaringizdan quyidagi maqsadlarda foydalanamiz:
              </p>
              <ul className="space-y-2 text-[13px] text-slate-600 leading-relaxed list-none">
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Tezkor yordam ko'rsatish:</strong> AI yordamida triaj darajasini aniqlash va brigadani yo'naltirish.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Tibbiy tahlil:</strong> Brigada shifokorlariga bemorning tibbiy tarixi haqida oldindan ma'lumot berish.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Monitoring:</strong> Dispetcherlar uchun real-vaqt rejimida statistik dashboardlar yaratish.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Xabardor qilish:</strong> Chaqiruv holati haqida SMS yoki push-bildirishnomalar yuborish.</span>
                </li>
              </ul>
            </section>

            {/* Section 4 */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                4. Ma'lumotlarni saqlash va himoya qilish
              </h2>
              <ul className="space-y-2 text-[13px] text-slate-600 leading-relaxed list-none">
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Xavfsizlik:</strong> Barcha shaxsiy ma'lumotlar HTTPS protokoli va kuchli shifrlash tizimi orqali himoyalanadi.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Cheklangan kirish:</strong> Ma'lumotlarga kirish huquqi faqat foydalanuvchi rollari asosida taqsimlanadi.</span>
                </li>
              </ul>
            </section>

            {/* Section 5 */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                5. Ma'lumotlarni uchinchi shaxslarga uzatish
              </h2>
              <ul className="space-y-2 text-[13px] text-slate-600 leading-relaxed list-none">
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Tibbiy zaruriyat:</strong> Tibbiy brigada va shifoxonalarga.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Bildirishnomalar:</strong> Oilaviy shifokorga xabar yuborish uchun.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-teal-500 font-black mt-1">•</span>
                  <span><strong className="text-slate-900">Qonuniy talab:</strong> Rasmiy so'rovga binoan.</span>
                </li>
              </ul>
            </section>

            {/* Section 6*/}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                7. Siyosatga o'zgartirish kiritish
              </h2>
              <p className="text-[13px] text-slate-600 leading-relaxed">
                Yangilangan versiya e'lon qilingan paytdan boshlab 3 ish kuni ichida kuchga kiradi.
              </p>
            </section>
          </div>

          {/* Footer Note */}
          <div className="mt-16 pt-8 border-t border-slate-200">
            <p className="text-sm text-slate-500 font-medium text-center">
              © {new Date().getFullYear()} AIMEDX EMERGENCY SYSTEMS. Barcha huquqlar himoyalangan.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
