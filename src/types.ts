export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isAvailable: boolean;
  isFeatured: boolean;
  rating: number;
  prepTime: string;
  chefNote?: string;
  pairing?: string;
  accentColor?: string;
}

export type Category = 'All' | 'Signature' | 'Vanguard' | 'Elixirs' | 'Delicacies';

export interface CartItem {
  item: FoodItem;
  quantity: number;
  notes?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  customerName: string;
  customerContact: string;
  channel: 'WhatsApp' | 'Instagram';
  status: 'Pending' | 'Processing' | 'Completed' | 'Dimasak' | 'Pengantaran' | 'Lakukan Pembayaran' | 'Selesai';
  total: number;
  createdAt: string;
  notes?: string;
  paymentMethod?: 'COD' | 'Pickup';
  address?: string;
  username?: string;
}

export interface User {
  username: string;
  role: 'admin' | 'user';
  token?: string;
  fullName?: string;
  whatsapp?: string;
}
