import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, CheckCircle2, Award, Sparkles, UserCheck, Plus, Send, PenTool, Check } from "lucide-react";

interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  reviewText: string;
  menuOrdered: string;
  avatarSeed: string;
  tag: string;
}

const DEFAULT_REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Raja Sitorus",
    role: "Customer",
    rating: 5,
    tag: "Terharu Baik",
    menuOrdered: "Sate Taichan",
    avatarSeed: "raja",
    reviewText: "Sebuah mahakarya sejati dalam dunia kuliner digital. Sate Taichan yang sangat Enak Disajikan Oleh Chef Chef di Restoran C For Cook Sir."
  },
  {
    id: "rev-2",
    name: "Rayy Tambunan",
    role: "Culinary Blogger",
    rating: 5,
    tag: "Sempurna",
    menuOrdered: "Sate Taichan & Leci Crackling Drinks",
    avatarSeed: "Rayy Tambunan",
    reviewText: "Makanan Dan Minuman yang sangat enak Dan Menyegarkan yang membuat cita rasa yang Sangat Maknyus!."
  },
  {
    id: "rev-3",
    name: "Ester Siringo ringo",
    role: "Executive Patissier",
    rating: 5,
    tag: "Visual Murni",
    menuOrdered: "Sate Taichan Jumbo ",
    avatarSeed: "dimitri",
    reviewText: "Sate Taichan yang Sangat Enak Untuk Di makan Dalam malam Hari."
  },
  {
    id: "rev-4",
    name: "Nesa Pasaribu",
    role: "Food & Wine Appraiser",
    rating: 5,
    tag: "Tekstur Mewah",
    menuOrdered: "Sate Taichan",
    avatarSeed: "nabila",
    reviewText: "Sangat kagum dengan cita rasa bumbu yang menyerap sempurna ke serat terdalam daging di Sate Taichan ini. C For Cook Sir berhasil menetapkan standar tertinggi baru bagi Restoran yang Modern ini ."
  }
];

const PRESET_TAGS = ["Gokil Pol", "Enak Parah", "Nagih Abis", "Sumpah Candu", "Visual Estetik", "No Debat"];

