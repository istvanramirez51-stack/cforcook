import { useEffect, useState } from "react";
import { ShoppingBag, KeyRound, LogOut, ChefHat, Menu, X, Store, History, Home, User as UserIcon, Compass } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { User } from "../types";

interface GlassNavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onToggleAdmin: () => void;
  isAdminView: boolean;
  user: User | null;
  onLogout: () => void;
  onOpenLogin: () => void;
  onOpenHistory: () => void;
}

const SECTIONS = [
  { id: "home-section", name: "Beranda" },
  { id: "promo-section", name: "Promo" },
  { id: "menu-section", name: "Menu" },
  { id: "reviews-section", name: "Ulasan" },
  { id: "newsletter-section", name: "Langganan" },
];

export default function GlassNavbar({
  cartCount,
  onOpenCart,
  onToggleAdmin,
  isAdminView,
  user,
  onLogout,
  onOpenLogin,
  onOpenHistory,
}: GlassNavbarProps) {
  const [activeSection, setActiveSection] = useState("home-section");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Monitor active section on scroll
  useEffect(() => {
    if (isAdminView) return;

    const options = {
      root: null,
      rootMargin: "-30% 0px -50% 0px",
      threshold: 0.1,
    };

    const handleIntersection = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, options);

    SECTIONS.forEach((sec) => {
      const element = document.getElementById(sec.id);
      if (element) observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, [isAdminView]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 90; // offset spacing for the sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      {/* Mobile Top Header (Visible only on < md) */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-md border-b border-white/[0.05] py-2.5 px-4 flex items-center justify-between">
        <div 
          onClick={() => {
            if (isAdminView) {
              onToggleAdmin();
            } else {
              scrollToSection("home-section");
            }
          }} 
          className="flex items-center gap-2 cursor-pointer select-none"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-emerald-600 to-green-700 flex items-center justify-center shadow-md">
            <ChefHat className="text-white w-3.5 h-3.5" />
          </div>
          <span className="font-display font-black tracking-wider text-xs bg-gradient-to-r from-emerald-700 to-green-900 bg-clip-text text-transparent">
            C For Cook Sir
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          {user ? (
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] sm:text-xs font-bold text-neutral-200 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-lg max-w-[90px] sm:max-w-[120px] truncate">
                {user.username}
              </span>
              
              {/* Jika role admin, beri tombol switcher view */}
              {user.role === "admin" && (
                <button
                  onClick={onToggleAdmin}
                  className={`px-2 py-1 rounded-md text-[9px] font-extrabold uppercase tracking-wider cursor-pointer border transition-all ${
                    isAdminView 
                      ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" 
                      : "text-neutral-400 bg-white/5 border-white/10"
                  }`}
                >
                  {isAdminView ? "Store" : "Admin"}
                </button>
              )}
            </div>
          ) : (
            <button
              onClick={onOpenLogin}
              className="px-2.5 py-1 rounded-lg text-[10px] text-black bg-white hover:bg-neutral-200 font-bold uppercase tracking-wider cursor-pointer"
            >
              Login
            </button>
          )}

          {user && (
            <button 
              onClick={onLogout} 
              className="p-1.5 rounded-lg text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
              title="Logout"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </header>

      {/* Desktop Header (Visible only on >= md) */}
      <header className="hidden md:block fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-6xl px-4">
        <nav id="navbar-main" className="glass-panel px-5 sm:px-7 py-3 flex items-center justify-between rounded-full relative z-50">
          
          {/* Brand Logo */}
          <div 
            onClick={() => { 
              if (isAdminView) {
                onToggleAdmin();
              } else {
                scrollToSection("home-section");
              }
            }}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer select-none group shrink-0"
          >
            <div className="w-8.5 h-8.5 sm:w-9 sm:h-9 rounded-full bg-gradient-to-tr from-emerald-600 to-green-700 flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:rotate-12">
              <ChefHat className="text-white w-4.5 h-4.5" />
            </div>
            <span className="font-display font-bold tracking-wider text-sm sm:text-base bg-gradient-to-r from-emerald-700 via-emerald-800 to-green-950 bg-clip-text text-transparent">
              C For Cook Sir
            </span>
          </div>

          {/* Navigation Links for Customer Portal (Desktop Center) */}
          {!isAdminView && (
            <div className="hidden lg:flex items-center gap-1 bg-emerald-500/5 p-1 rounded-full border border-emerald-500/10 backdrop-blur-sm">
              {SECTIONS.map((sec) => {
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-emerald-800 hover:text-emerald-950 hover:bg-emerald-500/10 border border-transparent"
                    }`}
                  >
                    {sec.name}
                  </button>
                );
              })}
            </div>
          )}

          {/* Action Controls Side (Right) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Admin Toggle button */}
            {!isAdminView ? (
              user?.role === "admin" && (
                <button
                  id="btn-goto-admin"
                  onClick={onToggleAdmin}
                  className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl text-emerald-800 hover:bg-emerald-500/10 border border-emerald-500/20 bg-emerald-100/50 text-xs font-semibold select-none cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Admin Room</span>
                </button>
              )
            ) : (
              <button
                id="btn-goto-store"
                onClick={onToggleAdmin}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-emerald-800 border border-emerald-500/20 hover:bg-emerald-500/10 bg-emerald-100 text-xs font-bold cursor-pointer select-none shadow-xs"
              >
                <Store className="w-3.5 h-3.5" />
                <span>Customer Storefront</span>
              </button>
            )}

            {/* Cart & History Trigger buttons */}
            {!isAdminView && (
              <div className="flex items-center gap-1.5">
                <button
                  id="btn-navbar-cart"
                  onClick={onOpenCart}
                  className="relative p-2.5 rounded-xl glass-button text-emerald-800 focus:outline-none hover:bg-emerald-500/10 cursor-pointer"
                  title="Tas Belanja"
                >
                  <ShoppingBag className="w-4 h-4 text-emerald-800" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold text-[10px] rounded-full flex items-center justify-center ring-2 ring-emerald-50 animate-pulse">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  id="btn-navbar-history"
                  onClick={onOpenHistory}
                  className="p-2.5 rounded-xl glass-button text-emerald-800 hover:text-emerald-950 focus:outline-none cursor-pointer hover:bg-emerald-500/10 transition-colors"
                  title="Riwayat & Lacak Pesanan"
                >
                  <History className="w-4 h-4 text-emerald-800" />
                </button>
              </div>
            )}

            {/* User Signin / Signout Portal button */}
            {user ? (
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="hidden md:inline text-xs font-medium text-neutral-300 max-w-[100px] truncate">
                  {user.username}
                </span>
                <button
                  id="btn-auth-logout"
                  onClick={onLogout}
                  className="p-2 rounded-xl text-neutral-400 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                  title="Keluar"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                id="btn-auth-trigger"
                onClick={onOpenLogin}
                className="px-3.5 sm:px-4.5 py-2 rounded-xl bg-white hover:bg-neutral-200 text-black font-semibold text-xs transition-colors select-none cursor-pointer"
              >
                Login
              </button>
            )}
          </div>
        </nav>
      </header>

      {/* Mobile Curved Bottom Navigation Bar (Visible only on < md) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-55 h-24 bg-gradient-to-t from-emerald-50/90 via-emerald-50/60 to-transparent pointer-events-none flex items-end justify-center px-4 pb-3">
        <div className="relative w-full max-w-[340px] h-16 pointer-events-auto">
          
          {/* Background SVG notch */}
          <svg 
            viewBox="0 0 320 56" 
            preserveAspectRatio="none" 
            className="absolute inset-0 w-full h-full text-[#e8f5ed] fill-current opacity-98 filter drop-shadow-[0_-4px_12px_rgba(4,47,26,0.12)]"
          >
            <path d="M 0 12 C 0 12, 0 8, 8 8 H 115 C 123 8, 128 35, 160 35 C 192 35, 197 8, 205 8 H 312 C 320 8, 320 12, 320 12 V 56 H 0 Z" />
          </svg>

          {/* SVG Border Outline overlay for crisp vector border layout */}
          <svg 
            viewBox="0 0 320 56" 
            preserveAspectRatio="none" 
            className="absolute inset-0 w-full h-full fill-none stroke-emerald-500/20 stroke-[1px] pointer-events-none"
          >
            <path d="M 0 12 C 0 12, 0 8, 8 8 H 115 C 123 8, 128 35, 160 35 C 192 35, 197 8, 205 8 H 312 C 320 8, 320 12, 320 12" />
          </svg>

          {/* Buttons Grid */}
          <div className="absolute inset-0 grid grid-cols-5 items-center justify-items-center px-1">
            
            {/* 1. Beranda */}
            <button 
              onClick={() => scrollToSection("home-section")}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                activeSection === "home-section" ? "text-emerald-700 font-extrabold" : "text-emerald-800/60"
              }`}
            >
              <Home className={`w-4 h-4 ${activeSection === "home-section" ? "text-emerald-700 scale-110" : "text-emerald-800/60"}`} />
              <span className={`text-[8.5px] tracking-wider uppercase font-extrabold ${activeSection === "home-section" ? "text-emerald-700" : "text-emerald-800/60"}`}>Beranda</span>
            </button>

            {/* 2. Menu */}
            <button 
              onClick={() => scrollToSection("menu-section")}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                activeSection === "menu-section" ? "text-emerald-700 font-extrabold" : "text-emerald-800/60"
              }`}
            >
              <ChefHat className={`w-4 h-4 ${activeSection === "menu-section" ? "text-emerald-700 scale-110" : "text-emerald-800/60"}`} />
              <span className={`text-[8.5px] tracking-wider uppercase font-extrabold ${activeSection === "menu-section" ? "text-emerald-700" : "text-emerald-800/60"}`}>Menu</span>
            </button>

            {/* 3. Floating Notch Cart Button (Center) */}
            <div className="relative -top-5">
              <button 
                onClick={onOpenCart}
                className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white flex items-center justify-center shadow-[0_4px_12px_rgba(16,185,129,0.3)] border-2 border-[#e8f5ed] focus:outline-none transition-transform active:scale-95 cursor-pointer relative"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-white text-emerald-700 font-extrabold text-[8.5px] w-4.5 h-4.5 rounded-full flex items-center justify-center ring-1 ring-emerald-500 animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>

            {/* 4. Riwayat / Lacak */}
            <button 
              onClick={onOpenHistory}
              className="flex flex-col items-center justify-center gap-0.5 text-emerald-800/60 hover:text-emerald-700 transition-colors cursor-pointer"
            >
              <History className="w-4 h-4 text-emerald-700" />
              <span className="text-[8.5px] tracking-wider uppercase font-bold text-emerald-700">Lacak</span>
            </button>

            {/* 5. Promo / Admin */}
            <button 
              onClick={() => {
                if (isAdminView) {
                  onToggleAdmin();
                } else {
                  if (user?.role === "admin") {
                    onToggleAdmin();
                  } else {
                    scrollToSection("promo-section");
                  }
                }
              }}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                isAdminView ? "text-emerald-700 font-bold" : "text-emerald-800/60"
              }`}
            >
              {isAdminView ? (
                <>
                  <Store className="w-4 h-4 text-emerald-700" />
                  <span className="text-[8.5px] tracking-wider uppercase font-bold text-emerald-700">Toko</span>
                </>
              ) : user?.role === "admin" ? (
                <>
                  <KeyRound className="w-4 h-4 text-emerald-800/60" />
                  <span className="text-[8.5px] tracking-wider uppercase font-semibold text-emerald-800/60">Admin</span>
                </>
              ) : (
                <>
                  <Compass className={`w-4 h-4 ${activeSection === "promo-section" ? "text-emerald-700 scale-110" : "text-emerald-800/60"}`} />
                  <span className={`text-[8.5px] tracking-wider uppercase font-semibold ${activeSection === "promo-section" ? "text-emerald-700" : "text-emerald-800/60"}`}>Promo</span>
                </>
              )}
            </button>

          </div>

        </div>
      </div>
    </>
  );
}
