import { useOrders } from '../hooks/useOrders'
import { failNextRequest } from '../services/ordersApi'

export default function OverviewPage() {
  const { orders, products, isLoading, error, reload } = useOrders()

  if (isLoading) {
    return (
      <p role="status" className="text-slate-600">
        جارٍ تحميل بيانات المتجر…
      </p>
    )
  }

  if (error) {
    return (
      <div role="alert" className="rounded-lg bg-red-50 p-4 text-red-800">
        <p>{error}</p>
        <button
          type="button"
          onClick={reload}
          className="mt-3 rounded-md bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
        >
          إعادة المحاولة
        </button>
      </div>
    )
  }

  if (orders.length === 0) {
    return <p className="text-slate-600">لا توجد طلبات بعد.</p>
  }

  const lowStockProducts = products.filter(
    (product) => product.stock <= product.lowStockThreshold,
  )

  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">نظرة عامة</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">إجمالي الطلبات</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{orders.length}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">المنتجات</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{products.length}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">تنبيهات مخزون منخفض</p>
          <p className="mt-1 text-3xl font-bold text-amber-600">
            {lowStockProducts.length}
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-1 text-sm text-slate-700">
        {lowStockProducts.map((product) => (
          <li key={product.id}>
            {product.name}: تبقّى {product.stock} فقط
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={() => {
          failNextRequest()
          reload()
        }}
        className="mt-8 text-sm text-slate-400 underline hover:text-slate-600"
      >
        اختبار حالة الخطأ (مؤقت)
      </button>
    </section>
  )
}