export type LanguageCode = 'en' | 'ta';

export type UserRole = 'buyer' | 'seller';

export interface UserSession {
  id: string;
  name: string;
  phone: string;
  location: string;
  role: UserRole;
  farmSizeAcres?: number;
  storeName?: string;
}

export type ProductCategory =
  | 'natural-fertilizers'
  | 'pest-management'
  | 'seeds'
  | 'equipment'
  | 'biofertilizers';

export interface Product {
  id: string;
  slug: string;
  name: string;
  nameTa: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  priceInr: number;
  mrpInr?: number;
  unit: string;
  image: string;
  sellerId: string;
  sellerName: string;
  sellerVerified: boolean;
  location: string;
  rating: number;
  reviewCount: number;
  stockCount: number;
  deliveryEstimate: string;
  suitableCrops: string[];
  isNaturalInput: boolean;
  activeIngredients?: string;
  usageTip?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type OrderStatus = 'requested' | 'confirmed_by_seller' | 'packed' | 'dispatched' | 'delivered';

export interface OrderRecord {
  id: string;
  createdAt: string;
  buyerName: string;
  buyerPhone: string;
  deliveryAddress: string;
  paymentMode: 'demo-cod-request' | 'demo-upi-preview';
  isDemoOrder: true;
  status: OrderStatus;
  items: {
    productId: string;
    productName: string;
    sellerId: string;
    sellerName: string;
    quantity: number;
    unitPriceInr: number;
  }[];
  totalInr: number;
  notes?: string;
}

export interface BuyerEnquiry {
  id: string;
  productId: string;
  productName: string;
  buyerName: string;
  buyerLocation: string;
  message: string;
  createdAt: string;
  status: 'new' | 'replied';
  reply?: string;
}

export interface NaturalAlternative {
  id: string;
  conventionalProduct: string;
  conventionalType: 'fertilizer' | 'pesticide' | 'fungicide' | 'soil-amendment';
  conventionalPurpose: string;
  naturalAlternative: string;
  naturalAlternativeTa: string;
  category:
    | 'vermicompost'
    | 'compost'
    | 'neem-cake'
    | 'farmyard-manure'
    | 'green-manure'
    | 'biofertilizer'
    | 'biopesticide';
  ingredients: string[];
  localAvailability: string;
  preparationProcess: string[];
  applicationMethod: string;
  appropriateCrops: string[];
  dosage: string;
  dosageScientificNote: string;
  frequency: string;
  costEstimateInr: string;
  limitations: string[];
  precautions: string[];
}

export type ResourceCategory =
  | 'compost-maker'
  | 'cow-dung-supplier'
  | 'nursery'
  | 'seed-seller'
  | 'equipment-provider'
  | 'organic-input-producer';

export interface LocalResource {
  id: string;
  name: string;
  category: ResourceCategory;
  address: string;
  district: string;
  state: string;
  pincode: string;
  distanceKm: number;
  phone: string;
  availabilityStatus: 'available' | 'limited' | 'seasonal';
  availableItems: string[];
  priceRange: string;
  verified: boolean;
  verificationLabel: string;
  mapCoords: { x: number; y: number };
  hours: string;
}

export interface CropStageTask {
  id: string;
  title: string;
  instruction: string;
  naturalInputTip: string;
}

export interface CropStage {
  id: string;
  stageNumber: number;
  name: string;
  nameTa: string;
  dayRange: string;
  summary: string;
  keyAction: string;
  reminderText: string;
  tasks: CropStageTask[];
}

export interface CropGuide {
  id: string;
  name: string;
  nameTa: string;
  season: 'Kharif' | 'Rabi' | 'Zaid' | 'All-Season';
  durationDays: string;
  soilType: string;
  waterRequirement: string;
  expectedYield: string;
  image: string;
  stages: CropStage[];
}

export interface DiagnosisInput {
  cropName: string;
  growthStage: string;
  location: string;
  selectedSymptoms: string[];
  notes: string;
  hasImage: boolean;
  imageName?: string;
}

export interface DiagnosisPossibility {
  conditionName: string;
  conditionType: 'Fungal' | 'Pest' | 'Nutrient Deficiency' | 'Viral / Vector-borne' | 'Water / Environmental Stress';
  confidenceLevel: 'Low' | 'Moderate' | 'Moderate-High';
  confidencePercent: number;
  matchingSymptoms: string[];
  possibleCauses: string[];
  recommendedActions: string[];
  naturalOptions: string[];
  precautions: string[];
}

export interface DiagnosisResult {
  confirmedObservations: {
    cropName: string;
    growthStage: string;
    location: string;
    reportedSymptoms: string[];
    imageProvided: boolean;
    imageName?: string;
  };
  disclaimer: string;
  possibilities: DiagnosisPossibility[];
  whenToSeekExpert: string;
}

export interface FarmingTip {
  id: string;
  title: string;
  titleTa: string;
  category: string;
  readTime: string;
  summary: string;
  actionableStep: string;
}

export interface FeaturedSeller {
  id: string;
  name: string;
  location: string;
  specialty: string;
  verified: boolean;
  rating: number;
  productCount: number;
  badgeText: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  language: LanguageCode;
  attachmentName?: string;
  mode?: 'live-ai' | 'demo-knowledge';
}
