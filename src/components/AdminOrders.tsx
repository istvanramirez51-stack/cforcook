import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  TrendingUp, 
  ShoppingBag, 
  Star, 
  PhoneCall, 
  Instagram, 
  ChevronRight, 
  CheckCircle2, 
  Trash2, 
  Clock, 
  AlertCircle,
  Sparkles,
  RefreshCw,
  Truck,
  Building,
  MapPin,
  Flame,
  DollarSign,
  Activity,
  LayoutGrid,
  List
} from "lucide-react";
import { Order } from "../types";

interface AdminOrdersProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, status: "Pending" | "Processing" | "Completed" | "Dimasak" | "Pengantaran" | "Lakukan Pembayaran" | "Selesai") => void;
  onDeleteOrder: (orderId: string) => void;
  onRefresh: () => void;
}

export default function AdminOrders({ orders, onUpdateStatus, onDeleteOrder, onRefresh }: AdminOrdersProps) {
  const [filterChannel, setFilterChannel] = useState<"All" | "WhatsApp" | "Instagram">("All");
  const [viewMode, setViewMode] = useState<"list" | "kanban">("list");
  const [selectedStage, setSelectedStage] = useState<"All" | "Baru" | "Dimasak" | "Pengantaran" | "Lakukan Pembayaran" | "Selesai">("All");
  const [activeKanbanStage, setActiveKanbanStage] = useState<"All" | "Baru" | "Dimasak" | "Pengantaran" | "Lakukan Pembayaran" | "Selesai">("All");

  // Format Currency
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // 1. Calculate Bento Metrics
  const filteredOrders = orders.filter(
    (o) => filterChannel === "All" || o.channel === filterChannel
  );

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  const completedRevenue = orders
    .filter((o) => o.status === "Completed" || o.status === "Selesai")
    .reduce((sum, o) => sum + o.total, 0);

  const totalOrderCount = orders.length;

  // Deriving Top Culinary Item dynamically based on quantities
  const getTopSellingItem = () => {
    if (orders.length === 0) return "N/A";
    const counts: { [name: string]: number } = {};
    orders.forEach((ord) => {
      ord.items.forEach((cItem) => {
        counts[cItem.item.name] = (counts[cItem.item.name] || 0) + cItem.quantity;
      });
    });

    let topItem = "N/A";
    let maxQty = 0;
    Object.entries(counts).forEach(([name, qty]) => {
      if (qty > maxQty) {
        maxQty = qty;
        topItem = name;
      }
    });

    return maxQty > 0 ? `${topItem} (${maxQty} unit)` : "N/A";
  };

  const getChannelDistribution = () => {
    const waCount = orders.filter((o) => o.channel === "WhatsApp").length;
    const igCount = orders.filter((o) => o.channel === "Instagram").length;
    return `WA: ${waCount} | IG: ${igCount}`;
  };

  // Helper to determine order's step stage
  const getOrderStage = (status: string): "Baru" | "Dimasak" | "Pengantaran" | "Lakukan Pembayaran" | "Selesai" => {
    if (status === "Pending" || status === "Processing") return "Baru";
    if (status === "Dimasak") return "Dimasak";
    if (status === "Pengantaran") return "Pengantaran";
    if (status === "Lakukan Pembayaran") return "Lakukan Pembayaran";
    if (status === "Selesai" || status === "Completed") return "Selesai";
    return "Baru";
  };

  // Group columns for Indonesian Status Workflow
  const pendingOrders = filteredOrders.filter((o) => getOrderStage(o.status) === "Baru");
  const cookingOrders = filteredOrders.filter((o) => getOrderStage(o.status) === "Dimasak");
  const deliveryOrders = filteredOrders.filter((o) => getOrderStage(o.status) === "Pengantaran");
  const paymentOrders = filteredOrders.filter((o) => getOrderStage(o.status) === "Lakukan Pembayaran");
  const completedOrders = filteredOrders.filter((o) => getOrderStage(o.status) === "Selesai");

  // Orders filtered by stage for List View
  const stageFilteredOrders = filteredOrders.filter((o) => {
    if (selectedStage === "All") return true;
    return getOrderStage(o.status) === selectedStage;
  });

  return (
    <div className="flex flex-col gap-6 w-full max-w-6xl mx-auto px-4 py-6">
      
      {/* Heading Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-left">
          <h2 className="font-display font-black text-2xl text-emerald-950 tracking-tight flex items-center gap-2">
            <Activity className="w-6 h-6 text-emerald-600" />
            <span>PELACAK & ANALISIS PESANAN LIVE</span>
          </h2>
          <p className="text-xs text-neutral-600 mt-1">
            Pantau pesanan masuk dari WhatsApp & Instagram DM. Atur prosesnya dari mulai masuk dapur sampai lunas!
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          {/* View Mode Switcher */}
          <div className="flex bg-emerald-500/10 p-1 rounded-xl border border-emerald-500/10 shadow-sm">
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "list"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-neutral-600 hover:text-emerald-900"
              }`}
              title="Tampilan Daftar Detail"
            >
              <List className="w-3.5 h-3.5" />
              <span>Daftar Detail</span>
            </button>
            <button
              onClick={() => setViewMode("kanban")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === "kanban"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-neutral-600 hover:text-emerald-900"
              }`}
              title="Tampilan Papan Kanban"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Papan Proses</span>
            </button>
          </div>

          <button
            onClick={onRefresh}
            className="p-2 rounded-xl bg-white border border-emerald-500/10 text-emerald-700 hover:text-emerald-900 shadow-xs cursor-pointer hover:bg-emerald-500/5 transition-colors"
            title="Refresh data pesanan"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Bento Grid Analytics (Effect Glassmorphic) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 - Revenue */}
        <div className="bg-white p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500 border border-emerald-500/10 shadow-xs">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              Total Omset Kotor
            </span>
            <span className="text-lg font-mono font-extrabold text-emerald-950">
              {formatIDR(totalRevenue)}
            </span>
            <span className="text-[9px] text-emerald-700 font-semibold">
              Selesai & Lunas: {formatIDR(completedRevenue)}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 2 - Order counts */}
        <div className="bg-white p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500 border border-emerald-500/10 shadow-xs">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              Jumlah Pesanan Masuk
            </span>
            <span className="text-lg font-mono font-extrabold text-emerald-950">
              {totalOrderCount} Pesanan
            </span>
            <span className="text-[9px] text-neutral-500">
              Antre: {orders.filter(o => getOrderStage(o.status) !== "Selesai").length} belum diproses
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 3 - Top Customer choice */}
        <div className="bg-white p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500 border border-emerald-500/10 shadow-xs">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              Menu Paling Laris
            </span>
            <span className="text-xs font-bold text-emerald-950 truncate max-w-[140px]" title={getTopSellingItem()}>
              {getTopSellingItem()}
            </span>
            <span className="text-[9px] text-emerald-600">
              Dihitung otomatis real-time
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
            <Star className="w-5 h-5" />
          </div>
        </div>

        {/* Metric 4 - Channels */}
        <div className="bg-white p-5 rounded-2xl flex items-center justify-between border-l-4 border-l-emerald-500 border border-emerald-500/10 shadow-xs">
          <div className="flex flex-col gap-1 text-left">
            <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
              Sumber Pesanan Loe
            </span>
            <span className="text-xs font-bold text-emerald-950 uppercase tracking-wider">
              {getChannelDistribution()}
            </span>
            <span className="text-[9px] text-neutral-500">
              Pembagian WA vs IG
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
            <PhoneCall className="w-5 h-5" />
          </div>
        </div>

      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-emerald-500/10 pb-3">
        <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
          <button
            onClick={() => setFilterChannel("All")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterChannel === "All"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-neutral-600 hover:text-emerald-900 hover:bg-emerald-500/5"
            }`}
          >
            Semua Saluran
          </button>
          <button
            onClick={() => setFilterChannel("WhatsApp")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              filterChannel === "WhatsApp"
                ? "bg-emerald-600 text-white shadow-sm"
                : "text-neutral-600 hover:text-emerald-900 hover:bg-emerald-500/5"
            }`}
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Daftar WhatsApp</span>
          </button>
          <button
            onClick={() => setFilterChannel("Instagram")}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              filterChannel === "Instagram"
                ? "bg-pink-600 text-white shadow-sm"
                : "text-neutral-600 hover:text-pink-600 hover:bg-pink-500/5"
            }`}
          >
            <Instagram className="w-3.5 h-3.5" />
            <span>Daftar Instagram DM</span>
          </button>
        </div>

        {/* Stage Filter for List View */}
        {viewMode === "list" && (
          <div className="flex items-center gap-1 overflow-x-auto py-0.5 bg-emerald-500/10 p-1 rounded-xl border border-emerald-500/10 shadow-xs">
            {[
              { id: "All", label: "Semua Tahap" },
              { id: "Baru", label: "1. Baru" },
              { id: "Dimasak", label: "2. Dapur" },
              { id: "Pengantaran", label: "3. Kirim" },
              { id: "Lakukan Pembayaran", label: "4. Tagih" },
              { id: "Selesai", label: "5. Lunas" }
            ].map((stg) => (
              <button
                key={stg.id}
                onClick={() => setSelectedStage(stg.id as any)}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                  selectedStage === stg.id
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-neutral-650 hover:text-emerald-900 hover:bg-emerald-500/5"
                }`}
              >
                {stg.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        {viewMode === "list" ? (
          /* LIST VIEW: Ultra Clear, Highly Readable, Multi-Column On Desktop, Single-Column On Mobile */
          <motion.div
            key="list-layout"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col gap-4 text-left"
          >
            {stageFilteredOrders.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {stageFilteredOrders.map((ord) => (
                  <OrderSummaryCard
                    key={ord.id}
                    order={ord}
                    onUpdateStatus={onUpdateStatus}
                    onDelete={onDeleteOrder}
                    formatIDR={formatIDR}
                    isWideLayout={true}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center p-12 rounded-3xl bg-white border border-dashed border-emerald-500/20 shadow-xs flex flex-col items-center justify-center gap-3">
                <AlertCircle className="w-8 h-8 text-neutral-500" />
                <span className="text-xs font-semibold text-neutral-700">Tidak ada pesanan ditemukan</span>
                <p className="text-[10px] text-neutral-500 max-w-sm">
                  Coba ganti filter saluran di atas atau pilih tahap pengerjaan yang berbeda.
                </p>
              </div>
            )}
          </motion.div>
        ) : (
          /* KANBAN BOARD VIEW: Traditional workflow board but with dynamic responsive columns */
          <div className="flex flex-col gap-4">
            {/* Sub-Stage Filter tab row for Kanban View */}
            <div className="flex items-center gap-1.5 overflow-x-auto py-1.5 bg-emerald-500/10 p-1.5 rounded-xl border border-emerald-500/10 shadow-xs">
              <button
                onClick={() => setActiveKanbanStage("All")}
                className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  activeKanbanStage === "All"
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-neutral-600 hover:text-emerald-900 hover:bg-emerald-500/5"
                }`}
              >
                Semua Tahap ({orders.length})
              </button>
              {[
                { id: "Baru", label: "1. Baru", count: pendingOrders.length },
                { id: "Dimasak", label: "2. Dapur", count: cookingOrders.length },
                { id: "Pengantaran", label: "3. Kirim", count: deliveryOrders.length },
                { id: "Lakukan Pembayaran", label: "4. Tagih", count: paymentOrders.length },
                { id: "Selesai", label: "5. Lunas", count: completedOrders.length }
              ].map((stg) => (
                <button
                  key={stg.id}
                  onClick={() => setActiveKanbanStage(stg.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] sm:text-xs font-black uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer flex items-center gap-1.5 ${
                    activeKanbanStage === stg.id
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-neutral-655 hover:text-emerald-900 hover:bg-emerald-500/5"
                  }`}
                >
                  <span>{stg.label.split(". ")[1]}</span>
                  <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                    activeKanbanStage === stg.id ? "bg-emerald-700/50 text-white" : "bg-white text-emerald-800"
                  }`}>
                    {stg.count}
                  </span>
                </button>
              ))}
            </div>

            <motion.div
              key="kanban-layout"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`grid grid-cols-1 ${
                activeKanbanStage === "All"
                  ? "md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
                  : "grid-cols-1"
              } gap-5 items-start`}
            >
              {[
                { id: "Baru", label: "1. Antrean Baru", count: pendingOrders.length, ordersList: pendingOrders, color: "amber", desc: "Langkah 1: Pesanan masuk", icon: Clock },
                { id: "Dimasak", label: "2. Sedang Dimasak", count: cookingOrders.length, ordersList: cookingOrders, color: "emerald", desc: "Langkah 2: Proses di dapur koki", icon: Flame },
                { id: "Pengantaran", label: "3. Pengantaran", count: deliveryOrders.length, ordersList: deliveryOrders, color: "sky", desc: "Langkah 3: Otw diantar / siap ambil", icon: Truck },
                { id: "Lakukan Pembayaran", label: "4. Menunggu Bayar", count: paymentOrders.length, ordersList: paymentOrders, color: "teal", desc: "Langkah 4: Nyampe lokasi & siap tagih", icon: DollarSign },
                { id: "Selesai", label: "5. Selesai & Lunas", count: completedOrders.length, ordersList: completedOrders, color: "emerald", desc: "Langkah 5: Transaksi selesai sepenuhnya", icon: CheckCircle2 }
              ]
                .filter((stg) => activeKanbanStage === "All" || activeKanbanStage === stg.id)
                .map((stg) => {
                  const StageIcon = stg.icon;
                  return (
                    <div
                      key={stg.id}
                      className="flex flex-col gap-4 bg-white p-4 rounded-2xl border border-emerald-500/10 shadow-xs transition-all text-left"
                    >
                      <div className="flex flex-col gap-0.5 pb-2 border-b border-neutral-150 border-neutral-100 text-left">
                        <div className="flex items-center justify-between">
                          <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${
                            stg.color === "amber" ? "text-amber-600" :
                            stg.color === "emerald" ? "text-emerald-600" :
                            stg.color === "sky" ? "text-sky-600" : "text-teal-600"
                          }`}>
                            <StageIcon className={`w-4 h-4 ${
                              stg.id === "Baru" ? "animate-spin" :
                              stg.id === "Dimasak" ? "animate-pulse" : ""
                            }`} style={{ animationDuration: stg.id === "Baru" ? "4s" : undefined }} />
                            <span>{stg.label}</span>
                          </span>
                          <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-full ${
                            stg.color === "amber" ? "bg-amber-500/10 text-amber-700" :
                            stg.color === "emerald" ? "bg-emerald-500/10 text-emerald-700" :
                            stg.color === "sky" ? "bg-sky-500/10 text-sky-700" : "bg-teal-500/10 text-teal-700"
                          }`}>
                            {stg.count}
                          </span>
                        </div>
                        <span className="text-[9px] text-neutral-550 text-neutral-500">{stg.desc}</span>
                      </div>

                      <div className="flex flex-col gap-3 max-h-[68vh] overflow-y-auto pr-1 scrollbar-thin">
                        <AnimatePresence initial={false}>
                          {stg.ordersList.map((ord) => (
                            <OrderSummaryCard
                              key={ord.id}
                              order={ord}
                              onUpdateStatus={onUpdateStatus}
                              onDelete={onDeleteOrder}
                              formatIDR={formatIDR}
                            />
                          ))}
                        </AnimatePresence>
                        {stg.ordersList.length === 0 && (
                          <div className="text-center p-6 rounded-xl border border-dashed border-emerald-500/10 bg-emerald-500/[0.02] text-[10px] text-neutral-500">
                            Belum ada pesanan di tahap ini.
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Subordinate Component: OrderSummaryCard
interface OrderSummaryCardProps {
  key?: string;
  order: Order;
  onUpdateStatus: (orderId: string, status: "Pending" | "Processing" | "Completed" | "Dimasak" | "Pengantaran" | "Lakukan Pembayaran" | "Selesai") => void;
  onDelete: (orderId: string) => void;
  formatIDR: (price: number) => string;
  isWideLayout?: boolean;
}

function OrderSummaryCard({ order, onUpdateStatus, onDelete, formatIDR, isWideLayout = false }: OrderSummaryCardProps) {
  const isCod = order.paymentMethod === "COD";

  const handleDeleteWithConfirm = () => {
    if (confirm(`Yakin mau hapus pesanan dari "${order.customerName}"? Tindakan ini gak bisa dibatalin.`)) {
      onDelete(order.id);
    }
  };

  // Helper to determine active step index
  const getStepIndex = (status: string) => {
    if (status === "Pending" || status === "Processing") return 0;
    if (status === "Dimasak") return 1;
    if (status === "Pengantaran") return 2;
    if (status === "Lakukan Pembayaran") return 3;
    if (status === "Selesai" || status === "Completed") return 4;
    return 0;
  };

  const stepIndex = getStepIndex(order.status);

  // Status configuration mapper
  const getStatusConfig = (status: string) => {
    if (status === "Pending" || status === "Processing") {
      return { 
        label: "Antrean Baru", 
        color: "text-amber-700 bg-amber-50 border-amber-200",
        desc: "Menunggu konfirmasi dapur untuk dimasak"
      };
    }
    if (status === "Dimasak") {
      return { 
        label: "Sedang Dimasak", 
        color: "text-emerald-700 bg-emerald-50 border-emerald-200 animate-pulse",
        desc: "Koki sedang menyiapkan hidangan di dapur"
      };
    }
    if (status === "Pengantaran") {
      return { 
        label: "Sedang Diantar", 
        color: "text-sky-700 bg-sky-50 border-sky-200",
        desc: "Pesanan dalam perjalanan kurir / siap diambil"
      };
    }
    if (status === "Lakukan Pembayaran") {
      return { 
        label: "Menunggu Bayar", 
        color: "text-rose-700 bg-rose-50 border-rose-200",
        desc: "Pesanan sampai, menunggu pembayaran lunas"
      };
    }
    if (status === "Selesai" || status === "Completed") {
      return { 
        label: "Selesai & Lunas", 
        color: "text-emerald-800 bg-emerald-100 border-emerald-300 font-extrabold",
        desc: "Transaksi selesai sepenuhnya & lunas"
      };
    }
    return { 
      label: "Tidak Diketahui", 
      color: "text-neutral-700 bg-neutral-50 border-neutral-200",
      desc: "Status tidak dikenal"
    };
  };

  const statusConfig = getStatusConfig(order.status);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 350, damping: 26 }}
      className={`bg-white border border-emerald-500/10 p-4 rounded-xl flex flex-col gap-3 relative overflow-hidden shrink-0 text-left ${
        isWideLayout ? "w-full shadow-md" : "shadow-xs"
      }`}
    >
      
      {/* Top details */}
      <div className="flex items-start justify-between gap-1.5 border-b border-neutral-100 pb-2">
        <div className="flex flex-col">
          <span className="text-[9px] font-mono font-bold text-neutral-500 truncate max-w-[140px]" title={order.id}>
            ID: {order.id}
          </span>
          <span className="text-[10px] text-neutral-500 font-semibold">
            {new Date(order.createdAt).toLocaleDateString("id-ID")} {new Date(order.createdAt).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}
          </span>
        </div>

        {/* Channel Label */}
        {order.channel === "WhatsApp" ? (
          <span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider">
            <PhoneCall className="w-2.5 h-2.5 text-emerald-600" />
            <span>WA</span>
          </span>
        ) : (
          <span className="text-[9px] font-bold text-pink-700 bg-pink-50 border border-pink-200 px-2 py-0.5 rounded flex items-center gap-1 uppercase tracking-wider">
            <Instagram className="w-2.5 h-2.5 text-pink-500" />
            <span>IG</span>
          </span>
        )}
      </div>

      {/* STICKY EXPLICIT STATUS BADGE */}
      <div className="flex flex-col gap-1 p-2.5 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-bold text-emerald-800 uppercase tracking-widest">
            STATUS OPERASIONAL:
          </span>
          <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full border ${statusConfig.color}`}>
            {statusConfig.label}
          </span>
        </div>
        <span className="text-[8.5px] text-neutral-600 leading-normal font-semibold">
          {statusConfig.desc}
        </span>
      </div>

      {/* HORIZONTAL STEP PROGRESS INDICATOR */}
      <div className="flex flex-col gap-2 my-1 px-3 py-2.5 bg-emerald-500/5 rounded-xl border border-emerald-500/10">
        <div className="flex items-center justify-between">
          {[0, 1, 2, 3, 4].map((idx) => {
            const isActive = idx <= stepIndex;
            const isCurrent = idx === stepIndex;
            return (
              <div key={idx} className="flex flex-col items-center flex-1 relative">
                {idx > 0 && (
                  <div className={`absolute top-[10px] left-[-50%] right-[50%] h-[2px] z-0 ${
                    idx <= stepIndex ? "bg-emerald-500" : "bg-neutral-200"
                  }`} />
                )}
                <div className={`w-5.5 h-5.5 rounded-full flex items-center justify-center text-[9px] font-extrabold z-10 transition-all ${
                  isCurrent 
                    ? "bg-emerald-600 text-white ring-4 ring-emerald-500/20 scale-110 shadow-sm" 
                    : isActive 
                      ? "bg-emerald-100 text-emerald-700 border border-emerald-500/20" 
                      : "bg-white text-neutral-450 border border-neutral-200 text-neutral-400"
                }`}>
                  {idx + 1}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex justify-between items-center text-[8px] font-bold text-neutral-500 uppercase tracking-wider px-0.5 mt-1">
          <span>Langkah {stepIndex + 1} dari 5</span>
          <span className="text-emerald-700">{statusConfig.label}</span>
        </div>
      </div>

      {/* Customer summary */}
      <div className="flex flex-col gap-0.5 border-t border-neutral-100 pt-2">
        <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest">PELANGGAN:</span>
        <span className="text-xs font-bold text-neutral-800">{order.customerName}</span>
        <span className="text-[10px] font-semibold text-neutral-600">{order.customerContact}</span>
      </div>

      {/* Payment Method Badge & Info */}
      <div className="flex flex-col gap-1 text-[10px] p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10">
        <div className="flex items-center justify-between text-[9px] font-extrabold uppercase tracking-wider">
          <span className="text-neutral-500">Cara Bayar</span>
          {isCod ? (
            <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded flex items-center gap-1 border border-emerald-200 font-extrabold">
              <Truck className="w-3 h-3 text-emerald-600" />
              <span>COD (Tunai)</span>
            </span>
          ) : (
            <span className="text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded flex items-center gap-1 border border-teal-200 font-extrabold">
              <Building className="w-3 h-3 text-teal-600" />
              <span>AMBIL (Pickup)</span>
            </span>
          )}
        </div>
        {isCod ? (
          <div className="mt-1 pt-1 border-t border-emerald-500/10 flex flex-col text-left">
            <span className="text-[8px] font-bold uppercase text-neutral-500 tracking-wider">Alamat Kirim:</span>
            <span className="text-[9px] text-neutral-700 leading-normal line-clamp-2" title={order.address || "Tidak ditentukan"}>
              {order.address || "Tidak ditentukan"}
            </span>
          </div>
        ) : (
          <div className="mt-1 pt-1 border-t border-emerald-500/10 flex flex-col text-[8.5px] text-neutral-500 text-left font-semibold">
            Ambil sendiri di SCBD Glass Pavilion
          </div>
        )}
      </div>

      {/* Items List */}
      <div className="bg-neutral-50 border border-neutral-100 rounded-lg p-2.5 flex flex-col gap-1.5">
        <span className="text-[8px] font-bold text-neutral-500 uppercase tracking-widest text-left">MENU PESANAN:</span>
        {order.items.map((it) => (
          <div key={it.item.id} className="flex justify-between items-center text-[10px] text-neutral-700">
            <span className="font-semibold">
              {it.quantity}x {it.item.name}
            </span>
            <span className="font-mono text-[9px] font-bold text-neutral-600">
              {formatIDR(it.item.price * it.quantity)}
            </span>
          </div>
        ))}
        {order.notes && (
          <div className="mt-1.5 pt-1.5 border-t border-neutral-150 text-[9px] text-emerald-800 bg-emerald-500/5 p-1 rounded leading-normal text-left font-semibold">
            <strong>Catatan:</strong> {order.notes}
          </div>
        )}
      </div>

      {/* Sum + interactive actions */}
      <div className="flex items-center justify-between mt-1 pt-2 border-t border-neutral-100">
        <div className="flex flex-col text-left">
          <span className="text-[8px] text-neutral-500 font-bold uppercase tracking-wide">Total Belanja</span>
          <span className="text-sm font-mono font-black text-emerald-700">{formatIDR(order.total)}</span>
        </div>

        <div className="flex items-center gap-1.5">
          {/* Transition cycle buttons based on Indonesian workflow */}
          {(order.status === "Pending" || order.status === "Processing") && (
            <button
              onClick={() => onUpdateStatus(order.id, "Dimasak")}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[9px] font-black text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-xs transition-all active:scale-95"
            >
              <span>Mulai Masak 🍳</span>
              <ChevronRight className="w-3 h-3 text-white" />
            </button>
          )}

          {order.status === "Dimasak" && (
            <button
              onClick={() => onUpdateStatus(order.id, isCod ? "Pengantaran" : "Lakukan Pembayaran")}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[9px] font-black text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-xs transition-all active:scale-95"
            >
              <span>{isCod ? "Kirim Kurir 🚚" : "Siap Diambil 📦"}</span>
              <ChevronRight className="w-3 h-3 text-white" />
            </button>
          )}

          {order.status === "Pengantaran" && (
            <button
              onClick={() => onUpdateStatus(order.id, isCod ? "Lakukan Pembayaran" : "Selesai")}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[9px] font-black text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-xs transition-all active:scale-95"
            >
              <span>{isCod ? "Sampai Di Lokasi 🏠" : "Selesaikan Order ✅"}</span>
              <ChevronRight className="w-3 h-3 text-white" />
            </button>
          )}

          {order.status === "Lakukan Pembayaran" && (
            <button
              onClick={() => onUpdateStatus(order.id, "Selesai")}
              className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-[9px] font-black text-white uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-xs transition-all active:scale-95"
            >
              <span>{isCod ? "Terima Duit & Selesai 💵" : "Selesaikan Order ✅"}</span>
              <CheckCircle2 className="w-3 h-3 text-white" />
            </button>
          )}

          {/* Selesai / Completed status indicator */}
          {(order.status === "Selesai" || order.status === "Completed") && (
            <span className="text-[9px] text-emerald-850 bg-emerald-100 px-2.5 py-1.5 rounded-lg font-black uppercase tracking-wider border border-emerald-200 shadow-xs text-emerald-800">
              Lunas & Kelar ✅
            </span>
          )}

          {/* Delete action with safety safeguard */}
          <button
            onClick={handleDeleteWithConfirm}
            className="p-1.5 rounded-lg text-neutral-450 hover:text-red-600 hover:bg-neutral-100 transition-colors cursor-pointer"
            title="Hapus orderan"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

    </motion.div>
  );
}
