import React, { useState, useEffect } from 'react';

// 1. قاعدة البيانات السيادية (المخ المدمج)
const SOVEREIGN_DATA = {
  pillars: [
    { id: 'gov', title: 'الحوكمة', icon: '⚖️', tracks: ['الشفافية', 'المساءلة', 'الهيكل التنظيمي', 'الامتثال', 'المخاطر'] },
    { id: 'me', title: 'المتابعة والتقييم', icon: '📊', tracks: ['مؤشرات الأداء', 'تحليل الأثر', 'جودة البيانات', 'التحقق الميداني', 'التعلم المؤسسي'] },
    { id: 'str', title: 'الاستراتيجية', icon: '🎯', tracks: ['التخطيط التشغيلي', 'الميزة التنافسية', 'تحليل SWOT', 'تخصيص الموارد', 'إدارة التغيير'] },
    { id: 'fin', title: 'المالية', icon: '💰', tracks: ['الموازنات', 'كفاءة الإنفاق', 'التدفق النقدي', 'الرقابة المباشرة', 'تنمية الموارد'] },
    { id: 'sus', title: 'الاستدامة', icon: '🌱', tracks: ['الأثر البيئي', 'المسؤولية المجتمعية', 'الجدوى الاقتصادية', 'نقل المعرفة', 'استدامة الشراكات'] }
  ]
};

export default function SovereignApp() {
  const [step, setStep] = useState(0);
  const [selectedTrack, setSelectedTrack] = useState('');
  const [inputData, setInputData] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);

  // 2. نظام البصمة الرقمية البسيط (للجوال)
  useEffect(() => {
    const fingerprint = navigator.userAgent + screen.width;
    localStorage.setItem('device_id', btoa(fingerprint));
  }, []);

  // 3. محرك هندسة الأوامر (The Magic Prompt)
  const generatePrompt = () => {
    return `أنت الآن خبير استشاري دولي. بناءً على البيانات التالية في مسار (${selectedTrack}):
    "${inputData}"
    قم بتوليد تقرير احترافي يشمل: التحليل العميق، الفجوات، والتوصيات الاستراتيجية وفق معايير المؤسسات السيادية.`;
  };

  return (
    <div dir="rtl" className="min-h-screen bg-[#1A2639] text-white p-4 font-sans">
      {/* Header - الهوية البصرية */}
      <header className="text-center py-6 border-b border-[#C5A059]/30">
        <h1 className="text-2xl font-bold text-[#C5A059]">منصة منصور الوصابي</h1>
        <p className="text-sm opacity-80">للتقارير السيادية والاستشارات</p>
      </header>

      {/* المحتوى التفاعلي */}
      <main className="mt-8 max-w-md mx-auto">
        {step === 0 && (
          <div className="space-y-4">
            <h2 className="text-xl mb-4 text-center">اختر الركيزة الاستراتيجية</h2>
            {SOVEREIGN_DATA.pillars.map((p, i) => (
              <button key={i} onClick={() => setStep(i + 1)} 
                className="w-full p-4 bg-white/5 border border-white/10 rounded-xl hover:border-[#C5A059] transition-all flex justify-between items-center">
                <span>{p.icon} {p.title}</span>
                <span className="text-[#C5A059]">←</span>
              </button>
            ))}
          </div>
        )}

        {step > 0 && step <= 5 && (
          <div className="animate-fade-in">
            <h2 className="text-lg text-[#C5A059] mb-4">{SOVEREIGN_DATA.pillars[step-1].title}</h2>
            <div className="grid grid-cols-1 gap-2">
              {SOVEREIGN_DATA.pillars[step-1].tracks.map((track, i) => (
                <button key={i} onClick={() => {setSelectedTrack(track); setStep(6);}}
                  className="p-3 bg-[#C5A059]/10 border border-[#C5A059]/20 rounded-lg text-right hover:bg-[#C5A059] hover:text-[#1A2639] transition-all">
                  {track}
                </button>
              ))}
            </div>
            <button onClick={() => setStep(0)} className="mt-6 text-sm opacity-50 underline">العودة للرئيسية</button>
          </div>
        )}

        {step === 6 && (
          <div className="space-y-4">
            <h3 className="text-[#C5A059]">مسار: {selectedTrack}</h3>
            <textarea 
              className="w-full h-40 bg-white/5 border border-white/20 rounded-xl p-4 text-white focus:border-[#C5A059] outline-none"
              placeholder="💡 مثال: تم تنفيذ 80% من خطة التدريب الميداني ولكن توجد فجوة في التمويل..."
              onChange={(e) => setInputData(e.target.value)}
            ></textarea>
            <button className="w-full py-4 bg-[#C5A059] text-[#1A2639] font-bold rounded-xl shadow-lg shadow-[#C5A059]/20">
              توليد التقرير السيادي 🚀
            </button>
          </div>
        )}
      </main>

      {/* زر الإدارة السيادي المخفي */}
      <footer className="mt-20 flex justify-center opacity-10 hover:opacity-100 transition-opacity">
        <button onClick={() => {
           const mail = prompt("أدخل بريد الإدارة:");
           if(mail === 'almansoourd@gmail.com') setIsAdmin(true);
        }}>⚙️</button>
      </footer>
    </div>
  );
}
