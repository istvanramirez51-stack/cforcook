import React, { useState, useRef } from "react";
import { Plus, ToggleLeft, ToggleRight, Trash2, Image, ListPlus, Flame, Star, Coins, Edit, ArrowLeft, RefreshCw } from "lucide-react";
import { FoodItem } from "../types";

interface AdminMenuEditorProps {
  menuItems: FoodItem[];
  onAddNewItem: (formData: FormData) => Promise<boolean>;
  onUpdateItem: (itemId: string, formData: FormData) => Promise<boolean>;
  onToggleAvailability: (itemId: string, currentStatus: boolean) => void;
  onDeleteItem: (itemId: string) => void;
  onResetToDefault?: () => void;
}

export default function AdminMenuEditor({
  menuItems,
  onAddNewItem,
  onUpdateItem,
  onToggleAvailability,
  onDeleteItem,
  onResetToDefault,
}: AdminMenuEditorProps) {
  // Editing state
  const [editingItem, setEditingItem] = useState<FoodItem | null>(null);

  // Form input states
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Signature");
  const [prepTime, setPrepTime] = useState("15 min");
  const [isFeatured, setIsFeatured] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  
  // File state
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);
  
  // Format Currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleStartEdit = (item: FoodItem) => {
    setEditingItem(item);
    setName(item.name);
    setDescription(item.description);
    setPrice(String(item.price));
    setCategory(item.category);
    setPrepTime(item.prepTime);
    setIsFeatured(item.isFeatured);
    setImageUrl(item.image.startsWith("blob:") ? "" : item.image);
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setName("");
    setDescription("");
    setPrice("");
    setCategory("Signature");
    setPrepTime("15 min");
    setIsFeatured(false);
    setImageUrl("");
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !price) {
      alert("Silakan isi nama, deskripsi, dan harga hidangan.");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("prepTime", prepTime);
      formData.append("isFeatured", String(isFeatured));
      formData.append("imageUrl", imageUrl);

      if (selectedFile) {
        formData.append("imageFile", selectedFile);
      }

      if (editingItem) {
        // Edit flow
        const success = await onUpdateItem(editingItem.id, formData);
        if (success) {
          handleCancelEdit();
        }
      } else {
        // Create flow
        const success = await onAddNewItem(formData);
        if (success) {
          setName("");
          setDescription("");
          setPrice("");
          setCategory("Signature");
          setPrepTime("15 min");
          setIsFeatured(false);
          setImageUrl("");
          setSelectedFile(null);
          if (fileInputRef.current) fileInputRef.current.value = "";
        }
      }
    } catch (err) {
      console.error(err);
      alert(editingItem ? "Gagal memperbarui menu kuliner" : "Gagal menambahkan menu kuliner baru");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
      
      {/* LEFT COLUMN: Add/Edit Food Form (5 Cols) */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-2xl flex flex-col gap-5">
          {editingItem ? (
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <Edit className="w-5 h-5 text-amber-400" />
                <h3 className="font-display font-semibold text-lg text-white">Edit Menu Hidangan</h3>
              </div>
              <button
                type="button"
                onClick={handleCancelEdit}
                className="text-[10px] font-bold text-neutral-400 hover:text-white flex items-center gap-1 cursor-pointer bg-white/5 hover:bg-white/10 px-2.5 py-1 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Batal</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <ListPlus className="w-5 h-5 text-emerald-400" />
              <h3 className="font-display font-semibold text-lg text-white">Tambah Menu Baru</h3>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
            {/* Name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                Nama Hidangan Loe
              </label>
              <input
                id="input-menu-name"
                type="text"
                required
                placeholder="cth: Wagyu Burger Melt"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="px-4 py-2 text-xs text-white rounded-xl glass-input"
              />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                Deskripsi Kelezatan Menu
              </label>
              <textarea
                id="input-menu-desc"
                rows={3}
                required
                placeholder="Tulis bahan premium, detail rasa, atau keunikan menu yang bikin auto ngiler..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="px-4 py-2.5 text-xs text-white rounded-xl glass-input resize-none"
              />
            </div>

            {/* Pricing & Prep Time */}
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                  <Coins className="w-3 h-3 text-emerald-400" />
                  <span>Harga (Rp)</span>
                </label>
                <input
                  id="input-menu-price"
                  type="number"
                  required
                  placeholder="cth: 45000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="px-4 py-2 text-xs text-white rounded-xl glass-input"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                  Waktu Masak (Est.)
                </label>
                <input
                  id="input-menu-time"
                  type="text"
                  placeholder="cth: 15 menit"
                  value={prepTime}
                  onChange={(e) => setPrepTime(e.target.value)}
                  className="px-4 py-2 text-xs text-white rounded-xl glass-input"
                />
              </div>
            </div>

            {/* Category selection */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">
                Kategori Menu
              </label>
              <select
                id="input-menu-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2 text-xs text-white rounded-xl glass-input bg-neutral-950 cursor-pointer"
                style={{ backgroundColor: "#020704", color: "#ffffff" }}
              >
                <option value="Signature" className="bg-neutral-900 text-white" style={{ backgroundColor: "#171717", color: "#ffffff" }}>Signature (Rekomendasi Utama)</option>
                <option value="Vanguard" className="bg-neutral-900 text-white" style={{ backgroundColor: "#171717", color: "#ffffff" }}>Vanguard (Karya Molekuler)</option>
                <option value="Elixirs" className="bg-neutral-900 text-white" style={{ backgroundColor: "#171717", color: "#ffffff" }}>Elixirs (Minuman Segar)</option>
                <option value="Delicacies" className="bg-neutral-900 text-white" style={{ backgroundColor: "#171717", color: "#ffffff" }}>Delicacies (Makanan Penutup)</option>
              </select>
            </div>

            {/* Image Selection - File upload OR url fallback */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-1">
                <Image className="w-3 h-3 text-emerald-400" />
                <span>Upload Foto Makanan Loe (Multer / Ganti Gambar)</span>
              </label>
              
              <input
                id="input-menu-file"
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleFileChange}
                className="text-xs text-neutral-300 bg-white/3 p-2 rounded-xl border border-white/5 file:mr-3 file:py-1 file:px-2.5 file:rounded-md file:border-0 file:text-[10px] file:font-bold file:bg-emerald-500/10 file:text-emerald-400 hover:file:bg-emerald-500/20 cursor-pointer"
              />

              <div className="flex items-center gap-2 py-1">
                <span className="h-px bg-white/5 grow"></span>
                <span className="text-[9px] font-bold text-neutral-500 uppercase">Atau tempel link URL foto</span>
                <span className="h-px bg-white/5 grow"></span>
              </div>

              <input
                id="input-menu-image-url"
                type="url"
                placeholder="https://images.unsplash.com/..."
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                disabled={!!selectedFile}
                className="px-4 py-2 text-xs text-white rounded-xl glass-input disabled:opacity-50"
              />
            </div>

            {/* Featured toggle */}
            <label className="flex items-center gap-3.5 mt-2 cursor-pointer select-none">
              <input
                id="input-menu-featured"
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
                className="sr-only"
              />
              <div className="w-10 h-6 shrink-0 bg-neutral-900 border border-white/10 rounded-full p-0.5 transition-colors duration-300 focus-within:ring-2 focus-within:ring-emerald-500">
                <div
                  className={`w-4.5 h-4.5 rounded-full bg-emerald-400 transition-transform duration-300 ${
                    isFeatured ? "translate-x-4 bg-emerald-500" : ""
                  }`}
                />
              </div>
              <span className="text-xs font-semibold text-neutral-300">Tampilin di Sorotan Utama (Featured)</span>
            </label>

            {editingItem ? (
              <div className="flex gap-2.5 mt-2">
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="flex-1 py-3 px-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-white/5 text-neutral-300 text-xs font-bold uppercase tracking-wider text-center cursor-pointer transition-colors"
                >
                  Batal
                </button>
                <button
                  id="submit-new-menu"
                  type="submit"
                  disabled={loading}
                  className="flex-[2] orange-glow-btn py-3 px-3 rounded-xl text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>{loading ? "Menyimpan..." : "Simpan Perubahan 💾"}</span>
                </button>
              </div>
            ) : (
              <button
                id="submit-new-menu"
                type="submit"
                disabled={loading}
                className="orange-glow-btn w-full mt-2 py-3.5 rounded-xl text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{loading ? "Lagi Memproses Menu..." : "Rilis Menu Baru Sekarang! 🚀"}</span>
              </button>
            )}
          </form>
        </div>
      </div>

      {/* RIGHT COLUMN: Inventory Grid & Items Action list (7 Cols) */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="glass-panel p-6 rounded-2xl flex flex-col h-full">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/5 pb-3 mb-4">
            <div className="text-left">
              <h3 className="font-display font-semibold text-lg text-white">Stok & Katalog Menu Aktif</h3>
              <p className="text-[10px] text-neutral-400 mt-0.5">Loe bisa edit langsung file <code className="text-amber-400 font-mono">src/config/menuConfig.ts</code> dari kodingan!</p>
            </div>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              {onResetToDefault && (
                <button
                  type="button"
                  onClick={onResetToDefault}
                  className="px-2.5 py-1 text-[10px] font-bold text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 rounded-lg cursor-pointer transition-colors"
                  title="Reset semua menu kembali ke file konfigurasi kodingan"
                >
                  Reset ke Kodingan 🔄
                </button>
              )}
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full whitespace-nowrap">
                {menuItems.length} Menu
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[80vh] overflow-y-auto pr-1">
            {menuItems.map((item) => (
              <div 
                key={item.id} 
                className={`glass-panel p-4 rounded-xl flex flex-col justify-between gap-4 border border-white/5 bg-neutral-950/20 text-left transition-colors ${
                  !item.isAvailable ? "opacity-60" : ""
                }`}
              >
                
                {/* Visual Metadata row */}
                <div className="flex gap-3 items-start">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded-lg border border-white/10 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-[8px] font-bold text-emerald-400 uppercase tracking-widest mb-0.5">
                      {item.category}
                    </span>
                    <h4 className="text-xs font-semibold text-white truncate" title={item.name}>
                      {item.name}
                    </h4>
                    <span className="text-xs font-mono font-bold text-neutral-300 mt-0.5">
                      {formatIDR(item.price)}
                    </span>
                  </div>
                </div>

                {/* Info Pills section */}
                <div className="flex gap-2 flex-wrap">
                  {item.isFeatured && (
                    <span className="text-[8px] font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/10 flex items-center gap-1 uppercase">
                      <Star className="w-2.5 h-2.5 fill-amber-300" />
                      <span>Featured</span>
                    </span>
                  )}
                  <span className="text-[8px] font-bold text-neutral-300 bg-white/5 px-2 py-0.5 rounded flex items-center gap-1 uppercase">
                    <span>Est: {item.prepTime}</span>
                  </span>
                </div>

                {/* Interaction list */}
                <div className="flex items-center justify-between pt-3 border-t border-white/5">
                  
                  {/* Availability toggle switch */}
                  <button
                    onClick={() => onToggleAvailability(item.id, item.isAvailable)}
                    className="flex items-center gap-2 text-[10px] font-bold text-neutral-400 hover:text-white transition-all cursor-pointer"
                  >
                    {item.isAvailable ? (
                      <div className="flex items-center gap-1.5 text-emerald-400">
                        <ToggleRight className="w-5.5 h-5.5 text-emerald-400" />
                        <span>Tersedia di Dapur</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1.5 text-rose-400">
                        <ToggleLeft className="w-5.5 h-5.5 text-rose-400" />
                        <span>Stok Habis / Kosong</span>
                      </div>
                    )}
                  </button>

                  {/* Extract Completely (Delete) & Edit */}
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => handleStartEdit(item)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        editingItem?.id === item.id
                          ? "text-amber-400 bg-amber-500/20"
                          : "text-neutral-400 hover:text-amber-400 hover:bg-neutral-800"
                      }`}
                      title="Edit detail & ganti gambar menu"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onDeleteItem(item.id)}
                      className="p-1.5 text-neutral-400 hover:text-red-400 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer"
                      title="Hapus menu ini"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                </div>

              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}
