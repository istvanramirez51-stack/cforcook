import { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  Trash2, 
  X, 
  ArrowRight, 
  SlidersHorizontal, 
  Sparkles, 
  UserCheck, 
  Plus, 
  Minus, 
  ChevronRight, 
  Package, 
  Clock, 
  PhoneCall, 
  Database,
  Grid3X3,
  ListTodo
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Components
import GlassNavbar from "./components/GlassNavbar";
import HeroSection from "./components/HeroSection";
import MenuSection from "./components/MenuSection";
import CheckoutModal from "./components/CheckoutModal";
import LoginModal from "./components/LoginModal";
import AdminOrders from "./components/AdminOrders";
import AdminMenuEditor from "./components/AdminMenuEditor";
import ScrollVelocity from "./components/ScrollVelocity";
import PromoAndAboutSection from "./components/PromoAndAboutSection";
import CustomerReviewsSection from "./components/CustomerReviewsSection";
import NewsletterSubscription from "./components/NewsletterSubscription";
import CustomerHistoryModal from "./components/CustomerHistoryModal";

// Config & Types
import { INITIAL_MENU_ITEMS, IMAGES_CONFIG } from "./config/menuConfig";
import { FoodItem, CartItem, Order, User } from "./types";

export default function App() {
  // Restore initial menu items from localStorage or fallback to INITIAL_MENU_ITEMS
  const loadLocalMenuItems = (): FoodItem[] => {
    try {
      const local = localStorage.getItem("glass_menu_items");
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed) && parsed.length === INITIAL_MENU_ITEMS.length) {
          // Merge new luxury properties to ensure they show up even if older items are saved
          return parsed.map((item: FoodItem) => {
            const original = INITIAL_MENU_ITEMS.find(i => i.id === item.id);
            if (original) {
              return {
                ...item,
                chefNote: item.chefNote || original.chefNote,
                pairing: item.pairing || original.pairing,
                accentColor: item.accentColor || original.accentColor
              };
            }
            return item;
          });
        }
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_MENU_ITEMS;
  };

  // Restore initial orders from localStorage or empty array
  const loadLocalOrders = (): Order[] => {
    try {
      const local = localStorage.getItem("glass_orders");
      if (local) {
        const parsed = JSON.parse(local);
        if (Array.isArray(parsed)) {
          return parsed;
        }
      }
    } catch (e) {
      console.error(e);
    }
    return [];
  };

  // Menu and Cart Data Store States
  const [menuItems, setMenuItems] = useState<FoodItem[]>(loadLocalMenuItems);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>(loadLocalOrders);

  // Promo Code States
  const [appliedPromo, setAppliedPromo] = useState<string>("");
  const [promoDiscount, setPromoDiscount] = useState<number>(0);

  const handleApplyPromo = (code: string, discountPercent: number) => {
    if (appliedPromo === code) {
      setAppliedPromo("");
      setPromoDiscount(0);
    } else {
      setAppliedPromo(code);
      setPromoDiscount(discountPercent);
    }
  };

  // Open/Close Toggles
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isCustomerHistoryOpen, setIsCustomerHistoryOpen] = useState(false);

  // Authentication Info
  const [user, setUser] = useState<User | null>(null);
  
  // Admin Panel Tab Selection
  const [adminTab, setAdminTab] = useState<"orders" | "inventory">("orders");

  // Format Currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  /* --- API SYNCHRONIZATION WORKFLOWS --- */

  // On Mounting: restore tokens and load catalog
  useEffect(() => {
    // Restore Session
    const savedToken = localStorage.getItem("user_token");
    const savedUser = localStorage.getItem("user_info");
    if (savedToken && savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as User;
        setUser({ ...parsed, token: savedToken });
      } catch (e) {
        console.error(e);
      }
    }

    // Load initial data
    fetchMenuItems();
    fetchOrdersHistory();
  }, []);

  // Sync orders with backend when AdminView, Cart checkout, or Customer History is active
  useEffect(() => {
    if (isAdminView || isCustomerHistoryOpen) {
      fetchOrdersHistory();
    }
  }, [isAdminView, isCustomerHistoryOpen]);

  // Synchronize menu state to localStorage automatically on changes
  useEffect(() => {
    try {
      localStorage.setItem("glass_menu_items", JSON.stringify(menuItems));
    } catch (e) {
      console.error("Gagal menyinkronkan menu ke localStorage:", e);
    }
  }, [menuItems]);

  // Synchronize orders state to localStorage automatically on changes
  useEffect(() => {
    try {
      localStorage.setItem("glass_orders", JSON.stringify(orders));
    } catch (e) {
      console.error("Gagal menyinkronkan pesanan ke localStorage:", e);
    }
  }, [orders]);

  const fetchMenuItems = async () => {
    // Purely client-side state
  };

  const fetchOrdersHistory = async () => {
    // Purely client-side state
  };

  /* --- CART OPERATIONS --- */
  const handleAddToCart = (item: FoodItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.item.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.item.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
    // Open sidebar for feedback confirmation
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => {
          if (i.item.id === itemId) {
            return { ...i, quantity: i.quantity + delta };
          }
          return i;
        })
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prev) => prev.filter((i) => i.item.id !== itemId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  /* --- AUTHENTICATION ACTIONS --- */
  const handleLoginSuccess = (verifiedUser: User) => {
    setUser(verifiedUser);
    if (verifiedUser.role === "admin") {
      setIsAdminView(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user_token");
    localStorage.removeItem("user_info");
    setUser(null);
    setIsAdminView(false);
  };

  /* --- ADMIN CATALOG INVENTORY WORKFLOWS --- */
  const handleAddNewMenu = async (formData: FormData): Promise<boolean> => {
    const name = (formData.get("name") as string) || "Hidangan Baru";
    const description = (formData.get("description") as string) || "Dibuat dengan bahan-bahan premium pilihan.";
    const priceStr = formData.get("price") as string;
    const category = (formData.get("category") as string) || "Signature";
    const prepTime = (formData.get("prepTime") as string) || "15 min";
    const isFeatured = formData.get("isFeatured") === "true";
    const price = parseFloat(priceStr) || 0;

    const imageFile = formData.get("imageFile") as File;
    let imageUrl = (formData.get("imageUrl") as string) || IMAGES_CONFIG.defaultMenuPlaceholder;

    if (imageFile && imageFile.size > 0) {
      imageUrl = URL.createObjectURL(imageFile);
    }

    const newItem: FoodItem = {
      id: `m-${Date.now()}`,
      name,
      description,
      price,
      category,
      image: imageUrl,
      isAvailable: true,
      isFeatured,
      rating: parseFloat((4.5 + Math.random() * 0.5).toFixed(1)),
      prepTime
    };

    setMenuItems(prev => [newItem, ...prev]);
    return true;
  };

  const handleUpdateMenu = async (itemId: string, formData: FormData): Promise<boolean> => {
    const name = (formData.get("name") as string);
    const description = (formData.get("description") as string);
    const priceStr = formData.get("price") as string;
    const category = (formData.get("category") as string);
    const prepTime = (formData.get("prepTime") as string);
    const isFeatured = formData.get("isFeatured") === "true";
    const price = parseFloat(priceStr) || 0;

    const imageFile = formData.get("imageFile") as File;
    let imageUrl = (formData.get("imageUrl") as string);

    setMenuItems(prev => prev.map(item => {
      if (item.id === itemId) {
        let finalImageUrl = imageUrl || item.image;
        if (imageFile && imageFile.size > 0) {
          finalImageUrl = URL.createObjectURL(imageFile);
        }
        return {
          ...item,
          name: name || item.name,
          description: description || item.description,
          price: price !== undefined ? price : item.price,
          category: category || item.category,
          image: finalImageUrl,
          isFeatured,
          prepTime: prepTime || item.prepTime
        };
      }
      return item;
    }));
    return true;
  };

  const handleToggleAvailability = async (itemId: string, currentStatus: boolean) => {
    setMenuItems(prev => prev.map(item => item.id === itemId ? { ...item, isAvailable: !currentStatus } : item));
  };

  const handleDeleteItem = async (itemId: string) => {
    if (!confirm("Apakah Anda yakin ingin menghapus hidangan ini secara permanen?")) {
      return;
    }
    setMenuItems(prev => prev.filter(item => item.id !== itemId));
  };

  const handleResetMenuToDefault = () => {
    if (confirm("Reset seluruh katalog menu kembali ke kodingan utama (menuConfig.ts)? Semua menu kustom buatan loe bakal diganti.")) {
      setMenuItems(INITIAL_MENU_ITEMS);
      localStorage.setItem("glass_menu_items", JSON.stringify(INITIAL_MENU_ITEMS));
    }
  };

  /* --- ADMIN ORDERS STATUS TRANSITIONS --- */
  const handleUpdateOrderStatus = async (
    orderId: string,
    status: "Pending" | "Processing" | "Completed" | "Dimasak" | "Pengantaran" | "Lakukan Pembayaran" | "Selesai"
  ) => {
    setOrders(prev => prev.map(ord => ord.id === orderId ? { ...ord, status } : ord));
  };

  const handleDeleteOrder = async (orderId: string) => {
    if (!confirm("Hapus pesanan ini secara permanen?")) {
      return;
    }
    setOrders(prev => prev.filter(ord => ord.id !== orderId));
  };

  // Scroll smoothly to menu element
  const handleScrollToMenu = () => {
    document.getElementById("menu-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen animated-mesh-bg overflow-x-hidden flex flex-col justify-between">
      {/* Mesh Gradient Background Layers for Artistic Flair */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-emerald-950/20 rounded-full blur-[130px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-emerald-900/15 rounded-full blur-[130px]"></div>
        <div className="absolute top-[30%] left-[40%] w-[40%] h-[40%] bg-teal-950/20 rounded-full blur-[130px]"></div>
      </div>
      
      {/* Floating Header Navbar */}
      <GlassNavbar
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onToggleAdmin={() => setIsAdminView(!isAdminView)}
        isAdminView={isAdminView}
        user={user}
        onLogout={handleLogout}
        onOpenLogin={() => setIsLoginOpen(true)}
        onOpenHistory={() => setIsCustomerHistoryOpen(true)}
      />

      {/* PRIMARY VIEWS SWITCHER */}
      <main className="flex-grow pt-8 pb-24 md:pb-0">
        
        {!isAdminView ? (
          /* --- CUSTOMER STOREFRONT PORTAL --- */
          <div className="flex flex-col gap-4">
            
            {/* Cinematic Hero */}
            <HeroSection onScrollToMenu={handleScrollToMenu} />

            {/* Separator / Scroll Velocity Banner */}
            <ScrollVelocity />

            {/* Promo Vouchers & Philosophy Section */}
            <PromoAndAboutSection onApplyPromo={handleApplyPromo} appliedPromo={appliedPromo} />

            {/* Menu List of items */}
            <MenuSection menuItems={menuItems} onAddToCart={handleAddToCart} />

            {/* Live Customer Reviews Section */}
            <CustomerReviewsSection />

            {/* Newsletter Subscription Footer Section */}
            <NewsletterSubscription />
            
          </div>
        ) : (
          /* --- ADVANCED ADMIN HUB (DARK GLASS MODE WORKSPACE) --- */
          <div className="max-w-6xl w-full mx-auto px-4 pt-28 pb-16 relative z-10 flex flex-col gap-6">
            
            {/* Admin Header with Glowing Borders */}
            <div className="glass-panel p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="text-left flex flex-col items-start gap-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest">
                  <Database className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Admin Workspace Active</span>
                </div>
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  C For Cook Sir - Management Panel
                </h1>
                <p className="text-xs text-neutral-400">
                  Operasional database, status log antrean, dan otorisasi menu kuliner tanpa perantara.
                </p>
              </div>

              {/* View/Tab Controllers inside a mini glass button row */}
              <div className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded-xl border border-white/5 w-full sm:w-auto">
                <button
                  id="tab-admin-orders"
                  onClick={() => setAdminTab("orders")}
                  className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    adminTab === "orders"
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500/80 text-white shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <ListTodo className="w-4 h-4" />
                  <span>Transactions Queue</span>
                </button>
                <button
                  id="tab-admin-inventory"
                  onClick={() => setAdminTab("inventory")}
                  className={`flex-1 sm:flex-initial px-4 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    adminTab === "inventory"
                      ? "bg-gradient-to-r from-emerald-500 to-teal-500/80 text-white shadow-md"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Grid3X3 className="w-4 h-4" />
                  <span>Culinary Catalog</span>
                </button>
              </div>
            </div>

            {/* Active Workspace View Rendering */}
            <AnimatePresence mode="wait">
              {adminTab === "orders" ? (
                <motion.div
                  key="orders-work"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <AdminOrders
                    orders={orders}
                    onUpdateStatus={handleUpdateOrderStatus}
                    onDeleteOrder={handleDeleteOrder}
                    onRefresh={fetchOrdersHistory}
                  />
                </motion.div>
              ) : (
                <motion.div
                  key="catalog-work"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.3 }}
                >
                  <AdminMenuEditor
                    menuItems={menuItems}
                    onAddNewItem={handleAddNewMenu}
                    onUpdateItem={handleUpdateMenu}
                    onToggleAvailability={handleToggleAvailability}
                    onDeleteItem={handleDeleteItem}
                    onResetToDefault={handleResetMenuToDefault}
                  />
                </motion.div>
              )}
            </AnimatePresence>

          </div>
        )}

      </main>

      {/* --- CART DRAWER OVERLAY (SLIDE IN RIGHT PANEL) --- */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-55 flex justify-end">
            {/* Backdrop close area */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm cursor-pointer"
            />

            {/* Slide-out Drawer Box */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="relative w-full max-w-md h-full glass-panel-heavy border-l border-white/10 flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-2.5 text-white">
                  <ShoppingBag className="w-5 h-5 text-emerald-400" />
                  <span className="font-display font-semibold text-base sm:text-lg">Kantong Belanjaan</span>
                  <span className="text-xs bg-emerald-500/10 text-emerald-400 font-bold px-2.5 py-0.5 rounded-full ring-1 ring-emerald-500/20">
                    {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Sajian
                  </span>
                </div>
                <button
                  id="btn-close-cart-drawer"
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer List Content */}
              <div className="flex-grow overflow-y-auto p-6 divide-y divide-white/5">
                {cartItems.length > 0 ? (
                  cartItems.map((cItem) => (
                    <div key={cItem.item.id} className="py-4 flex items-center justify-between gap-4 text-left">
                      
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={cItem.item.image}
                          alt={cItem.item.name}
                          className="w-12 h-12 object-cover rounded-xl border border-white/10 shrink-0"
                          referrerPolicy="no-referrer"
                        />
                        <div className="min-w-0">
                          <h4 className="text-xs font-semibold text-white truncate max-w-[160px]">
                            {cItem.item.name}
                          </h4>
                          <span className="text-[10px] font-mono font-medium text-neutral-400 block mt-0.5">
                            {formatIDR(cItem.item.price * cItem.quantity)}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Toggles */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5 bg-neutral-900/50 border border-white/5 rounded-lg p-1">
                          <button
                            onClick={() => handleUpdateCartQuantity(cItem.item.id, -1)}
                            className="text-neutral-400 hover:text-white p-0.5 rounded cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold text-white px-1">{cItem.quantity}</span>
                          <button
                            onClick={() => handleUpdateCartQuantity(cItem.item.id, 1)}
                            className="text-neutral-400 hover:text-white p-0.5 rounded cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveItem(cItem.item.id)}
                          className="text-neutral-400 hover:text-rose-400 p-1 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                    </div>
                  ))
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center gap-3 pt-24 text-neutral-500">
                    <ShoppingBag className="w-10 h-10 text-neutral-600 animate-bounce" />
                    <p className="text-xs font-medium">Kantong belanjaan loe kosong melompong nih!</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-xs font-bold text-emerald-400 hover:text-emerald-300 underline underline-offset-4 cursor-pointer"
                    >
                      Kuy kepoin hidangan gokil kita
                    </button>
                  </div>
                )}
              </div>

              {/* Drawer Footer Checkout CTA */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-emerald-500/10 bg-[#f0f9f4] flex flex-col gap-4">
                  <div className="flex items-center justify-between text-white font-semibold">
                    <span className="text-xs text-neutral-400 uppercase font-semibold">Total Harga</span>
                    <span className="text-sm font-mono font-bold tracking-tight">
                      {formatIDR(cartItems.reduce((acc, i) => acc + i.item.price * i.quantity, 0))}
                    </span>
                  </div>

                  <button
                    id="btn-process-checkout"
                    onClick={() => {
                      setIsCartOpen(false);
                      setIsCheckoutOpen(true);
                    }}
                    className="orange-glow-btn w-full py-3.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Lanjut Checkout, Kuy! 🚀</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- CULINARY CHECKOUT MODAL POP-UP --- */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        appliedPromo={appliedPromo}
        promoDiscount={promoDiscount}
        onOrderCreated={(newOrder) => setOrders((prev) => [newOrder, ...prev])}
      />

      {/* --- USER/ADMIN GATEWAY PORTAL MODAL --- */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* --- CUSTOMER HISTORY STATUS TRACKER MODAL --- */}
      <CustomerHistoryModal
        isOpen={isCustomerHistoryOpen}
        onClose={() => setIsCustomerHistoryOpen(false)}
        orders={orders}
        user={user}
      />

      {/* --- FOOTER CARD (THEMED SLATE BLACK) --- */}
      <footer className="glass-panel border-t-0 p-8 text-center rounded-none relative z-10 select-none">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-neutral-400 text-xs">
          <div className="flex items-center gap-1.5 font-display font-medium tracking-wide text-neutral-200">
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 w-2.5 h-2.5 rounded-full"></span>
            <span>C For Cook Sir • COCOK ABIS</span>
          </div>
          <p>© 2026 C For Cook Sir. Kuliner mewah independen buatan anak bangsa.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-white transition-colors cursor-pointer">Catering Policies</span>
            <span className="hover:text-white transition-colors cursor-pointer">Privacy System</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
