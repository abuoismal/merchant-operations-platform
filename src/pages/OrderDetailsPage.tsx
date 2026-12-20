import { Link, useParams } from 'react-router'

export default function OrderDetailsPage() {
  const { id } = useParams()

  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">تفاصيل الطلب {id}</h1>
      <p className="mt-3 text-slate-600">
        صفحة مؤقتة؛ تُبنى تفاصيل الطلب وتحديث حالته في جلسة لاحقة.
      </p>
      <Link to="/" className="mt-4 inline-block text-sm font-medium text-teal-700 underline">
        العودة إلى النظرة العامة
      </Link>
    </section>
  )
}
