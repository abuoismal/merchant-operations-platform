export type OrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export interface OrderItem {
  productName: string
  quantity: number
  unitPriceSar: number
}

export interface Order {
  id: string
  customerName: string
  city: string
  items: OrderItem[]
  totalSar: number
  status: OrderStatus
  createdAt: string
}

export interface Product {
  id: string
  name: string
  sku: string
  stock: number
  lowStockThreshold: number
  priceSar: number
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: 'قيد الانتظار',
  processing: 'قيد التجهيز',
  shipped: 'تم الشحن',
  delivered: 'تم التوصيل',
  cancelled: 'ملغي',
}