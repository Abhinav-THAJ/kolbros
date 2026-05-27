export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  regularPrice: number;
  description: string;
  shortDescription: string;
  sku: string;
  stockStatus: 'instock' | 'outofstock';
  stockQuantity: number;
  images: { src: string; alt: string }[];
  categories: { id: string; name: string; slug: string }[];
  attributes: { name: string; options: string[] }[];
  origin: string;
  aroma: string;
  tasteProfile: string;
  harvestSeason: string;
  nutritionalInfo: { label: string; value: string }[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: { src: string; alt: string };
  count: number;
}

export interface Recipe {
  id: string;
  name: string;
  slug: string;
  description: string;
  prepTime: string;
  cookTime: string;
  difficulty: 'Easy' | 'Medium' | 'Expert';
  servings: number;
  image: string;
  ingredients: string[];
  instructions: string[];
  featuredSpices: string[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariant?: string;
}

export interface Order {
  id: string;
  date: string;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  total: number;
  items: CartItem[];
  shippingAddress: {
    fullName: string;
    addressLine1: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}
