import type { Order, Product } from '../types/order'

export const products: Product[] = [
  { id: 'p1', name: 'سماعات لاسلكية', sku: 'AUD-100', stock: 42, lowStockThreshold: 10, priceSar: 249 },
  { id: 'p2', name: 'ساعة ذكية', sku: 'WEA-200', stock: 18, lowStockThreshold: 8, priceSar: 899 },
  { id: 'p3', name: 'شاحن سريع 65 واط', sku: 'ACC-310', stock: 6, lowStockThreshold: 15, priceSar: 129 },
  { id: 'p4', name: 'حقيبة ظهر', sku: 'BAG-410', stock: 25, lowStockThreshold: 10, priceSar: 329 },
  { id: 'p5', name: 'حذاء رياضي', sku: 'SHO-510', stock: 31, lowStockThreshold: 12, priceSar: 459 },
  { id: 'p6', name: 'عطر العود الملكي', sku: 'PER-610', stock: 4, lowStockThreshold: 10, priceSar: 549 },
  { id: 'p7', name: 'قهوة مختصة 250غ', sku: 'COF-710', stock: 58, lowStockThreshold: 20, priceSar: 79 },
  { id: 'p8', name: 'تمر سكري فاخر 1كغ', sku: 'DAT-810', stock: 73, lowStockThreshold: 25, priceSar: 95 },
  { id: 'p9', name: 'ماكينة قهوة منزلية', sku: 'HOM-910', stock: 9, lowStockThreshold: 5, priceSar: 749 },
  { id: 'p10', name: 'مصباح مكتب ذكي', sku: 'HOM-920', stock: 3, lowStockThreshold: 8, priceSar: 189 },
  { id: 'p11', name: 'كرسي مكتب مريح', sku: 'FUR-110', stock: 14, lowStockThreshold: 6, priceSar: 1199 },
  { id: 'p12', name: 'لوحة مفاتيح ميكانيكية', sku: 'ACC-320', stock: 27, lowStockThreshold: 10, priceSar: 399 },
]

type SeedOrder = Omit<Order, 'totalSar'>

