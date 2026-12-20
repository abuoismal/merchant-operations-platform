import { orders as seedOrders, products as seedProducts } from '../data/seed'
import type { Order, OrderStatus, Product } from '../types/order'

const STATUS_OVERRIDES_KEY = 'merchant-operations:order-status-overrides'
const SIMULATED_DELAY_MS = 450
const VALID_STATUSES: OrderStatus[] = [
  'pending',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
]

let shouldFailNextRequest = false

export function failNextRequest(): void {
  shouldFailNextRequest = true
}

function delay(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS))
}

async function simulateNetwork(): Promise<void> {
  await delay()
  if (shouldFailNextRequest) {
    shouldFailNextRequest = false
    throw new Error('تعذر الاتصال بالخادم. حاول مرة أخرى.')
  }
}

function readStatusOverrides(): Record<string, OrderStatus> {
  try {
    const raw = localStorage.getItem(STATUS_OVERRIDES_KEY)
    if (!raw) return {}
    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return {}
    const overrides: Record<string, OrderStatus> = {}
    for (const [id, status] of Object.entries(parsed)) {
      if (VALID_STATUSES.includes(status as OrderStatus)) {
        overrides[id] = status as OrderStatus
      }
    }
    return overrides
  } catch {
    return {}
  }
}

export async function fetchOrders(): Promise<Order[]> {
  await simulateNetwork()
  const overrides = readStatusOverrides()
  return seedOrders.map((order) => {
    const override = overrides[order.id]
    return override ? { ...order, status: override } : order
  })
}

export async function fetchProducts(): Promise<Product[]> {
  await simulateNetwork()
  return [...seedProducts]
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<Order> {
  await simulateNetwork()
  const order = seedOrders.find((candidate) => candidate.id === id)
  if (!order) {
    throw new Error('الطلب غير موجود.')
  }
  const overrides = readStatusOverrides()
  overrides[id] = status
  localStorage.setItem(STATUS_OVERRIDES_KEY, JSON.stringify(overrides))
  return { ...order, status }
}