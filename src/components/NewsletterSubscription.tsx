import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Sparkles, Send, CheckCircle2, ShieldCheck, ArrowRight } from "lucide-react";

export default function NewsletterSubscription() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus("error");
      setErrorMessage("Format email gak valid nih, coba cek lagi.");
      return;
    }

    setStatus("submitting");

    // Simulate mock server response
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1500);
  };

  return (
    <section id="newsletter-section" className="relative max-w-6xl w-full mx-auto px-4 pb-16 pt-4 z-10">
      {/* Glow Orbs for ambient background depth */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[150px] bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="glass-panel p-8 sm:p-12 rounded-[40px] border border-white/5 bg-gradient-to-b from-white/[0.03] to-white/[0.005] relative overflow-hidden text-center flex flex-col items-center gap-6">
        
        {/* Absolute visual corner elements */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-teal-500/5 rounded-full blur-3xl pointer-events-none"></div>

        {/* Small header micro badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
          <Mail className="w-3.5 h-3.5 text-emerald-400" />
          <span>Info Promo Gaul</span>
        </div>

        {/* Heading */}
        <div className="max-w-xl flex flex-col gap-2">
          <h3 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
            MAU DISKONAN & PROMO GOKIL?
          </h3>
          <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
            Masukin email loe biar gak ketinggalan promo diskon rahasia, info menu seasonal terbaru, dan undangan dinner gokil langsung di inbox loe!
          </p>
        </div>

        {/* Subscription Form or Success state */}
        <div className="w-full max-w-md mt-2">
          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-center">
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-1">
                    SADIS, BERHASIL MASUK!
                  </h4>
                  <p className="text-neutral-400">
                    Email loe udah resmi kedaftar. Tunggu kejutannya langsung di inbox loe ya!
                  </p>
                </div>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-2 text-[10px] font-bold text-emerald-400 underline hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  Daftarin email lain
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="subscription-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubscribe}
                className="flex flex-col gap-3"
              >
                <div className="relative flex items-center">
                  <div className="absolute left-4 text-neutral-500 pointer-events-none">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    required
                    disabled={status === "submitting"}
                    placeholder="Tulis email loe di sini..."
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className="w-full glass-input pl-11 pr-32 py-4 rounded-2xl text-xs text-emerald-950 font-bold placeholder-emerald-800/40 focus:border-emerald-500/35 transition-colors disabled:opacity-50"
                  />
                  <div className="absolute right-2 top-1.5 bottom-1.5 flex items-center">
                    <button
                      type="submit"
                      disabled={status === "submitting" || !email.trim()}
                      className="h-full px-5 rounded-xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 disabled:scale-100 disabled:opacity-50 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
                    >
                      {status === "submitting" ? (
                        <div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin"></div>
                      ) : (
                        <>
                          <span>Gaskeun</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Error Info State */}
                {status === "error" && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-left text-[11px] text-rose-400 font-medium px-2"
                  >
                    {errorMessage}
                  </motion.p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Security / Privacy Seal */}
        <div className="flex items-center gap-1.5 text-neutral-500 text-[10px] sm:text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-500/60" />
          <span>Tenang, 100% aman anti-spam. Bisa unsubs kapan aja loe bosen.</span>
        </div>

      </div>
    </section>
  );
}