const seedOrders: SeedOrder[] = [
  { id: '1001', customerName: 'محمد العتيبي', city: 'الرياض', status: 'pending', createdAt: '2026-12-20T08:15:00Z', items: [{ productName: 'سماعات لاسلكية', quantity: 1, unitPriceSar: 249 }, { productName: 'شاحن سريع 65 واط', quantity: 1, unitPriceSar: 129 }] },
  { id: '1002', customerName: 'سارة القحطاني', city: 'جدة', status: 'processing', createdAt: '2026-12-20T07:40:00Z', items: [{ productName: 'قهوة مختصة 250غ', quantity: 2, unitPriceSar: 79 }, { productName: 'تمر سكري فاخر 1كغ', quantity: 1, unitPriceSar: 95 }] },
  { id: '1003', customerName: 'خالد الشمري', city: 'الدمام', status: 'shipped', createdAt: '2026-12-19T18:20:00Z', items: [{ productName: 'ساعة ذكية', quantity: 1, unitPriceSar: 899 }] },
  { id: '1004', customerName: 'نورة الدوسري', city: 'الرياض', status: 'delivered', createdAt: '2026-12-18T11:05:00Z', items: [{ productName: 'عطر العود الملكي', quantity: 1, unitPriceSar: 549 }] },
  { id: '1005', customerName: 'عبدالله المطيري', city: 'مكة المكرمة', status: 'pending', createdAt: '2026-12-20T09:02:00Z', items: [{ productName: 'حذاء رياضي', quantity: 1, unitPriceSar: 459 }] },
  { id: '1006', customerName: 'ريم الحربي', city: 'المدينة المنورة', status: 'processing', createdAt: '2026-12-19T16:45:00Z', items: [{ productName: 'حقيبة ظهر', quantity: 1, unitPriceSar: 329 }, { productName: 'مصباح مكتب ذكي', quantity: 1, unitPriceSar: 189 }] },
  { id: '1007', customerName: 'فهد السبيعي', city: 'الخبر', status: 'shipped', createdAt: '2026-12-19T10:30:00Z', items: [{ productName: 'لوحة مفاتيح ميكانيكية', quantity: 1, unitPriceSar: 399 }, { productName: 'شاحن سريع 65 واط', quantity: 1, unitPriceSar: 129 }] },
  { id: '1008', customerName: 'لطيفة العنزي', city: 'الرياض', status: 'delivered', createdAt: '2026-12-17T13:25:00Z', items: [{ productName: 'تمر سكري فاخر 1كغ', quantity: 3, unitPriceSar: 95 }, { productName: 'قهوة مختصة 250غ', quantity: 2, unitPriceSar: 79 }] },
  { id: '1009', customerName: 'سلطان الغامدي', city: 'جدة', status: 'cancelled', createdAt: '2026-12-16T09:50:00Z', items: [{ productName: 'كرسي مكتب مريح', quantity: 1, unitPriceSar: 1199 }] },
  { id: '1010', customerName: 'هيا السالم', city: 'الرياض', status: 'pending', createdAt: '2026-12-20T10:12:00Z', items: [{ productName: 'سماعات لاسلكية', quantity: 2, unitPriceSar: 249 }] },
  { id: '1011', customerName: 'ماجد الزهراني', city: 'الطائف', status: 'processing', createdAt: '2026-12-19T20:05:00Z', items: [{ productName: 'ماكينة قهوة منزلية', quantity: 1, unitPriceSar: 749 }, { productName: 'قهوة مختصة 250غ', quantity: 1, unitPriceSar: 79 }] },
  { id: '1012', customerName: 'دانة الشهري', city: 'أبها', status: 'shipped', createdAt: '2026-12-18T15:40:00Z', items: [{ productName: 'حذاء رياضي', quantity: 1, unitPriceSar: 459 }, { productName: 'حقيبة ظهر', quantity: 1, unitPriceSar: 329 }] },
  { id: '1013', customerName: 'يزيد الحربي', city: 'الرياض', status: 'delivered', createdAt: '2026-12-15T12:00:00Z', items: [{ productName: 'ساعة ذكية', quantity: 1, unitPriceSar: 899 }, { productName: 'شاحن سريع 65 واط', quantity: 1, unitPriceSar: 129 }] },
  { id: '1014', customerName: 'جواهر القاضي', city: 'جدة', status: 'delivered', createdAt: '2026-12-14T17:35:00Z', items: [{ productName: 'عطر العود الملكي', quantity: 1, unitPriceSar: 549 }] },
  { id: '1015', customerName: 'تركي العتيبي', city: 'بريدة', status: 'pending', createdAt: '2026-12-20T11:20:00Z', items: [{ productName: 'لوحة مفاتيح ميكانيكية', quantity: 1, unitPriceSar: 399 }] },
  { id: '1016', customerName: 'أمل النجار', city: 'الدمام', status: 'processing', createdAt: '2026-12-19T09:15:00Z', items: [{ productName: 'مصباح مكتب ذكي', quantity: 2, unitPriceSar: 189 }] },
  { id: '1017', customerName: 'بدر الشمري', city: 'حائل', status: 'shipped', createdAt: '2026-12-18T08:45:00Z', items: [{ productName: 'كرسي مكتب مريح', quantity: 1, unitPriceSar: 1199 }] },
  { id: '1018', customerName: 'رنا السبيعي', city: 'الرياض', status: 'delivered', createdAt: '2026-12-16T14:10:00Z', items: [{ productName: 'سماعات لاسلكية', quantity: 1, unitPriceSar: 249 }, { productName: 'حقيبة ظهر', quantity: 1, unitPriceSar: 329 }] },
  { id: '1019', customerName: 'فيصل الدوسري', city: 'جدة', status: 'pending', createdAt: '2026-12-20T12:05:00Z', items: [{ productName: 'ماكينة قهوة منزلية', quantity: 1, unitPriceSar: 749 }] },
  { id: '1020', customerName: 'لمى الحربي', city: 'مكة المكرمة', status: 'delivered', createdAt: '2026-12-15T19:30:00Z', items: [{ productName: 'قهوة مختصة 250غ', quantity: 4, unitPriceSar: 79 }] },
  { id: '1021', customerName: 'ناصر القحطاني', city: 'الرياض', status: 'processing', createdAt: '2026-12-19T21:15:00Z', items: [{ productName: 'حذاء رياضي', quantity: 1, unitPriceSar: 459 }, { productName: 'شاحن سريع 65 واط', quantity: 2, unitPriceSar: 129 }] },
  { id: '1022', customerName: 'شذى المطيري', city: 'الخبر', status: 'shipped', createdAt: '2026-12-17T10:55:00Z', items: [{ productName: 'ساعة ذكية', quantity: 1, unitPriceSar: 899 }] },
  { id: '1023', customerName: 'عمر الزهراني', city: 'جدة', status: 'cancelled', createdAt: '2026-12-14T09:20:00Z', items: [{ productName: 'حقيبة ظهر', quantity: 1, unitPriceSar: 329 }] },
  { id: '1024', customerName: 'حصة السالم', city: 'الرياض', status: 'delivered', createdAt: '2026-12-16T16:40:00Z', items: [{ productName: 'تمر سكري فاخر 1كغ', quantity: 2, unitPriceSar: 95 }, { productName: 'عطر العود الملكي', quantity: 1, unitPriceSar: 549 }] },
]

export const orders: Order[] = seedOrders.map((order) => ({
  ...order,
  totalSar: order.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPriceSar,
    0,
  ),
}))