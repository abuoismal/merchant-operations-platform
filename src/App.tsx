import { Link, NavLink, Route, Routes } from 'react-router'
import OrderDetailsPage from './pages/OrderDetailsPage'
import OverviewPage from './pages/OverviewPage'

function NotFoundPage() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">الصفحة غير موجودة</h1>
      <Link to="/" className="mt-4 inline-block text-sm font-medium text-teal-700 underline">
        العودة إلى النظرة العامة
      </Link>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <Link to="/" className="text-lg font-bold text-slate-900">
            منصة عمليات المتجر
          </Link>
          <nav aria-label="التنقل الرئيسي">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive
                  ? 'font-semibold text-teal-700'
                  : 'text-slate-600 hover:text-slate-900'
              }
            >
              نظرة عامة
            </NavLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<OverviewPage />} />
          <Route path="/orders/:id" element={<OrderDetailsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
