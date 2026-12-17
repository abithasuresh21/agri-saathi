'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getDictionary, type TranslationDictionary } from '@/i18n';
import { INITIAL_PRODUCTS } from '@/data/products';
import type {
  BuyerEnquiry,
  CartItem,
  ChatMessage,
  LanguageCode,
  OrderRecord,
  OrderStatus,
  Product,
  UserRole,
  UserSession,
} from '@/types/agri';

interface AgriContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  user: UserSession | null;
  loginAsRole: (role: UserRole, custom?: Partial<UserSession>) => void;
  logout: () => void;
  products: Product[];
  addSellerProduct: (product: Omit<Product, 'id' | 'slug' | 'rating' | 'reviewCount'>) => void;
  updateProductInventory: (id: string, updates: { priceInr?: number; stockCount?: number }) => void;
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotalInr: number;
  orders: OrderRecord[];
  placeDemoOrder: (details: {
    buyerName: string;
    buyerPhone: string;
    deliveryAddress: string;
    paymentMode: 'demo-cod-request' | 'demo-upi-preview';
    notes?: string;
  }) => OrderRecord;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  enquiries: BuyerEnquiry[];
  replyToEnquiry: (enquiryId: string, reply: string) => void;
  addEnquiry: (enquiry: Omit<BuyerEnquiry, 'id' | 'createdAt' | 'status'>) => void;
  savedResourceIds: string[];
  toggleSavedResource: (resourceId: string) => void;
  activeCropId: string;
  setActiveCropId: (cropId: string) => void;
  completedTaskIds: string[];
  toggleCropTask: (taskId: string) => void;
  chatHistory: ChatMessage[];
  setChatHistory: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  clearChatHistory: () => void;
}

const DEFAULT_DEMO_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-DEMO-1042',
    createdAt: '2026-12-12T09:15:00Z',
    buyerName: 'Senthil Kumar',
    buyerPhone: '+91 98422 10455',
    deliveryAddress: '18 South Street, Orathanadu, Thanjavur 614625',
    paymentMode: 'demo-cod-request',
    isDemoOrder: true,
    status: 'confirmed_by_seller',
    items: [
      {
        productId: 'prod-1',
        productName: 'Enriched Earthworm Vermicompost (25 kg)',
        sellerId: 'seller-1',
        sellerName: 'Cauvery Green Organics FPO',
        quantity: 2,
        unitPriceInr: 420,
      },
      {
        productId: 'prod-6',
        productName: 'Trichoderma viride + Enriched Farm Compost (10 kg)',
        sellerId: 'seller-1',
        sellerName: 'Cauvery Green Organics FPO',
        quantity: 1,
        unitPriceInr: 360,
      },
    ],
    totalInr: 1200,
    notes: 'Deliver before 11 AM near canal junction.',
  },
];

const DEFAULT_ENQUIRIES: BuyerEnquiry[] = [
  {
    id: 'ENQ-201',
    productId: 'prod-1',
    productName: 'Enriched Earthworm Vermicompost (25 kg)',
    buyerName: 'Meenakshi Sundaram',
    buyerLocation: 'Kumbakonam, TN',
    message: 'Do you offer bulk tractor-load pricing for 2 acres of banana?',
    createdAt: '2026-12-15T14:30:00Z',
    status: 'new',
  },
  {
    id: 'ENQ-202',
    productId: 'prod-2',
    productName: 'Cold-Pressed Neem Oil (1L) + Neem Cake (5 kg)',
    buyerName: 'Karthikeyan R.',
    buyerLocation: 'Gobichettipalayam, TN',
    message: 'Is this cold-pressed neem oil safe for tomato seedlings at 3 ml/litre?',
    createdAt: '2026-12-14T11:10:00Z',
    status: 'replied',
    reply: 'Yes, emulsify 3 ml oil with 1 ml mild soap per litre and spray after 4 PM.',
  },
];

const DEFAULT_CHAT: ChatMessage[] = [
  {
    id: 'welcome-msg',
    role: 'assistant',
    content:
      'Vanakkam! I am Agri Saathi AI. Ask me about organic soil building, natural pest management, crop schedules, or water-saving irrigation in English or Tamil.',
    timestamp: '2026-12-16T10:00:00Z',
    language: 'en',
    mode: 'demo-knowledge',
  },
];

const STORAGE_KEY = 'agri-saathi-state-v1';

const AgriContext = createContext<AgriContextValue | null>(null);

