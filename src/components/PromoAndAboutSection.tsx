import React, { useState } from "react";
import { Coins, Copy, Check, Flame, Star, Sparkles, BookOpen, Clock, Heart, Award } from "lucide-react";

interface PromoAndAboutSectionProps {
  onApplyPromo: (code: string, discountPercent: number) => void;
  appliedPromo: string;
}

const PROMOS = [
  {
    code: "MABAGACOR15",
    discount: 15,
    title: "Diskon Anak Maba",
    desc: "Potongan gokil 15% buat loe yang suka kulineran estetik & premium abis.",
    minOrder: "Hidangan Andalan",
  },
  {
    code: "SATE TAICHAN",
    discount: 10,
    title: "Vibe Santuy Spesial",
    desc: "Diskon 10% instan tanpa syarat ribet biar dompet tetep aman, nongkrong lancar.",
    minOrder: "No Minimum Order",
  },
  {
    code: "CANDU20",
    discount: 20,
    title: "Pertama Kali Nyoba",
    desc: "Diskon pecah 20% khusus buat loe yang baru pertama kali ngerasain menu ajaib kita.",
    minOrder: "S&K Santai",
  }
];

export default function PromoAndAboutSection({ onApplyPromo, appliedPromo }: PromoAndAboutSectionProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error("Gagal menyalin kode", err);
    }
  };

  return (
    <section id="promo-section" className="relative max-w-6xl w-full mx-auto px-4 py-16 flex flex-col gap-16 z-10">
      
      {/* Background decorations for depth */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

      {/* Grid section for Promos & About detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* Promo Codes Panel (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between gap-6 glass-panel p-6 sm:p-8 rounded-[36px] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none"></div>
          
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-4">
              <Coins className="w-3.5 h-3.5 text-emerald-400" />
              <span>Voucher Diskon Gokil</span>
            </div>
            
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
              KODE PROMO PALING COCOK
            </h3>
            <p className="text-xs sm:text-sm text-neutral-400 mt-2 max-w-lg">
              Klaim kode promo mantap di bawah ini biar makan mewah loe makin hemat pas checkout. Gak pake ribet!
            </p>
          </div>

          <div className="flex flex-col gap-4 mt-4">
            {PROMOS.map((promo) => {
              const isApplied = appliedPromo === promo.code;
              const isCopied = copiedCode === promo.code;
              
              return (
                <div 
                  key={promo.code} 
                  className={`flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl transition-all duration-300 border ${
                    isApplied 
                      ? "bg-gradient-to-r from-emerald-100 to-teal-50/70 border-emerald-500/30 shadow-xs" 
                      : "bg-emerald-500/5 hover:bg-emerald-500/10 border-emerald-500/10"
                  }`}
                >
                  <div className="flex flex-col gap-1 text-left">
                    <span className="text-emerald-800/60 text-[9px] font-bold uppercase tracking-wider">{promo.minOrder}</span>
                    <h4 className="text-emerald-950 text-sm font-bold flex items-center gap-2">
                      {promo.title}
                      <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-mono font-bold">
                        -{promo.discount}%
                      </span>
                    </h4>
                    <p className="text-xs text-emerald-800/80 max-w-sm font-medium">{promo.desc}</p>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                    <button
                      onClick={() => handleCopyCode(promo.code)}
                      className={`flex-1 sm:flex-initial px-3.5 py-2 rounded-xl text-xs font-bold font-mono transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer ${
                        isCopied 
                          ? "bg-emerald-200 text-emerald-800 border border-emerald-500/30" 
                          : "bg-emerald-500/10 text-emerald-800 hover:bg-emerald-500/20 border border-emerald-500/20"
                      }`}
                    >
                      {isCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{isCopied ? "Disalin" : promo.code}</span>
                    </button>
                    
                    <button
                      onClick={() => onApplyPromo(promo.code, promo.discount)}
                      className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isApplied 
                          ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/15" 
                          : "bg-emerald-600/10 hover:bg-emerald-600 hover:text-white text-emerald-800 font-semibold border border-emerald-500/10"
                      }`}
                    >
                      {isApplied ? "Terpasang" : "Gunakan Code"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-white/5 pt-4 text-[10px] sm:text-xs text-neutral-400 text-left">
            *Potongan harga valid untuk pemrosesan order secara real-time via WhatsApp maupun DM Instagram.
          </div>
        </div>

        {/* About Menu Showcase Column (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6 glass-panel p-6 sm:p-8 rounded-[36px] relative overflow-hidden bg-gradient-to-b from-white/[0.02] to-transparent border border-white/5">
          <div className="absolute top-[-20%] right-[-20%] w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>

          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light text-[10px] font-bold text-emerald-400 uppercase tracking-widest mb-4">
              <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
              <span>Filosofi Masakan Ajaib</span>
            </div>
            
            <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
              KENAPA HARUS MENU KITA?
            </h3>
            <p className="text-xs sm:text-sm text-neutral-300 mt-2 leading-relaxed">
              Setiap resep diracik dengan seni tingkat dewa, menggabungkan sains molekuler gokil dan sajian gelas kaca premium yang estetik abis. Gak cuma bikin kenyang, tapi dijamin bikin pikiran loe melayang bebas!
            </p>
          </div>

          {/* Key pillars list */}
          <div className="flex flex-col gap-4 my-2">
            <div className="flex items-start gap-3.5 text-left">
              <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center border border-emerald-500/25 shrink-0">
                <Clock className="w-4 h-4 text-emerald-400" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">Fresh Gak Pake Lama</h4>
                <p className="text-[11px] text-neutral-400 mt-0.5">Suhu presisi diatur detail sesaat sebelum mendarat syahdu di meja loe.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-left">
              <div className="w-8 h-8 rounded-full bg-teal-500/10 flex items-center justify-center border border-teal-500/25 shrink-0">
                <Heart className="w-4 h-4 text-teal-400" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">Bahan Organik No Abal-Abal</h4>
                <p className="text-[11px] text-neutral-400 mt-0.5">Cuma pake bahan premium segar tersertifikasi dari petani lokal andalan.</p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 text-left">
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/25 shrink-0">
                <Award className="w-4 h-4 text-green-400" />
              </div>
              <div>
                <h4 className="text-white text-xs font-bold uppercase tracking-wider">Sajian Gelas Estetik</h4>
                <p className="text-[11px] text-neutral-400 mt-0.5">Disajikan di wadah kaca mikro estetik biar kelezatan rasa murni pol.</p>
              </div>
            </div>
          </div>

          {/* Small stat row */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-4">
            <div>
              <span className="block text-xl font-bold font-mono text-emerald-400">100%</span>
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Vibe Bintang Lima</span>
            </div>
            <div>
              <span className="block text-xl font-bold font-mono text-teal-400">&lt; 15m</span>
              <span className="text-[9px] font-bold text-neutral-400 uppercase tracking-widest">Sajian Kilat</span>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
