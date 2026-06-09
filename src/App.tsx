import React, { useState, useEffect } from "react";
import { AssetData } from "./types";
import { getDefaultAssetData } from "./utils";
import Header from "./components/Header";
import ManualForm from "./components/ManualForm";
import SheetImport from "./components/SheetImport";
import Dashboard from "./components/Dashboard";
import AiTips from "./components/AiTips";
import { Sliders, Database, Sparkles, RefreshCcw, Landmark, ArrowRightLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [assetData, setAssetData] = useState<AssetData>(getDefaultAssetData());
  const [activeInputTab, setActiveInputTab] = useState<"sheet" | "manual">("sheet");
  const [activeSection, setActiveSection] = useState<string>("data-input-section");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["data-input-section", "compound-engine-section", "ai-tips-section"];
      const scrollPosition = window.scrollY + 160;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleImportParsedData = (parsed: Partial<AssetData>) => {
    setAssetData((prev) => ({
      ...prev,
      ...parsed,
    }));
  };

  const handleResetToDefaults = () => {
    setAssetData(getDefaultAssetData());
  };

  return (
    <div className="min-h-screen bg-[#f8fbfa] text-slate-800 pb-16 flex flex-col font-sans">
      <Header />

      <main className="flex-1 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <section id="data-input-section" className="lg:col-span-5 space-y-6 scroll-mt-24 rounded-3xl transition-all duration-500">
            <div className="bg-white rounded-3xl border border-slate-100 p-2 shadow-sm flex items-center justify-between">
              
              <div className="flex gap-1.5 flex-1">
                <button
                  onClick={() => setActiveInputTab("sheet")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs font-bold transition-all flex-1 cursor-pointer ${
                    activeInputTab === "sheet"
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-200/50"
                      : "text-slate-500 hover:text-emerald-950 bg-white hover:bg-slate-50/50"
                  }`}
                >
                  <Database className="h-4 w-4" />
                  <span>구글 시트 연동</span>
                </button>
                <button
                  onClick={() => setActiveInputTab("manual")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-2xl text-xs font-bold transition-all flex-1 cursor-pointer ${
                    activeInputTab === "manual"
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-200/50"
                      : "text-slate-500 hover:text-emerald-950 bg-white hover:bg-slate-50/50"
                  }`}
                >
                  <Sliders className="h-4 w-4" />
                  <span>자산 수동 미세 조정</span>
                </button>
              </div>

              <button
                onClick={handleResetToDefaults}
                title="기본값으로 재설정"
                className="p-3 text-slate-450 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all cursor-pointer mr-1 shrink-0"
              >
                <RefreshCcw className="h-4 w-4" />
              </button>
            </div>

            <AnimatePresence mode="wait">
              {activeInputTab === "sheet" ? (
                <motion.div
                  key="sheet-import"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <SheetImport onImport={handleImportParsedData} currentData={assetData} />
                </motion.div>
              ) : (
                <motion.div
                  key="manual-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  <ManualForm data={assetData} onChange={setAssetData} />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-emerald-50">
                <h3 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-4 font-display">
                  나의 은퇴 설계 프로필
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">총 가용 자산</p>
                      <p className="text-xl font-bold text-slate-900 font-mono">
                        ₩{assetData.currentAssets.toLocaleString()}
                      </p>
                    </div>
                    <span className="text-xs text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-lg">
                      {(assetData.currentAssets / 100000000).toFixed(1)}억
                    </span>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-50 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">월 저축 및 투자액</p>
                      <p className="text-lg font-semibold text-slate-700 font-mono">
                        ₩{assetData.monthlySavings.toLocaleString()}
                      </p>
                    </div>
                    <span className="text-xs text-slate-500 font-mono">
                      연 {((assetData.monthlySavings * 12) / 10000).toFixed(0)}만
                    </span>
                  </div>

                  <div className="pt-4 border-t border-slate-50 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">은퇴 후 희망 생활비</p>
                      <p className="text-lg font-semibold text-emerald-600 font-mono">
                        ₩{assetData.monthlyExpensesPost.toLocaleString()}
                      </p>
                    </div>
                    <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-2 py-0.5 rounded-lg">
                      월 소비형
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-900 rounded-2xl p-5 text-white shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 -mr-8 -mt-8 w-24 h-24 bg-white/5 rounded-full blur-xl" />
                <h3 className="text-xs font-semibold text-emerald-300 uppercase tracking-widest mb-2 font-display">
                  Horizon AI Quick Analytics
                </h3>
                <p className="text-xs leading-relaxed opacity-90 font-medium">
                  만 {assetData.currentAge}세에서 시작해 만 {assetData.targetRetirementAge}세 은퇴를 준비하는 포트폴리오입니다.
                  우측 대시보드 시뮬레이션에서 복리 효과가 가미된 은퇴 가능 가능 시점과 AI 진단 팁을 실시간으로 확인하십시오.
                </p>
              </div>
            </div>
          </section>

          <section className="lg:col-span-7 space-y-8">
            
            <div id="compound-engine-section" className="scroll-mt-24 rounded-3xl transition-all duration-550 ease-out">
              <Dashboard data={assetData} />
            </div>

            <div id="ai-tips-section" className="scroll-mt-24 rounded-3xl transition-all duration-550 ease-out">
              <div id="ai-consultant-section" className="scroll-mt-24">
                <AiTips data={assetData} />
              </div>
            </div>

          </section>
        </div>
      </main>

      <div className="fixed right-6 bottom-24 z-40 hidden xl:flex flex-col gap-3 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-emerald-100 shadow-xl shadow-emerald-950/5">
        <p className="text-[10px] font-black tracking-widest text-emerald-900 uppercase mb-1 border-b border-slate-100 pb-1">Jump to Section</p>
        {[
          { id: "data-input-section", label: "자산 및 소득" },
          { id: "compound-engine-section", label: "예측 엔진" },
          { id: "ai-tips-section", label: "AI 진단 & 컨설팅" },
        ].map((sec) => (
          <button
            key={sec.id}
            onClick={() => {
              const el = document.getElementById(sec.id);
              if (el) {
                const offset = 80;
                const elementPosition = el.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - offset;
                window.scrollTo({ top: offsetPosition, behavior: "smooth" });
              }
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              activeSection === sec.id 
                ? "bg-emerald-600 ring-4 ring-emerald-100 scale-110" 
                : "bg-slate-300 group-hover:bg-emerald-400 group-hover:scale-105"
            }`} />
            <span className={`text-[11px] font-bold transition-all duration-300 ${
              activeSection === sec.id 
                ? "text-emerald-950 translate-x-0.5" 
                : "text-slate-500 group-hover:text-emerald-800"
            }`}>
              {sec.label}
            </span>
          </button>
        ))}
      </div>

      <footer className="mt-20 border-t border-emerald-50 bg-[#fafcf9] py-8 text-center text-slate-400 text-xs font-semibold">
        <p>© 2026 은퇴를 위한 퇴직설계 모델 (Horizon Planning System). All simulation results calculated dynamically.</p>
        <p className="mt-1 text-[10px] text-slate-350">This system uses Google AI Studio Gemini 3.5 Models for advisory analysis.</p>
      </footer>
    </div>
  );
}