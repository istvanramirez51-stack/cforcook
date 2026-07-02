import { Star, Clock, ShoppingCart, ShieldAlert, Sparkles, Award } from "lucide-react";
import { FoodItem } from "../types";

interface FoodCardProps {
  item: FoodItem;
  onAddToCart: (item: FoodItem) => void;
}

export default function FoodCard({ item, onAddToCart }: FoodCardProps) {
  // Format Currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Get luxurious color palette according to category
  const getColorPalette = (category: string) => {
    switch (category) {
      case "Appetizer":
        return {
          glow: "bg-emerald-500/10 group-hover:bg-emerald-500/25",
          border: "hover:border-emerald-500/30 hover:shadow-[0_20px_50px_rgba(16,185,129,0.15)]",
          text: "text-emerald-400 group-hover:text-emerald-300",
          badge: "text-emerald-400 border-emerald-500/20 bg-emerald-950/40",
          icon: "text-emerald-400",
          chefBg: "bg-emerald-500/[0.02] border-emerald-500/10",
          chefText: "text-emerald-400",
          btn: "hover:bg-emerald-500 text-black hover:text-white hover:shadow-[0_0_15px_rgba(16,185,129,0.4)]"
        };
      case "Main Course":
        return {
          glow: "bg-amber-500/10 group-hover:bg-amber-500/25",
          border: "hover:border-amber-500/30 hover:shadow-[0_20px_50px_rgba(245,158,11,0.15)]",
          text: "text-amber-400 group-hover:text-amber-300",
          badge: "text-amber-400 border-amber-500/20 bg-amber-950/40",
          icon: "text-amber-400",
          chefBg: "bg-amber-500/[0.02] border-amber-500/10",
          chefText: "text-amber-400",
          btn: "hover:bg-amber-500 text-black hover:text-white hover:shadow-[0_0_15px_rgba(245,158,11,0.4)]"
        };
      case "Dessert":
        return {
          glow: "bg-rose-500/10 group-hover:bg-rose-500/25",
          border: "hover:border-rose-500/30 hover:shadow-[0_20px_50px_rgba(244,63,94,0.15)]",
          text: "text-rose-400 group-hover:text-rose-300",
          badge: "text-rose-400 border-rose-500/20 bg-rose-950/40",
          icon: "text-rose-400",
          chefBg: "bg-rose-500/[0.02] border-rose-500/10",
          chefText: "text-rose-400",
          btn: "hover:bg-rose-500 text-black hover:text-white hover:shadow-[0_0_15px_rgba(244,63,94,0.4)]"
        };
      default:
        return {
          glow: "bg-orange-500/10 group-hover:bg-orange-500/25",
          border: "hover:border-orange-500/30 hover:shadow-[0_20px_50px_rgba(249,115,22,0.15)]",
          text: "text-orange-400 group-hover:text-orange-300",
          badge: "text-orange-400 border-orange-500/20 bg-orange-950/40",
          icon: "text-orange-400",
          chefBg: "bg-orange-500/[0.02] border-orange-500/10",
          chefText: "text-orange-400",
          btn: "hover:bg-orange-500 text-black hover:text-white hover:shadow-[0_0_15px_rgba(249,115,22,0.4)]"
        };
    }
  };

  const colors = getColorPalette(item.category);

  return (
    <div 
      className={`relative group rounded-[36px] overflow-hidden glass-panel flex flex-col h-full transition-all duration-500 hover:-translate-y-2 border border-white/5 ${colors.border} ${
        !item.isAvailable ? "opacity-60" : ""
      }`}
    >
      {/* Absolute background blur highlight */}
      <div className={`absolute -top-12 -right-12 w-28 h-28 rounded-full blur-2xl transition-all duration-500 pointer-events-none ${colors.glow}`}></div>

      {/* Culinary Visual with Interactive Scale Zoom */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
          referrerPolicy="no-referrer"
        />

        {/* Cinematic Backdrop Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d0714] via-black/10 to-transparent"></div>

        {/* Dynamic Float Pill Badges */}
        <div className="absolute top-4 left-4 flex gap-1.5 flex-wrap">
          <span className={`glass-panel border px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase backdrop-blur-md ${colors.badge}`}>
            {item.category}
          </span>
          {item.isFeatured && (
            <span className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider text-black uppercase shadow-[0_4px_12px_rgba(245,158,11,0.25)] flex items-center gap-1">
              <Award className="w-3 h-3 text-black fill-black shrink-0" />
              <span>Chef's Choice</span>
            </span>
          )}
        </div>

        {/* Est. Cook/Prep Time */}
        <div className="absolute bottom-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel border border-white/5 text-[10px] font-semibold text-neutral-300 bg-black/40 backdrop-blur-md">
          <Clock className="w-3.5 h-3.5 text-neutral-400" />
          <span>{item.prepTime}</span>
        </div>
      </div>

      {/* Main Metadata & Curated Features */}
      <div className="p-6 flex flex-col flex-grow justify-between gap-4">
        <div className="flex flex-col gap-3">
          {/* Title & Gastronomy Rating */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-display font-semibold text-base sm:text-lg text-white group-hover:text-white transition-colors">
              {item.name}
            </h3>
            <div className="flex items-center gap-1 shrink-0 glass-panel border border-white/5 px-2.5 py-1 rounded-full bg-white/[0.02]">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
              <span className="text-[10px] font-extrabold text-white">{item.rating}</span>
            </div>
          </div>

          <p className="text-xs text-neutral-300 leading-relaxed">
            {item.description}
          </p>

          {/* Luxury Chef Note section */}
          {item.chefNote && (
            <div className={`p-3.5 rounded-2xl border text-left relative overflow-hidden transition-all duration-300 ${colors.chefBg}`}>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Sparkles className={`w-3.5 h-3.5 ${colors.chefText}`} />
                <span className={`text-[9px] uppercase tracking-widest font-black ${colors.chefText}`}>
                  Master Chef Note
                </span>
              </div>
              <p className="text-[10.5px] text-neutral-300 italic leading-relaxed">
                "{item.chefNote}"
              </p>
              {item.pairing && (
                <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center gap-1.5 text-[9.5px] text-neutral-400">
                  <span className="font-bold text-neutral-300">Saran Pairing:</span>
                  <span className="font-medium italic">{item.pairing}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Pricing & Checkout Activation Area */}
        <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-2">
          <div className="flex flex-col">
            <span className="text-[9px] text-neutral-400 font-bold tracking-wider uppercase">Culinary Price</span>
            <span className={`text-base sm:text-lg font-mono font-bold tracking-tight ${colors.text}`}>
              {formatIDR(item.price)}
            </span>
          </div>

          {item.isAvailable ? (
            <button
              id={`btn-add-to-cart-${item.id}`}
              onClick={() => onAddToCart(item)}
              className={`p-3 rounded-2xl bg-white text-black transition-all duration-300 transform active:scale-95 shadow-md flex items-center justify-center cursor-pointer ${colors.btn}`}
              title="Add to culinary selections"
            >
              <ShoppingCart className="w-4.5 h-4.5" />
            </button>
          ) : (
            <div className="flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2.5 py-1.5 rounded-lg border border-rose-500/20">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>OUT OF STOCK</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
