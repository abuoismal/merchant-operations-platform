import { useCallback, useEffect, useState } from 'react'
import {
  fetchOrders,
  fetchProducts,
  updateOrderStatus,
} from '../services/ordersApi'
import type { Order, OrderStatus, Product } from '../types/order'

interface UseOrdersResult {
  orders: Order[]
  products: Product[]
  isLoading: boolean
  error: string | null
  reload: () => void
  changeOrderStatus: (id: string, status: OrderStatus) => Promise<void>
}

export function useOrders(): UseOrdersResult {
  const [orders, setOrders] = useState<Order[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadData = useCallback((isIgnored: () => boolean) => {
    Promise.all([fetchOrders(), fetchProducts()])
      .then(([ordersData, productsData]) => {
        if (isIgnored()) return
        setOrders(ordersData)
        setProducts(productsData)
        setError(null)
      })
      .catch((err: unknown) => {
        if (isIgnored()) return
        setError(err instanceof Error ? err.message : 'حدث خطأ غير متوقع.')
      })
      .finally(() => {
        if (!isIgnored()) setIsLoading(false)
      })
  }, [])

  useEffect(() => {
    let ignore = false
    loadData(() => ignore)
    return () => {
      ignore = true
    }
  }, [loadData])

  const reload = useCallback(() => {
    setIsLoading(true)
    setError(null)
    loadData(() => false)
  }, [loadData])

  const changeOrderStatus = useCallback(
    async (id: string, status: OrderStatus) => {
      const updated = await updateOrderStatus(id, status)
      setOrders((current) =>
        current.map((order) => (order.id === id ? updated : order)),
      )
    },
    [],
  )

  return {
    orders,
    products,
    isLoading,
    error,
    reload,
    changeOrderStatus,
  }
}