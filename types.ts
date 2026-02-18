
export enum UserRole {
  ADMIN = 'ADMIN',
  MERCHANT = 'MERCHANT',
  CLIENT = 'CLIENT'
}

export enum OrderStatus {
  NEW = 'NEW',
  PENDING = 'PENDING',
  DELIVERING = 'DELIVERING',
  DELIVERED = 'DELIVERED',
  CANCELLED = 'CANCELLED'
}

export enum PaymentMethod {
  COD = 'COD',
  VODAFONE_CASH = 'VODAFONE_CASH'
}

export interface User {
  id: string;
  phone: string;
  name: string;
  role: UserRole;
  balance: number;
  sectionId?: string; // For Merchants
}

export interface Product {
  id: string;
  merchantId: string;
  sectionId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  isFeatured: boolean;
}

export interface Section {
  id: string;
  name: string;
  icon: string;
}

export interface Order {
  id: string;
  clientId: string;
  merchantId: string;
  items: { productId: string; quantity: number; price: number }[];
  totalPrice: number;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  address: string;
  phone: string;
  altPhone?: string;
  createdAt: number;
  paymentProof?: string;
  isPaid: boolean;
}

export interface DepositRequest {
  id: string;
  clientId: string;
  amount: number;
  phone: string;
  proofImage: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  createdAt: number;
}
