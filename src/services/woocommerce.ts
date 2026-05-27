import { mockProducts, mockCategories } from './mockData';
import { Product, Category, Order } from '@/types';

// Under a real environment, you would configure these variables in your .env.local file:
// NEXT_PUBLIC_WOOCOMMERCE_API_URL=https://your-wordpress-site.com/wp-json/wc/v3
// NEXT_PUBLIC_WOOCOMMERCE_CONSUMER_KEY=ck_xxxxxxxxxxxxxxxxxxxxxxxxxx
// NEXT_PUBLIC_WOOCOMMERCE_CONSUMER_SECRET=cs_xxxxxxxxxxxxxxxxxxxxxxxxxx

export const woocommerceService = {
  async getProducts(): Promise<Product[]> {
    // Simulated latency for cinematic skeleton loading states
    await new Promise((resolve) => setTimeout(resolve, 800));
    return mockProducts;
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockProducts.find((p) => p.slug === slug) || null;
  },

  async getCategories(): Promise<Category[]> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockCategories;
  },

  async getProductsByCategory(categorySlug: string): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return mockProducts.filter((p) =>
      p.categories.some((cat) => cat.slug === categorySlug)
    );
  },

  async searchProducts(query: string): Promise<Product[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    if (!query) return [];
    return mockProducts.filter(
      (p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
    );
  },

  async createOrder(orderData: Omit<Order, 'id' | 'date' | 'status'>): Promise<Order> {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const newOrder: Order = {
      ...orderData,
      id: `KB-ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      status: 'processing'
    };
    return newOrder;
  }
};
