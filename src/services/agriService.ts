import { INITIAL_PRODUCTS, FEATURED_SELLERS, FARMING_TIPS } from '@/data/products';
import { NATURAL_ALTERNATIVES } from '@/data/alternatives';
import { LOCAL_RESOURCES } from '@/data/resources';
import { CROP_GUIDES } from '@/data/crops';
import { evaluateCropDiagnosis } from '@/data/diagnosis';
import type {
  CropGuide,
  DiagnosisInput,
  DiagnosisResult,
  FarmingTip,
  FeaturedSeller,
  LocalResource,
  NaturalAlternative,
  Product,
} from '@/types/agri';

/**
 * Repository / Service abstraction structured for future Supabase integration.
 * Replace mock implementations with `supabase.from('...')` queries when backend credentials are connected.
 */
export const agriService = {
  isSupabaseConfigured(): boolean {
    return Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  },

  async getProducts(): Promise<Product[]> {
    return INITIAL_PRODUCTS;
  },

  async getProductById(id: string): Promise<Product | undefined> {
    return INITIAL_PRODUCTS.find((p) => p.id === id || p.slug === id);
  },

  async getNaturalAlternatives(): Promise<NaturalAlternative[]> {
    return NATURAL_ALTERNATIVES;
  },

  async getLocalResources(): Promise<LocalResource[]> {
    return LOCAL_RESOURCES;
  },

  async getCropGuides(): Promise<CropGuide[]> {
    return CROP_GUIDES;
  },

  async getFeaturedSellers(): Promise<FeaturedSeller[]> {
    return FEATURED_SELLERS;
  },

  async getFarmingTips(): Promise<FarmingTip[]> {
    return FARMING_TIPS;
  },

  async analyzeCropIssue(input: DiagnosisInput): Promise<DiagnosisResult> {
    await new Promise((resolve) => setTimeout(resolve, 650));
    return evaluateCropDiagnosis(input);
  },
};
