export interface Review {
  id: string;
  productId: string;
  userName: string;
  userEmail: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  priceUSD: number; // base price in USD
  originalPriceUSD: number;
  rating: number;
  ratingCount: number;
  soldCount: number;
  image: string;
  category: string;
  description: string;
  // Metadata for filtering mimicking the layout options:
  supplierType: 'trade-assurance' | 'verified-supplier';
  productType: 'ready-to-ship' | 'paid-sample';
  condition: 'new' | 'second-hand';
  licenseType: string;
  fileSize: string;
  highResPreviewUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedCurrency: Currency;
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  items: {
    productId: string;
    productName: string;
    price: number;
    currency: string;
  }[];
  totalPrice: number;
  currency: string;
  orderDate: string;
  status: 'Completed' | 'Pending';
  licenseKeys: Record<string, string>; // mapping productId -> simulated key
}

export interface SalesStat {
  date: string;
  revenueUSD: number;
  salesCount: number;
  conversionRate: number;
}

export type UserRole = 'customer' | 'owner';

export interface Currency {
  code: 'USD' | 'EUR' | 'GBP' | 'JPY' | 'CAD';
  symbol: string;
  rate: number; // relative to 1 USD
}

export const CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', rate: 1.0 },
  { code: 'EUR', symbol: '€', rate: 0.92 },
  { code: 'GBP', symbol: '£', rate: 0.78 },
  { code: 'JPY', symbol: '¥', rate: 156.40 },
  { code: 'CAD', symbol: 'CA$', rate: 1.37 }
];
