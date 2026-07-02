import { useState } from "react";
import { Search, Sparkles, Filter } from "lucide-react";
import FoodCard from "./FoodCard";
import { FoodItem } from "../types";

interface MenuSectionProps {
  menuItems: FoodItem[];
  onAddToCart: (item: FoodItem) => void;
}

const CATEGORIES = ["All", "Appetizer", "Main Course", "Dessert"];

export default function MenuSection({ menuItems, onAddToCart }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Filter Items
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="menu-section" className="relative max-w-6xl w-full mx-auto px-4 py-20">
      
      {/* Decorative Blur Background Element */}
      <div className="absolute right-0 top-1/3 w-72 h-72 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

      {/* Title block */}
      <div className="flex flex-col items-center text-center gap-3 mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
          <Filter className="w-3.5 h-3.5" />
          <span>Sajian Paling Nagih</span>
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
          Katalog Menu Gokil
        </h2>
        <div className="w-16 h-1 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"></div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-md mt-1">
          Pilih sendiri hidangan ajaib racikan Chef andalan kita. Dijamin nagih pol, dibikin fresh pake bahan premium pilihan!
        </p>
      </div>

      {/* Filter and Search controls */}
      <div className="glass-panel p-4 sm:p-5 rounded-[32px] flex flex-col md:flex-row gap-4 items-center justify-between mb-10">
        
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none snap-x">
          {CATEGORIES.map((cat) => (
            <button
              id={`filter-pill-${cat}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold tracking-wide transition-all uppercase whitespace-nowrap snap-center cursor-pointer select-none ${
                selectedCategory === cat
                  ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/10 border border-transparent"
                  : "text-neutral-300 hover:text-white glass-button"
              }`}
            >
              {cat === "All" ? "Semua 🍽️" : cat}
            </button>
          ))}
        </div>

        {/* Input search */}
        <div className="relative w-full md:w-80">
          <input
            id="search-input"
            type="text"
            placeholder="Cari masakan gokil di sini..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-full font-medium text-xs text-white glass-input"
          />
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-neutral-400" />
        </div>
      </div>

      {/* Grid listing */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="h-full">
              <FoodCard item={item} onAddToCart={onAddToCart} />
            </div>
          ))}
        </div>
      ) : (
        <div className="glass-panel p-16 rounded-3xl text-center flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-neutral-800/50 flex items-center justify-center text-neutral-400">
            <Sparkles className="w-6 h-6 text-emerald-400" />
          </div>
          <h3 className="font-display font-bold text-lg text-white">Aduh, Menunya Gak Ketemu! 😭</h3>
          <p className="text-xs text-neutral-400 max-w-sm">
            Makanan yang loe cari gak ada di daftar nih. Coba deh ketik kata kunci lain atau pilih kategori yang berbeda!
          </p>
        </div>
      )}
    </section>
  );
}
