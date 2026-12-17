import type { LanguageCode } from '@/types/agri';

export interface LanguageConfig {
  code: LanguageCode;
  name: string;
  nativeName: string;
  dir: 'ltr';
  ready: boolean;
}

export const SUPPORTED_LANGUAGES: LanguageConfig[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr', ready: true },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', dir: 'ltr', ready: true },
];

// Architecture placeholder for additional Indian languages
export const FUTURE_INDIAN_LANGUAGES = [
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം' },
] as const;

export interface TranslationDictionary {
  brand: {
    name: string;
    tagline: string;
  };
  nav: {
    home: string;
    naturalAlternatives: string;
    marketplace: string;
    cropGuide: string;
    findResources: string;
    aiAssistant: string;
    cropDiagnosis: string;
    farmerDashboard: string;
    sellerDashboard: string;
    cart: string;
    login: string;
    logout: string;
    switchRole: string;
  };
  hero: {
    badge: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    searchButton: string;
    quickDiagnose: string;
    quickAlternatives: string;
    trustNote1: string;
    trustNote2: string;
    trustNote3: string;
  };
  categories: {
    sectionTitle: string;
    sectionSubtitle: string;
    cropDiagnosis: { title: string; desc: string };
    naturalFertilizers: { title: string; desc: string };
    pestManagement: { title: string; desc: string };
    seeds: { title: string; desc: string };
    equipment: { title: string; desc: string };
    localResources: { title: string; desc: string };
    cropGuidance: { title: string; desc: string };
  };
  home: {
    seasonalTitle: string;
    seasonalSubtitle: string;
    popularProductsTitle: string;
    popularProductsSubtitle: string;
    nearbyResourcesTitle: string;
    nearbyResourcesSubtitle: string;
    featuredSellersTitle: string;
    featuredSellersSubtitle: string;
    farmingTipsTitle: string;
    farmingTipsSubtitle: string;
    viewAll: string;
    startJourney: string;
    addToCart: string;
    inStock: string;
    verifiedSeller: string;
  };
  diagnosis: {
    title: string;
    subtitle: string;
    uploadTitle: string;
    uploadHint: string;
    useSamplePhoto: string;
    cropLabel: string;
    stageLabel: string;
    locationLabel: string;
    symptomsLabel: string;
    notesLabel: string;
    analyzeButton: string;
    analyzing: string;
    confirmedTitle: string;
    aiPossibilitiesTitle: string;
    disclaimerBanner: string;
    possibleCauses: string;
    recommendedActions: string;
    naturalOptions: string;
    precautions: string;
    emptyStateTitle: string;
    emptyStateDesc: string;
  };
  alternatives: {
    title: string;
    subtitle: string;
    scientificDisclaimer: string;
    searchPlaceholder: string;
    allTypes: string;
    conventionalPurpose: string;
    naturalAlternative: string;
    ingredients: string;
    localAvailability: string;
    preparation: string;
    application: string;
    appropriateCrops: string;
    dosage: string;
    frequency: string;
    costEstimate: string;
    limitations: string;
    precautions: string;
  };
  resources: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    mapTitle: string;
    listTitle: string;
    saveResource: string;
    savedResource: string;
    verified: string;
    unverified: string;
    distanceAway: string;
  };
  marketplace: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    addToCart: string;
    addedToCart: string;
    viewDetails: string;
    outOfStock: string;
    demoCheckoutNotice: string;
    checkoutTitle: string;
    placeDemoOrder: string;
    orderTrackingTitle: string;
  };
  cropGuide: {
    title: string;
    subtitle: string;
    selectCrop: string;
    timelineTitle: string;
    progressLabel: string;
    stageChecklist: string;
    reminderPrefix: string;
    saveToDashboard: string;
  };
  assistant: {
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    sendButton: string;
    suggestedTitle: string;
    voiceInput: string;
    attachImage: string;
    clearChat: string;
    demoNotice: string;
    liveNotice: string;
  };
  dashboards: {
    farmerTitle: string;
    farmerSubtitle: string;
    sellerTitle: string;
    sellerSubtitle: string;
    purchasedProducts: string;
    activeCropJourneys: string;
    farmingReminders: string;
    savedResources: string;
    orderHistory: string;
    supportConversations: string;
    addProduct: string;
    manageInventory: string;
    manageOrders: string;
    buyerEnquiries: string;
  };
  common: {
    loading: string;
    errorTitle: string;
    retry: string;
    noResults: string;
    resetFilters: string;
    currency: string;
    languageLabel: string;
    footerNote: string;
  };
}
