import { mockRecipes, mockBlogs } from './mockData';
import { Recipe, BlogPost } from '@/types';

// Under a real environment, you would configure:
// NEXT_PUBLIC_WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json/wp/v2

export const cmsService = {
  async getRecipes(): Promise<Recipe[]> {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return mockRecipes;
  },

  async getRecipeBySlug(slug: string): Promise<Recipe | null> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockRecipes.find((r) => r.slug === slug) || null;
  },

  async getBlogPosts(): Promise<BlogPost[]> {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return mockBlogs;
  },

  async getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return mockBlogs.find((b) => b.slug === slug) || null;
  },

  async getTestimonials() {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return [
      {
        id: 't-1',
        name: 'Chef Ranveer Brar',
        role: 'Michelin Star Consultant & Culinary Historian',
        text: 'The Tellicherry Black Pepper from KOLBROS is a culinary revelation. The essential oils are incredibly well preserved, yielding a complex, slow-burning heat that elevates traditional Indian curries to pure fine-dining masterpieces.',
        image: '/generated/recipe_curry.png'
      },
      {
        id: 't-2',
        name: 'Aishwarya Ramachandran',
        role: 'Organic Lifestyle Author & Home Chef',
        text: 'I have tried dozens of brands, but the curation of Kerala green cardamom by KOLBROS is unparalleled. The size of the pods, their intense floral sweetness, and absolute purity has transformed my family recipes and baking completely.',
        image: '/generated/product_kraft_pouch.png'
      },
      {
        id: 't-3',
        name: 'Vikram Sethi',
        role: 'Ayurvedic Wellness Practitioner',
        text: 'KOLBROS Alleppey Finger Turmeric curcumin percentage is highly therapeutic. Its dense, earth-ginger flavour profiles are exactly what genuine holistic recipes need to balance bodily energies.',
        image: '/generated/product_glass_jar.png'
      }
    ];
  }
};
