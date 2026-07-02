import { ArrowDown, Flame, Sparkles, Award, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";
import { IMAGES_CONFIG } from "../config/menuConfig";

interface HeroSectionProps {
  onScrollToMenu: () => void;
}

export default function HeroSection({ onScrollToMenu }: HeroSectionProps) {
  return (
    <section id="home-section" className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden">
      {/* Dynamic Orbs background to add depth */}
      <div className="orb-glow-purple top-20 left-1/4 opacity-70"></div>
      <div className="orb-glow-orange bottom-10 right-1/4 opacity-70"></div>

      <div className="max-w-6xl w-full mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column - Content */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel-light text-[11px] font-semibold text-emerald-400 tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Platform Kuliner Paling Nge-Hype & Anti-Mainstream</span>
          </div>

          <h1 className="font-display font-black text-[2.15rem] min-[370px]:text-[2.5rem] xs:text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-emerald-950 leading-[1.0] lg:leading-[0.9] tracking-tighter uppercase">
            KULINER<br />
            <span className="text-emerald-800 inline-block border-y border-emerald-500/20 py-1 my-1">
              MEWAH
            </span><br />
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-600 bg-clip-text text-transparent">
              BIKIN CANDU
            </span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base text-emerald-800/80 leading-relaxed max-w-xl font-medium">
            Cus cobain level baru dunia kulineran yang super gokil! Sajian bintang lima berkelas dunia dipadu teknik gastronomi molekuler tercanggih, dijamin cita rasa mewah pecah abis di lidah loe! No debat, wajib coba!
          </p>

          <div className="flex flex-wrap gap-3.5 mt-2">
            <button
              id="hero-cta-menu"
              onClick={onScrollToMenu}
              className="orange-glow-btn px-6 py-3 rounded-xl text-white font-bold text-xs sm:text-sm tracking-wide flex items-center gap-2 cursor-pointer"
            >
              <span>Kuy Kepoin Menunya! 🔥</span>
              <ArrowDown className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-3 px-4.5 py-3 rounded-xl glass-panel text-neutral-300 text-[11px] sm:text-xs font-semibold">
              <ShieldCheck className="text-emerald-400 w-4.5 h-4.5" />
              <span>Gak Ribet, Langsung Checkout!</span>
            </div>
          </div>

          {/* Core Values Bento Indicators */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full mt-8">
            <div className="glass-panel p-4 rounded-xl flex flex-col gap-2">
              <Award className="text-emerald-400 w-5 h-5" />
              <span className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Resep Juara</span>
              <span className="text-[10px] text-neutral-300">Kurasi chef legendaris asli auten abis</span>
            </div>
            <div className="glass-panel p-4 rounded-xl flex flex-col gap-2">
              <Flame className="text-teal-400 w-5 h-5" />
              <span className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Teknik Gokil</span>
              <span className="text-[10px] text-neutral-300">Suhu molekuler presisi biar lumer abis</span>
            </div>
            <div className="glass-panel p-4 rounded-xl flex flex-col gap-2">
              <Sparkles className="text-green-400 w-5 h-5" />
              <span className="text-[11px] font-bold text-neutral-400 tracking-wider uppercase">Bebas Biaya Admin</span>
              <span className="text-[10px] text-neutral-300">Gak ada biaya siluman pihak ketiga</span>
            </div>
          </div>
        </div>

        {/* Right column - Immersive Cinematic Food Render */}
        <div className="lg:col-span-5 relative flex justify-center items-center">
          <div className="relative w-80 h-80 sm:w-96 sm:h-96">
            
            {/* Spinning decorative frame (Glow ring) */}
            <div className="absolute inset-0 rounded-full border border-emerald-500/20 animate-[spin_15s_linear_infinite]"></div>
            <div className="absolute -inset-4 rounded-full border border-teal-500/10 animate-[spin_25s_linear_infinite_reverse]"></div>

            {/* Backdrop glowing block */}
            <div className="absolute inset-8 bg-gradient-to-tr from-emerald-600/30 to-teal-500/30 rounded-full blur-3xl"></div>

            {/* Main Interactive Showcase Dish */}
            <div className="absolute inset-4 rounded-full overflow-hidden p-1.5 bg-gradient-to-tr from-emerald-400/30 to-teal-500/30 backdrop-blur-xl shadow-2xl flex items-center justify-center">
              <div className="w-full h-full rounded-full overflow-hidden relative">
                <img
                  src={IMAGES_CONFIG.heroShowcase}
                  alt="Craft Steak presentation"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating pill over image */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 glass-panel-light px-4 py-1.5 rounded-full text-[10px] font-bold tracking-wider text-white uppercase backdrop-blur-md flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Andalan Kita! 🔥</span>
                </div>
              </div>
            </div>

            {/* Asymmetrical Floating Micro-Card 1 */}
            <div className="absolute -top-4 -right-4 glass-panel px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 backdrop-blur-md">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                <Flame className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Asap Syahdu</p>
                <p className="text-[11px] text-white font-semibold">Minuman Segar Juara</p>
              </div>
            </div>

            {/* Asymmetrical Floating Micro-Card 2 */}
            <div className="absolute -bottom-2 -left-6 glass-panel px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2.5 backdrop-blur-md">
              <div className="w-8 h-8 rounded-lg bg-teal-500/20 flex items-center justify-center text-teal-400">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">Bintang Lima</p>
                <p className="text-[11px] text-white font-semibold">Ayam  Premium</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
