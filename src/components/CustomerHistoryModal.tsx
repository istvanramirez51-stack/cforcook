import { useState } from "react";
import { X, History, PhoneCall, CheckCircle2, Clock, Truck, Building, Eye, AlertCircle, MapPin, Search } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Order, User } from "../types";

interface CustomerHistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  user: User | null;
}

export default function CustomerHistoryModal({
  isOpen,
  onClose,
  orders,
  user,
}: CustomerHistoryModalProps) {
  // Use user.customerContact or let them input a contact value from localStorage
  const [searchContact, setSearchContact] = useState(() => {
    if (user?.role === "admin") {
      return "";
    }
    return user?.username || localStorage.getItem("user_contact") || localStorage.getItem("user_full_name") || "";
  });
  const [hasSearchedOnce] = useState(true);

  // Format IDR Currency helper
  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Filter orders by contact number, name, or order ID (Securely partitioned)
  const matchedOrders = orders.filter((ord) => {
    // If the user is admin, allow searching across all orders
    if (user?.role === "admin") {
      const term = searchContact.trim().toLowerCase();
      if (!term) return true; // show all for admin if search is empty

      const cleanSearch = term.replace(/\D/g, "");
      const cleanContact = ord.customerContact.replace(/\D/g, "");

      const isContactMatch = cleanSearch.length > 0 && cleanContact.includes(cleanSearch);
      const isNameMatch = ord.customerName.toLowerCase().includes(term);
      const isIdMatch = ord.id.toLowerCase().includes(term);

      return isContactMatch || isNameMatch || isIdMatch;
    }

    // If the user is a registered logged-in user
    if (user && user.role === "user") {
      // Must match their username, or if the order was placed with their details
      const isUsernameMatch = ord.username === user.username;
      const isContactMatch = user.whatsapp && ord.customerContact.replace(/\D/g, "") === user.whatsapp.replace(/\D/g, "");
      const isNameMatch = user.fullName && ord.customerName.toLowerCase() === user.fullName.toLowerCase();

      return isUsernameMatch || isContactMatch || isNameMatch;
    }

    // If not logged in at all (guest), show only if order's customerContact or customerName matches their saved profile info
    const savedContact = localStorage.getItem("user_contact")?.replace(/\D/g, "");
    const savedName = localStorage.getItem("user_full_name")?.toLowerCase().trim();

    if (!savedContact && !savedName) return false;

    const ordContact = ord.customerContact.replace(/\D/g, "");
    const ordName = ord.customerName.toLowerCase().trim();

    const isContactMatch = savedContact && ordContact === savedContact;
    const isNameMatch = savedName && ordName === savedName;

    return isContactMatch || isNameMatch;
  });

  // Sort orders descending by date
  const sortedOrders = [...matchedOrders].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  // Get status text translations in Indonesian
  const getStatusDetails = (status: string, isCod: boolean) => {
    switch (status) {
      case "Pending":
        return {
          title: "Menunggu Konfirmasi",
          color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
          desc: "Pesanan masuk antrean. Menunggu diproses koki.",
        };
      case "Processing":
        return {
          title: "Diproses",
          color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          desc: "Koki andalan kita lagi siapin pesanan spesial buat loe.",
        };
      case "Dimasak":
        return {
          title: "Sedang Dimasak",
          color: "text-teal-400 bg-teal-500/10 border-teal-500/20",
          desc: "Lagi dimasak pake bumbu rahasia premium, sabar ya!",
        };
      case "Pengantaran":
        return {
          title: "Dalam Pengantaran",
          color: "text-sky-400 bg-sky-500/10 border-sky-500/20",
          desc: isCod 
            ? "Kurir lagi otw anter ke tempat loe. Siapin duit pas ya!"
            : "Sajian siap diambil / lagi dikoordinasikan.",
        };
      case "Lakukan Pembayaran":
        return {
          title: "Lakukan Pembayaran",
          color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
          desc: isCod 
            ? "Pesanan udah nyampe! Silakan bayar cash ke kurir kita."
            : "Silakan selesaikan pembayaran cash/qris pas loe ambil barang.",
        };
      case "Selesai":
      case "Completed":
        return {
          title: "Selesai & Lunas",
          color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/15",
          desc: "Sajian udah loe lahap. Thanks ya udah order!",
        };
      default:
        return {
          title: "Status Tidak Diketahui",
          color: "text-neutral-400 bg-neutral-500/10 border-neutral-500/20",
          desc: "Pesanan lagi dipantau sama admin.",
        };
    }
  };

  const handleWhatsappReconfirm = (ord: Order) => {
    const text = encodeURIComponent(
      `Halo C For Cook Sir, saya ingin menanyakan status pesanan saya dengan Kode ID: ${ord.id}\n\n*Detail Pesanan:*\n` +
      ord.items.map(it => `- ${it.quantity}x ${it.item.name}`).join("\n") +
      `\n\nTotal: ${formatIDR(ord.total)}\nMetode Pembayaran: ${ord.paymentMethod === "COD" ? "COD" : "Ambil di Tempat"}`
    );
    window.open(`https://wa.me/6288263791308?text=${text}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="customer-history-overlay" className="fixed inset-0 z-55 flex items-center justify-center p-4">
          
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md cursor-pointer"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", stiffness: 350, damping: 28 }}
            className="relative w-full max-w-2xl max-h-[85vh] glass-panel-heavy p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col justify-between overflow-hidden text-left shadow-2xl bg-neutral-950/90 z-10"
          >
                        {/* Header Area */}
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 border border-emerald-500/20">
                  <History className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">
                    Riwayat & Status Pesanan
                  </h2>
                  <p className="text-[10px] sm:text-xs text-neutral-400 mt-0.5">
                    Cek status masakan loe, cara bayar santuy, dan update dari dapur kita.
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <>
              {/* Account Search Bar / Verification Bar */}
              {user?.role === "admin" ? (
                <div className="mt-5 p-4 rounded-2xl bg-neutral-900/50 border border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
                    <input
                      type="text"
                      value={searchContact}
                      onChange={(e) => {
                        setSearchContact(e.target.value);
                      }}
                      placeholder="Cari nomor WA, nama pemesan, atau Kode ID..."
                      className="w-full pl-9 pr-4 py-2 text-xs bg-black/40 border border-white/5 rounded-xl text-white focus:outline-none focus:border-emerald-500/40"
                    />
                  </div>
                  <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-500/10 px-3 py-2 border border-amber-500/20 rounded-xl shrink-0">
                    Mode Admin (Semua Pesanan)
                  </span>
                </div>
              ) : (
                <div className="mt-5 p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
                    <p className="text-xs text-neutral-300">
                      Menampilkan pesanan untuk akun:{" "}
                      <strong className="text-emerald-400 text-sm">
                        {user ? `${user.fullName} (@${user.username})` : (localStorage.getItem("user_full_name") || "Tamu")}
                      </strong>
                    </p>
                  </div>
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-widest text-left sm:text-right flex items-center gap-1 shrink-0">
                    🔒 Terkunci demi privasi
                  </span>
                </div>
              )}

              {/* Search Results Display Area */}
              <div className="flex-grow overflow-y-auto mt-5 pr-1 divide-y divide-white/5 max-h-[45vh]">
                {sortedOrders.length > 0 ? (
                  <div className="flex flex-col gap-5 py-2">
                    {sortedOrders.map((ord) => {
                      const isCod = ord.paymentMethod === "COD";
                      const statusInfo = getStatusDetails(ord.status, isCod);

                      return (
                        <div
                          key={ord.id}
                          className="p-4 rounded-2xl bg-white/[0.01] border border-white/5 flex flex-col gap-3.5 hover:border-white/10 transition-colors"
                        >
                          {/* Order Header info */}
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2.5">
                            <div className="flex flex-col">
                              <span className="text-[10px] font-mono text-neutral-400">
                                KODE: <strong className="text-white text-[11px]">{ord.id}</strong>
                              </span>
                              <span className="text-[10px] text-neutral-500 mt-0.5">
                                {new Date(ord.createdAt).toLocaleDateString("id-ID", {
                                  dateStyle: "long",
                                })}{" "}
                                pukul{" "}
                                {new Date(ord.createdAt).toLocaleTimeString("id-ID", {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>

                            {/* Dynamic Status Badge */}
                            <div className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border ${statusInfo.color}`}>
                              {statusInfo.title}
                            </div>
                          </div>

                          {/* Status Description Info Box */}
                          <div className="p-2.5 rounded-xl bg-neutral-900/30 text-xs text-neutral-300 flex items-start gap-2 border border-white/5">
                            <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                            <div>
                              <span className="font-semibold text-white block text-[11px]">Informasi Alur:</span>
                              <p className="text-[10.5px] text-neutral-400 leading-normal mt-0.5">{statusInfo.desc}</p>
                            </div>
                          </div>

                          {/* Payment method and delivery Address details */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 bg-black/25 p-3 rounded-xl text-xs border border-white/5">
                            <div>
                              <span className="text-[9px] font-bold uppercase text-neutral-500 tracking-wider">Metode Pelunasan</span>
                              <div className="flex items-center gap-1.5 text-neutral-200 font-semibold mt-1">
                                {isCod ? (
                                  <>
                                    <Truck className="w-3.5 h-3.5 text-emerald-400" />
                                    <span>COD (Bayar Cash / Tunai)</span>
                                  </>
                                ) : (
                                  <>
                                    <Building className="w-3.5 h-3.5 text-teal-400" />
                                    <span>Ambil Sendiri (Self Pickup)</span>
                                  </>
                                )}
                              </div>
                            </div>

                            <div>
                              <span className="text-[9px] font-bold uppercase text-neutral-500 tracking-wider">
                                {isCod ? "Alamat Pengiriman" : "Tempat Pengambilan"}
                              </span>
                              <p className="text-[10.5px] text-neutral-300 mt-1 leading-normal">
                                {isCod 
                                  ? ord.address || "Kirim ke alamat kontak" 
                                  : "SCBD Glass Pavilion Suite 4B, Jakarta"}
                              </p>
                            </div>
                          </div>

                          {/* Dishes and Bill Breakdown */}
                          <div className="flex flex-col gap-1.5 pl-1">
                            <span className="text-[9px] font-bold uppercase text-neutral-500 tracking-wider">Sajian Kuliner</span>
                            {ord.items.map((it) => (
                              <div key={it.item.id} className="flex justify-between text-xs text-neutral-300">
                                <span>
                                  {it.quantity}x <strong className="text-white">{it.item.name}</strong>
                                </span>
                                <span className="font-mono text-neutral-400">
                                  {formatIDR(it.item.price * it.quantity)}
                                </span>
                              </div>
                            ))}
                            <div className="flex justify-between text-xs font-bold text-white border-t border-white/5 pt-2 mt-1">
                                <span>Totalan</span>
                              <span className="font-mono text-emerald-400">{formatIDR(ord.total)}</span>
                            </div>
                          </div>

                          {/* Whatsapp Ordering & Status Follow-up */}
                          {ord.status === "Pending" && (
                            <div className="flex justify-end pt-1">
                              <button
                                onClick={() => handleWhatsappReconfirm(ord)}
                                className="px-3.5 py-1.5 rounded-lg text-[10px] font-extrabold text-neutral-950 bg-emerald-400 hover:bg-emerald-300 transition-colors flex items-center gap-1 cursor-pointer"
                              >
                                <PhoneCall className="w-3 h-3" />
                                <span>Tanya Admin WA</span>
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-16 text-center text-neutral-500 text-xs">
                    <span className="block font-semibold mb-1 text-neutral-400">Yah, Gak Ada Orderan</span>
                    {user?.role === "admin" 
                      ? "Belum ada pesanan terdaftar di sistem yang cocok dengan kata kunci pencarian Anda."
                      : "Akun loe belum pernah kepantau pesan hidangan di restoran kita nih. Kuy order sekarang!"}
                  </div>
                )}
              </div>
            </>

            {/* Bottom Close Drawer Actions */}
            <div className="pt-4 border-t border-white/5 mt-5 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Tutup
              </button>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