export function AgriProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [language, setLanguageState] = useState<LanguageCode>('en');
  const [user, setUser] = useState<UserSession | null>({
    id: 'user-farmer-1',
    name: 'Senthil Kumar',
    phone: '+91 98422 10455',
    location: 'Thanjavur, Tamil Nadu',
    role: 'buyer',
    farmSizeAcres: 3.5,
  });
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>(DEFAULT_DEMO_ORDERS);
  const [enquiries, setEnquiries] = useState<BuyerEnquiry[]>(DEFAULT_ENQUIRIES);
  const [savedResourceIds, setSavedResourceIds] = useState<string[]>(['res-1', 'res-2']);
  const [activeCropId, setActiveCropId] = useState<string>('paddy');
  const [completedTaskIds, setCompletedTaskIds] = useState<string[]>(['paddy-s1-t1', 'paddy-s1-t2']);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(DEFAULT_CHAT);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (parsed.language === 'en' || parsed.language === 'ta') setLanguageState(parsed.language);
          if (parsed.user !== undefined) setUser(parsed.user);
          if (Array.isArray(parsed.products) && parsed.products.length > 0) setProducts(parsed.products);
          if (Array.isArray(parsed.cart)) setCart(parsed.cart);
          if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
          if (Array.isArray(parsed.enquiries)) setEnquiries(parsed.enquiries);
          if (Array.isArray(parsed.savedResourceIds)) setSavedResourceIds(parsed.savedResourceIds);
          if (typeof parsed.activeCropId === 'string') setActiveCropId(parsed.activeCropId);
          if (Array.isArray(parsed.completedTaskIds)) setCompletedTaskIds(parsed.completedTaskIds);
          if (Array.isArray(parsed.chatHistory) && parsed.chatHistory.length > 0) {
            setChatHistory(parsed.chatHistory);
          }
        }
      } catch {
        // Ignore malformed local storage
      } finally {
        setHydrated(true);
      }
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = language;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          language,
          user,
          products,
          cart,
          orders,
          enquiries,
          savedResourceIds,
          activeCropId,
          completedTaskIds,
          chatHistory,
        })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    hydrated,
    language,
    user,
    products,
    cart,
    orders,
    enquiries,
    savedResourceIds,
    activeCropId,
    completedTaskIds,
    chatHistory,
  ]);

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const loginAsRole = (role: UserRole, custom?: Partial<UserSession>) => {
    if (role === 'seller') {
      setUser({
        id: 'seller-1',
        name: custom?.name || 'Anandhan (Cauvery Organics)',
        phone: custom?.phone || '+91 98421 44120',
        location: custom?.location || 'Thanjavur, Tamil Nadu',
        role: 'seller',
        storeName: custom?.storeName || 'Cauvery Green Organics FPO',
      });
    } else {
      setUser({
        id: 'user-farmer-1',
        name: custom?.name || 'Senthil Kumar',
        phone: custom?.phone || '+91 98422 10455',
        location: custom?.location || 'Thanjavur, Tamil Nadu',
        role: 'buyer',
        farmSizeAcres: custom?.farmSizeAcres ?? 3.5,
      });
    }
  };

  const logout = () => setUser(null);

  const addSellerProduct = (newProd: Omit<Product, 'id' | 'slug' | 'rating' | 'reviewCount'>) => {
    const id = `prod-${Date.now()}`;
    const slug = `${newProd.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
    const created: Product = {
      ...newProd,
      id,
      slug,
      rating: 4.7,
      reviewCount: 1,
    };
    setProducts((prev) => [created, ...prev]);
  };

  const updateProductInventory = (id: string, updates: { priceInr?: number; stockCount?: number }) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updates } : p))
    );
  };

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: Math.min(product.stockCount, item.quantity + quantity) }
            : item
        );
      }
      return [...prev, { product, quantity: Math.min(product.stockCount, quantity) }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.product.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId
          ? { ...item, quantity: Math.min(item.product.stockCount, quantity) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const cartTotalInr = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.priceInr * item.quantity, 0),
    [cart]
  );

  const placeDemoOrder: AgriContextValue['placeDemoOrder'] = (details) => {
    const newOrder: OrderRecord = {
      id: `ORD-DEMO-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      buyerName: details.buyerName,
      buyerPhone: details.buyerPhone,
      deliveryAddress: details.deliveryAddress,
      paymentMode: details.paymentMode,
      isDemoOrder: true,
      status: 'requested',
      items: cart.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        sellerId: item.product.sellerId,
        sellerName: item.product.sellerName,
        quantity: item.quantity,
        unitPriceInr: item.product.priceInr,
      })),
      totalInr: cartTotalInr,
      notes: details.notes,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const replyToEnquiry = (enquiryId: string, reply: string) => {
    setEnquiries((prev) =>
      prev.map((e) => (e.id === enquiryId ? { ...e, status: 'replied', reply } : e))
    );
  };

  const addEnquiry = (enquiry: Omit<BuyerEnquiry, 'id' | 'createdAt' | 'status'>) => {
    setEnquiries((prev) => [
      {
        ...enquiry,
        id: `ENQ-${Date.now().toString().slice(-4)}`,
        createdAt: new Date().toISOString(),
        status: 'new',
      },
      ...prev,
    ]);
  };

  const toggleSavedResource = (resourceId: string) => {
    setSavedResourceIds((prev) =>
      prev.includes(resourceId) ? prev.filter((id) => id !== resourceId) : [...prev, resourceId]
    );
  };

  const toggleCropTask = (taskId: string) => {
    setCompletedTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const clearChatHistory = () => setChatHistory(DEFAULT_CHAT);

  const t = useMemo(() => getDictionary(language), [language]);

  return (
    <AgriContext.Provider
      value={{
        language,
        setLanguage,
        t,
        user,
        loginAsRole,
        logout,
        products,
        addSellerProduct,
        updateProductInventory,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartTotalInr,
        orders,
        placeDemoOrder,
        updateOrderStatus,
        enquiries,
        replyToEnquiry,
        addEnquiry,
        savedResourceIds,
        toggleSavedResource,
        activeCropId,
        setActiveCropId,
        completedTaskIds,
        toggleCropTask,
        chatHistory,
        setChatHistory,
        clearChatHistory,
      }}
    >
      {children}
    </AgriContext.Provider>
  );
}

export function useAgri() {
  const ctx = useContext(AgriContext);
  if (!ctx) throw new Error('useAgri must be used within AgriProvider');
  return ctx;
}
