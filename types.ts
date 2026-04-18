
export type Category = 'All' | 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets';

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  image: string;
  description: string;
  materials: string[];
  isFeatured?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
}
