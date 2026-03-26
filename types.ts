
export type Category = 'HO Trains' | 'Die-cast Cars' | 'Action Figures' | 'Dioramas' | 'RC Cars' | 'Terrariums';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  reviews: number;
  stock: number;
  featured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  email: string;
  phone: string;
  isVerified: boolean;
}
