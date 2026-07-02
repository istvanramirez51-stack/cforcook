import { useState, useEffect } from "react";
import { X, Send, Instagram, Trash2, Plus, Minus, FileText, ClipboardCheck, PhoneCall, MapPin, Truck, Building } from "lucide-react";
import { CartItem, FoodItem } from "../types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  appliedPromo?: string;
  promoDiscount?: number;
  onOrderCreated?: (order: any) => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  appliedPromo = "",
  promoDiscount = 0,
  onOrderCreated,
}: CheckoutModalProps) {
  // Client info state
  const [customerName, setCustomerName] = useState("");
  const [customerContact, setCustomerContact] = useState("");
  const [channel, setChannel] = useState<"WhatsApp" | "Instagram">("WhatsApp");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "Pickup">("COD");
  const [address, setAddress] = useState("");
  
  // UI states
  const [copiedSuccess, setCopiedSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Restore prefills from local storage
  useEffect(() => {
    if (isOpen) {
      const savedName = localStorage.getItem("user_full_name");
      const savedContact = localStorage.getItem("user_contact");
      const savedAddress = localStorage.getItem("user_address");
      const savedPayment = localStorage.getItem("user_payment_method") as "COD" | "Pickup";
      if (savedName) setCustomerName(savedName);
      if (savedContact) setCustomerContact(savedContact);
      if (savedAddress) setAddress(savedAddress);
      if (savedPayment) setPaymentMethod(savedPayment);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const totalAmount = cartItems.reduce((sum, item) => sum + item.item.price * item.quantity, 0);

  const formatIDR = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num);
  };

  // Compile formatted, professional plain-text receipt (Strictly No Emojis!)
  const generateReceiptText = (orderId: string, customPayment: "COD" | "Pickup", customAddress: string) => {
    const dateStr = new Date().toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

    const itemsText = cartItems
      .map(
        (cItem) =>
          `- ${cItem.quantity}x ${cItem.item.name} (${formatIDR(cItem.item.price * cItem.quantity)})`
      )
      .join("\n");

    const discountValue = (totalAmount * promoDiscount) / 100;
    const finalValue = totalAmount - discountValue;

    const priceCalculationText = promoDiscount > 0
      ? `Subtotal: ${formatIDR(totalAmount)}\nPromo Applied: ${appliedPromo} (-${promoDiscount}%)\nDiscount: -${formatIDR(discountValue)}\nGrand Total: ${formatIDR(finalValue)}`
      : `Grand Total: ${formatIDR(totalAmount)}`;

    const deliveryDetailText = customPayment === "COD"
      ? `Metode Pembayaran: Cash on Delivery (COD)\nAlamat Pengiriman:\n${customAddress}`
      : `Metode Pembayaran: Diambil di Tempat (Pick Up)\nLokasi Pengambilan: C For Cook Sir, Pematang Siantar`;

    const receipt = `--- DIRECT CULINARY ORDER - C FOR COOK SIR ---
Order ID: ${orderId}
Date & Time: ${dateStr}

Customer Information
Name: ${customerName}
Contact Info: ${customerContact}
Preferred Gateway: ${channel === "WhatsApp" ? "WhatsApp Direct" : "Instagram DM"}

Delivery & Payment Info
${deliveryDetailText}

Items Ordered:
${itemsText}

${priceCalculationText}
Special Culinary Notes: ${notes.trim() || "Tidak ada catatan khusus."}

Please confirm this order so it can be processed directly. Thank you.`;

    return receipt;
  };

  const handleProcessCheckout = async (selectedChannel: "WhatsApp" | "Instagram") => {
    if (!customerName.trim() || !customerContact.trim()) {
      alert("Silakan isi nama dan nomor kontak Anda terlebih dahulu.");
      return;
    }

    if (paymentMethod === "COD" && !address.trim()) {
      alert("Silakan isi alamat pengiriman lengkap Anda untuk metode Cash on Delivery (COD).");
      return;
    }

    setIsSubmitting(true);
    setChannel(selectedChannel);

    try {
      const finalAddress = paymentMethod === "COD" ? address.trim() : "Diambil di Tempat (C For Cook Sir, Pematang Siantar)";
      
      // Compute totals to generate a valid transaction record client-side
      const rawSubtotal = cartItems.reduce((acc, i) => acc + i.item.price * i.quantity, 0);
      const discountAmount = rawSubtotal * (promoDiscount / 100);
      const totalCost = rawSubtotal - discountAmount;

      // Get logged-in user's username to link the order
      let orderUsername: string | undefined = undefined;
      const savedUser = localStorage.getItem("user_info");
      if (savedUser) {
        try {
          const parsed = JSON.parse(savedUser);
          if (parsed && parsed.username) {
            orderUsername = parsed.username;
          }
        } catch (e) {
          console.error(e);
        }
      }

      const fallbackOrder = {
        id: `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        items: cartItems,
        customerName,
        customerContact,
        channel: selectedChannel,
        status: "Pending",
        total: totalCost,
        createdAt: new Date().toISOString(),
        notes,
        paymentMethod,
        address: finalAddress,
        username: orderUsername
      };

      const generatedOrder = fallbackOrder;

      // Propagate order up to parent state to keep both customer history and admin dashboards synced instantly
      if (onOrderCreated) {
        onOrderCreated(generatedOrder);
      }

      const rawText = generateReceiptText(generatedOrder.id, paymentMethod, finalAddress);
      const encodedText = encodeURIComponent(rawText);

      // Save user contact to local storage for premium prefill later
      localStorage.setItem("user_full_name", customerName);
      localStorage.setItem("user_contact", customerContact);
      localStorage.setItem("user_payment_method", paymentMethod);
      if (paymentMethod === "COD") {
        localStorage.setItem("user_address", address);
      }

      if (selectedChannel === "WhatsApp") {
        // WhatsApp Deep Link configuration (Self-hosted clean link)
        const targetPhone = "6288263791308"; // Set destination store number (or standard store line)
        const waLink = `https://api.whatsapp.com/send?phone=${targetPhone}&text=${encodedText}`;
        
        window.open(waLink, "_blank");
        onClearCart();
        onClose();
      } else {
        // Instagram Copy format flow
        await navigator.clipboard.writeText(rawText);
        setCopiedSuccess(true);
        
        // Timeout success indicator before opening profile
        setTimeout(() => {
          setCopiedSuccess(false);
          // Redirect to instagram direct sandbox or brand inbox
          window.open("https://www.instagram.com/c_forcooksir?igsh=MWdranlmZ2pndnh6ZQ==", "_blank");
          onClearCart();
          onClose();
        }, 3000);
      }
    } catch (err) {
      console.error(err);
      alert("Error processing your gastronomic setup, please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
      
      {/* Container Box */}
      <div className="relative w-full max-w-2xl glass-panel-heavy rounded-3xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></div>
            <h2 className="font-display font-semibold text-lg sm:text-xl text-white tracking-tight">
              Ringkasan Orderan Loe
            </h2>
          </div>
          <button
            id="close-checkout-modal"
            onClick={onClose}
            className="p-1 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex flex-col gap-6">
          
          {/* Items Subtotal list inside Bento Glass Container */}
          <div className="glass-panel p-4 rounded-2xl flex flex-col gap-3">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block mb-1">
              Pilihan Gila Loe ({cartItems.length} menu)
            </span>
            
            <div className="divide-y divide-white/5 max-h-40 overflow-y-auto pr-1">
              {cartItems.map((cItem) => (
                <div key={cItem.item.id} className="py-2.5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={cItem.item.image}
                      alt={cItem.item.name}
                      className="w-10 h-10 object-cover rounded-lg border border-white/10"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-semibold text-white">{cItem.item.name}</h4>
                      <p className="text-[10px] font-medium text-neutral-400">{formatIDR(cItem.item.price)}</p>
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 bg-neutral-900/40 border border-white/5 rounded-lg px-2 py-1">
                      <button
                        onClick={() => onUpdateQuantity(cItem.item.id, -1)}
                        className="text-neutral-400 hover:text-white p-0.5 rounded cursor-pointer"
                        disabled={cItem.quantity <= 1}
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono font-bold text-white px-1.5">{cItem.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(cItem.item.id, 1)}
                        className="text-neutral-400 hover:text-white p-0.5 rounded cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(cItem.item.id)}
                      className="text-neutral-400 hover:text-rose-400 p-1 rounded-lg hover:bg-neutral-800 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total display inside list */}
            {promoDiscount > 0 ? (
              <div className="pt-3 border-t border-white/5 flex flex-col gap-1.5 text-right w-full">
                <div className="flex items-center justify-between text-xs text-neutral-400">
                  <span>Subtotal</span>
                  <span className="font-mono">{formatIDR(totalAmount)}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-emerald-400">
                  <span>Promo {appliedPromo} (-{promoDiscount}%)</span>
                  <span className="font-mono">-{formatIDR((totalAmount * promoDiscount) / 100)}</span>
                </div>
                <div className="flex items-center justify-between pt-1.5 border-t border-white/5">
                  <span className="text-xs text-white font-bold uppercase">Grand Total</span>
                  <span className="text-base font-mono font-extrabold text-emerald-400">
                    {formatIDR(totalAmount - (totalAmount * promoDiscount) / 100)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="pt-3 border-t border-white/5 flex items-center justify-between w-full">
                <span className="text-xs text-neutral-400 font-semibold uppercase">Grand Total</span>
                <span className="text-base font-mono font-extrabold text-emerald-400">
                  {formatIDR(totalAmount)}
                </span>
              </div>
            )}
          </div>

          {/* Form details input in clean layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Customer name */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider text-left">
                Nama Lengkap Loe
              </label>
              <input
                id="input-customer-name"
                type="text"
                required
                placeholder="cth: Istvan Ramirez"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full px-4 py-2.5 text-xs text-white rounded-xl glass-input"
              />
            </div>

            {/* Customer Contact */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider text-left">
                Nomor WA / ID Instagram
              </label>
              <input
                id="input-customer-contact"
                type="text"
                required
                placeholder="WhatsApp (08...) atau IG ID"
                value={customerContact}
                onChange={(e) => setCustomerContact(e.target.value)}
                className="w-full px-4 py-2.5 text-xs text-white rounded-xl glass-input"
              />
            </div>

          </div>

          {/* Payment Method Selector (Bento Glass Panel Accent) */}
          <div className="flex flex-col gap-2">
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider text-left">
              Cara Bayar Santuy
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPaymentMethod("COD")}
                className={`py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider cursor-pointer border transition-all ${
                  paymentMethod === "COD"
                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400 font-extrabold shadow-md shadow-emerald-500/5"
                    : "bg-neutral-900/40 border-white/5 text-neutral-400 hover:text-white"
                }`}
              >
                <Truck className="w-4 h-4" />
                <span>COD (Bayar Pas Nyampe)</span>
              </button>

              <button
                type="button"
                onClick={() => setPaymentMethod("Pickup")}
                className={`py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-wider cursor-pointer border transition-all ${
                  paymentMethod === "Pickup"
                    ? "bg-teal-500/10 border-teal-500/30 text-teal-400 font-extrabold shadow-md shadow-teal-500/5"
                    : "bg-neutral-900/40 border-white/5 text-neutral-400 hover:text-white"
                }`}
              >
                <Building className="w-4 h-4" />
                <span>Ambil Sendiri (Self Pickup)</span>
              </button>
            </div>
          </div>

          {/* Conditional Delivery Address Textarea */}
          {paymentMethod === "COD" ? (
            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider text-left flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                <span>Alamat Kirim Lengkap</span>
              </label>
              <textarea
                required
                rows={2}
                placeholder="Masukkan alamat pengiriman lengkap loe (jalan, nomor rumah, RT/RW, patokan...)"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2.5 text-xs text-white rounded-xl glass-input resize-none"
              />
            </div>
          ) : (
            <div className="p-3.5 rounded-xl border border-teal-500/10 bg-teal-500/[0.02] text-left text-[11px] text-neutral-300 flex items-start gap-2.5">
              <Building className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-teal-400 uppercase tracking-wider text-[9px] mb-0.5">C For Cook Sir</p>
                <p className="text-neutral-400 leading-normal">
                  Ambil langsung di: <strong>Jl Renvil No 54 ( Lorong 2 ) </strong>. Pembayaran dilakukan di kasir kaca minimalis kami saat pengambilan.
                </p>
              </div>
            </div>
          )}

          {/* Special Culinary Notes */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider text-left">
              Catatan Tambahan (Bebas/Alergi)
            </label>
            <div className="relative">
              <textarea
                id="input-customer-notes"
                rows={2}
                placeholder="Tulis di sini kalo loe ada alergi, tingkat kematangan, atau pesan rahasia lainnya..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full px-4 py-3 pl-10 text-xs text-white rounded-xl glass-input resize-none"
              />
              <FileText className="absolute left-3.5 top-3 w-4.5 h-4.5 text-neutral-400" />
            </div>
          </div>

        </div>

        {/* Action Panel showing WhatsApp and Instagram links */}
        <div className="p-6 border-t border-emerald-500/10 bg-[#f0f9f4] flex flex-col gap-4">
          
          {/* Conditional clipboard popup */}
          {copiedSuccess && (
            <div className="glass-panel-light border-emerald-500/30 px-4 py-2.5 rounded-xl text-center text-xs font-semibold text-emerald-400 flex items-center justify-center gap-2 animate-bounce">
              <ClipboardCheck className="w-4 animate-pulse text-teal-400" />
              <span>Format orderan udah dicopy! Kuy meluncur ke DM Instagram...</span>
            </div>
          )}

          {/* Prompt statement */}
          <p className="text-[10px] text-center text-emerald-800 tracking-wide font-medium">
            Pilih tombol di bawah buat kirim pesanan loe langsung ke admin kita. Sat set langsung kelar!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* WhatsApp CTA */}
            <button
              id="confirm-checkout-whatsapp"
              onClick={() => handleProcessCheckout("WhatsApp")}
              disabled={isSubmitting || cartItems.length === 0}
              className="whatsapp-btn py-3.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <PhoneCall className="w-4 h-4 text-white" />
              <span>Konfirmasi via WhatsApp</span>
            </button>

            {/* Instagram CTA */}
            <button
              id="confirm-checkout-instagram"
              onClick={() => handleProcessCheckout("Instagram")}
              disabled={isSubmitting || cartItems.length === 0}
              className="instagram-btn py-3.5 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Instagram className="w-4 h-4 text-white" />
              <span>Konfirmasi via Instagram DM</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
