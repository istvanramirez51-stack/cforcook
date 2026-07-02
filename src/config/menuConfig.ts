/**
 *  C For Cook Sir - CONFIGURATION FILE (KONFIGURASI UTAMA KODINGAN)
 * 
 * Loe bisa langsung edit file ini buat ganti semua gambar, nama menu, harga,
 * deskripsi, dan info lainnya di website. Sat set langsung berubah dari kodingan!
 */

export const IMAGES_CONFIG = {
  // Gambar utama bulat yang berputar di halaman depan (Hero Section)
  heroShowcase: "/assets/Logo2.jpg.jpeg",
  
  // Gambar default jika ada menu baru yang tidak diupload gambarnya
  defaultMenuPlaceholder: "/assets/default.jpg",
};

export const INITIAL_MENU_ITEMS = [
  {
    id: "m-1",
    name: "Sate Taichan",
    description: "Sate Taichan favorit dengan daging ayam pilihan yang dibakar sempurna, disajikan bersama sambal pedas segar dan perasan jeruk nipis yang menggugah selera. Nikmati setiap tusuknya yang lezat dan bikin ketagihan!",
    price: 10000,
    category: "Appetizer",
    image: "/assets/satetaichan.jpg.png",
    isAvailable: true,
    isFeatured: true,
    rating: 4.9,
    prepTime: "12 min",
    chefNote: "Disasap santuy 12 jam pake daging yang Maknyus  pilihan biar teksturnya super lembut juara.",
    pairing: "Pecah abis dipasangin citrus Sambal di sate tersebut biar rasanya makin mantap.",
    accentColor: "from-emerald-500/20 to-teal-500/20 border-emerald-500/30"
  },
  {
    id: "m-2",
    name: "Leci Cracking Drinks ",
    description: "Segar, manis, dan penuh sensasi dengan Lychee Cracking Drinks. 🍹",
    price: 8000,
    category: "Main Course",
    image: "/assets/leci.jpg.png",
    isAvailable: true,
    isFeatured: true,
    rating: 5.0,
    prepTime: "20 min",
    chefNote: "Minuman yang Segar yang dipadukan dengan coklat membeku",
    pairing: "Sempurna diminum bareng Sate Taichan",
    accentColor: "from-green-500/20 to-emerald-500/20 border-emerald-500/30"
  },
  {
    id: "m-3",
    name: "Paket Gaul ",
    description: "Paket yang gaul yang bikin anda semua kenyang",
    price: 20000,
    category: "Dessert",
    image: "/assets/paket combo.png",
    isAvailable: true,
    isFeatured: true,
    rating: 4.9,
    prepTime: "10 min",
    chefNote: "Cokelat Belgia 72% dipadukan ceri liar asam manis seger biar rasanya no-debat enaknya.",
    pairing: "Makin mantap bareng paket kombo ini ",
    accentColor: "from-teal-500/20 to-emerald-400/20 border-teal-500/30"
  }
];