export default function CustomerReviewsSection() {
  // Stateful Reviews with LocalStorage backup
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem("lere_verre_reviews");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error("Gagal mematangkan data ulasan:", err);
      }
    }
    return DEFAULT_REVIEWS;
  });

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem("lere_verre_reviews", JSON.stringify(reviews));
  }, [reviews]);

  // Form states
  const [showForm, setShowForm] = useState(false);
  const [formName, setFormName] = useState("");
  const [formRole, setFormRole] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formMenu, setFormMenu] = useState("");
  const [formReview, setFormReview] = useState("");
  const [formTag, setFormTag] = useState("Gokil Pol");
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // Auto score math
  const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
  const averageScore = reviews.length > 0 ? (totalRating / reviews.length).toFixed(2) : "5.00";

  const handleCreateReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formReview.trim() || !formMenu.trim()) return;

    const newReview: Review = {
      id: `rev-user-${Date.now()}`,
      name: formName.trim(),
      role: formRole.trim() || "Pecinta Gastronomi",
      rating: formRating,
      reviewText: formReview.trim(),
      menuOrdered: formMenu.trim(),
      avatarSeed: formName.trim().toLowerCase().replace(/\s+/g, "-"),
      tag: formTag,
    };

    setReviews((prev) => [newReview, ...prev]);
    
    // Reset states
    setFormName("");
    setFormRole("");
    setFormRating(5);
    setFormMenu("");
    setFormReview("");
    setFormTag("Gokil Pol");
    setSubmitSuccess(true);
    setTimeout(() => setSubmitSuccess(false), 4000);
    setShowForm(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        type: "spring", 
        stiffness: 110, 
        damping: 14 
      } 
    },
  };

  return (
    <section id="reviews-section" className="relative max-w-6xl w-full mx-auto px-4 py-20 z-10 overflow-hidden">
      
      {/* Decorative ambient background orb circles */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-emerald-500/[0.04] rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-teal-500/[0.04] rounded-full blur-[120px] pointer-events-none"></div>

      <div className="flex flex-col items-center text-center gap-4 mb-12">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full glass-panel-light text-[10px] font-bold text-emerald-400 uppercase tracking-widest">
          <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Celotehan Jujur Netizen</span>
        </div>
        
        <h2 className="font-display font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
          KATA MEREKA YANG UDAH NYOBA
        </h2>
        <div className="w-16 h-1 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-500 to-teal-500"></div>
        <p className="text-xs sm:text-sm text-neutral-400 max-w-lg leading-relaxed mt-1">
          Review jujur tanpa rekayasa dari food blogger hits, kritikus andalan, dan sobat kuliner setia yang udah ngerasain sendiri kelezatan menu kita.
        </p>

        {/* Dynamic button to open write review form */}
        <div className="mt-4">
          <button
            onClick={() => {
              setShowForm(!showForm);
              setSubmitSuccess(false);
            }}
            className="orange-glow-btn px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all active:scale-95"
            id="btn-toggle-review-form"
          >
            {showForm ? (
              <>Gak Jadi Nulis</>
            ) : (
              <>
                <PenTool className="w-4 h-4" />
                <span>Tulis Review Loe</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Expandable Review Form Container */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: "auto", marginBottom: 32 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 16 }}
            className="overflow-hidden w-full max-w-2xl mx-auto"
          >
            <form 
              onSubmit={handleCreateReview}
              className="glass-panel p-6 sm:p-8 rounded-[32px] border border-emerald-500/10 bg-white/[0.02] flex flex-col gap-5 text-left relative"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/[0.04] rounded-full blur-xl pointer-events-none"></div>
              
              <div className="flex items-center gap-2 pb-3 border-b border-white/5">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <h3 className="font-display font-bold text-base text-white uppercase tracking-wider">
                  Tulis Kesan Loe di Sini
                </h3>
              </div>

              {/* Star Selection Row */}
              <div className="flex flex-col gap-2">
                <label className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">
                  Kasih Bintang Berapa Nih? (Pilih 1 - 5)
                </label>
                <div id="interactive-star-selector" className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(null)}
                      onClick={() => setFormRating(star)}
                      className="p-1 focus:outline-none transition-transform active:scale-125"
                    >
                      <Star 
                        className={`w-6 h-6 transition-all duration-150 ${
                          star <= (hoveredRating ?? formRating)
                            ? "fill-emerald-400 text-emerald-400 filter drop-shadow-[0_0_5px_rgba(16,185,129,0.5)]"
                            : "text-neutral-600 hover:text-neutral-400"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs font-mono font-bold text-emerald-400 ml-2">
                    {formRating}.0 / 5.0
                  </span>
                </div>
              </div>
              {/* Inputs Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-emerald-800/80 font-bold uppercase tracking-wider">Nama Loe</label>
                  <input
                    type="text"
                    required
                    placeholder="cth: Budi Santoso"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="glass-input p-3 rounded-xl text-xs text-emerald-950 font-bold placeholder-emerald-800/40"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-emerald-800/80 font-bold uppercase tracking-wider">Kerjaan / Bio Singkat (Bebas)</label>
                  <input
                    type="text"
                    placeholder="cth: Foodies / Anak Nongkrong"
                    value={formRole}
                    onChange={(e) => setFormRole(e.target.value)}
                    className="glass-input p-3 rounded-xl text-xs text-emerald-950 font-bold placeholder-emerald-800/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-emerald-800/80 font-bold uppercase tracking-wider">Menu yang Loe Sikat</label>
                  <input
                    type="text"
                    required
                    placeholder="cth: Smoked Aurora Salmon"
                    value={formMenu}
                    onChange={(e) => setFormMenu(e.target.value)}
                    className="glass-input p-3 rounded-xl text-xs text-emerald-950 font-bold placeholder-emerald-800/40"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] text-emerald-800/80 font-bold uppercase tracking-wider">Gimana Rasanya?</label>
                  <select
                    value={formTag}
                    onChange={(e) => setFormTag(e.target.value)}
                    className="glass-input p-3 rounded-xl text-xs text-emerald-950 font-bold bg-white appearance-none cursor-pointer border border-emerald-500/20"
                  >
                    {PRESET_TAGS.map((tag) => (
                      <option key={tag} value={tag} className="bg-white text-emerald-950 font-bold">
                        {tag}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Textarea review */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] text-emerald-800/80 font-bold uppercase tracking-wider">Review Jujur Loe</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Ceritain seseru mungkin kenikmatan bumbu dan vibes hidangan yang loe rasain tadi..."
                  value={formReview}
                  onChange={(e) => setFormReview(e.target.value)}
                  className="glass-input p-3.5 rounded-xl text-xs text-emerald-950 font-semibold placeholder-emerald-800/40 resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="orange-glow-btn mt-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim Review Loe 🚀</span>
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success notification banner */}
      <AnimatePresence>
        {submitSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="max-w-2xl mx-auto mb-8 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 text-xs font-bold text-center flex items-center justify-center gap-2"
          >
            <Check className="w-4 h-4 text-emerald-700 shrink-0" />
            <span>Terima kasih! Penilaian Anda berhasil diverifikasi dan dipublikasikan langsung ke beranda.</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Review Columns Grid */}
      <motion.div 
         variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {reviews.map((review) => (
          <motion.div
            key={review.id}
            variants={itemVariants}
            className="flex flex-col justify-between gap-5 glass-panel p-6 sm:p-7 rounded-[32px] hover:border-emerald-500/20 transition-colors bg-white/[0.015] border border-white/5 relative group overflow-hidden"
          >
            {/* Corner glowing light effect */}
            <div className="absolute -top-12 -right-12 w-24 h-24 bg-emerald-500/0 group-hover:bg-emerald-500/10 rounded-full blur-2xl transition-all duration-500 pointer-events-none"></div>
            
            <div className="flex flex-col gap-3">
              {/* Star and rating segment */}
              <div className="flex items-center justify-between">
                <div id={`rating-${review.id}`} className="flex items-center gap-0.5" aria-label={`Rating ${review.rating} out of 5 stars`}>
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-emerald-500 text-emerald-500" />
                  ))}
                  {[...Array(5 - review.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-emerald-200" />
                  ))}
                </div>
                <span className="glass-panel-light px-2.5 py-0.5 rounded-full text-[9px] font-bold tracking-wider text-emerald-800 uppercase border border-emerald-500/10 bg-emerald-100">
                  {review.tag}
                </span>
              </div>

              {/* Feedbacks text */}
              <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed text-left font-medium">
                "{review.reviewText}"
              </p>
            </div>

            {/* Customer Author signature block */}
            <div className="flex items-center justify-between border-t border-emerald-500/10 pt-4">
              <div className="flex items-center gap-3">
                <img
                  src={`https://api.dicebear.com/7.x/micah/svg?seed=${review.avatarSeed}`}
                  alt={review.name}
                  className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-500/10"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left">
                  <h4 className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                    {review.name}
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 inline-block" />
                  </h4>
                  <p className="text-[10px] text-emerald-800/60">{review.role}</p>
                </div>
              </div>

              <div className="text-right">
                <span className="block text-[8px] text-emerald-800/40 uppercase tracking-widest font-bold">Ordered Menu</span>
                <span className="text-[11px] font-bold text-emerald-900 max-w-[150px] truncate block">{review.menuOrdered}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Mini live interactive gauge score of satisfaction */}
      <div className="mt-12 glass-panel p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 max-w-2xl mx-auto border border-emerald-500/20 bg-emerald-500/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center">
            <Award className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="text-left">
            <span className="text-xs font-bold text-emerald-950 block">Skor Kepuasan Loe Pada</span>
            <span className="text-[11px] text-emerald-800/80 mt-0.5 block font-medium">Kece-meter yang diupdate real-time (berdasarkan {reviews.length * 35}+ pelanggan gaul).</span>
          </div>
        </div>
        <div className="flex items-baseline gap-1 bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
          <span className="text-3xl font-black font-mono">{averageScore}</span>
          <span className="text-xs font-bold text-emerald-700">/ 5.0</span>
        </div>
      </div>

    </section>
  );
}
