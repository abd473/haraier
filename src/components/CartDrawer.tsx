import { ArrowRight, CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AbayaProduct } from '../data/abayas';
import { ResilientImage } from './ResilientImage';

export interface CartItem {
  key: string;
  product: AbayaProduct;
  size: string;
  color: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

interface OrderSummary {
  orderNumber: string;
  customerName: string;
  city: string;
  paymentMethod: 'cod' | 'card';
  total: number;
  itemCount: number;
}

const FREE_SHIPPING_THRESHOLD = 750;
const SHIPPING_FEE = 35;

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('الرياض');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card'>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderSummary | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && items.length > 0 && step === 'confirmed') {
      setStep('cart');
    }
  }, [isOpen, items.length, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingCost = qualifiesFreeShipping ? 0 : SHIPPING_FEE;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPercent = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim()) {
      setFormError('يرجى تعبئة الاسم الكامل ورقم الجوال والعنوان لإتمام الطلب.');
      return;
    }
    setFormError('');
    const randomOrderNum = `HR-${Math.floor(1000 + Math.random() * 9000)}`;
    const count = items.reduce((acc, i) => acc + i.quantity, 0);
    setConfirmedOrder({
      orderNumber: randomOrderNum,
      customerName: customerName.trim(),
      city,
      paymentMethod,
      total,
      itemCount: count,
    });
    onClearCart();
    setStep('confirmed');
  };

  const resetAndClose = () => {
    setStep('cart');
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="حقيبة التسوق وإتمام الطلب"
      onClick={resetAndClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-r border-[#E6E1D8] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E6E1D8] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                className="p-1.5 rounded-md hover:bg-[#EFECE6] text-[#171615] cursor-pointer"
                aria-label="العودة إلى الحقيبة"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            <h2 className="font-display text-2xl font-bold text-[#171615]">
              {step === 'cart' && 'حقيبة التسوق'}
              {step === 'checkout' && 'إتمام الطلب'}
              {step === 'confirmed' && 'تأكيد الطلب'}
            </h2>
          </div>

          <button
            type="button"
            onClick={resetAndClose}
            className="w-9 h-9 flex items-center justify-center rounded-md text-[#5C5852] hover:text-[#171615] hover:bg-[#EFECE6] transition-colors cursor-pointer"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {step === 'confirmed' && confirmedOrder ? (
          <div className="flex-1 p-6 flex flex-col justify-center items-center text-center space-y-5">
            <div className="w-14 h-14 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#171615]">
              <CheckCircle2 className="w-8 h-8 text-[#9A7B4F]" strokeWidth={1.75} />
            </div>
            <div className="space-y-2">
              <p className="text-xs text-[#6B655E] tabular-nums">
                طلب رقم #{confirmedOrder.orderNumber} — جاري تجهيز الشحنة
              </p>
              <h3 className="font-display text-2xl font-bold text-[#171615]">
                شكراً لاختيارك حراير، {confirmedOrder.customerName}
              </h3>
              <p className="text-sm text-[#5C5852] leading-relaxed">
                تم استلام طلبك بنجاح وسيتم التواصل معك عبر الواتساب لتأكيد موعد التوصيل إلى{' '}
                {confirmedOrder.city}.
              </p>
            </div>

            <div className="w-full bg-[#EFECE6]/70 border border-[#E6E1D8] rounded-lg p-4 text-sm space-y-2.5 text-right">
              <div className="flex justify-between">
                <span className="text-[#5C5852]">عدد القطع</span>
                <span className="font-medium tabular-nums">{confirmedOrder.itemCount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5C5852]">طريقة الدفع</span>
                <span className="font-medium">
                  {confirmedOrder.paymentMethod === 'cod'
                    ? 'الدفع عند الاستلام'
                    : 'بطاقة مدى / ائتمان'}
                </span>
              </div>
              <div className="pt-2 border-t border-[#E6E1D8] flex justify-between font-semibold text-[#171615]">
                <span>الإجمالي النهائي</span>
                <span className="tabular-nums">{confirmedOrder.total.toLocaleString('en-US')} ر.س</span>
              </div>
            </div>

            <button
              type="button"
              onClick={resetAndClose}
              className="w-full bg-[#171615] text-[#FAF8F5] py-3 px-6 rounded-md text-sm font-medium hover:bg-[#2B2927] transition-colors cursor-pointer"
            >
              متابعة التسوق
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#EFECE6] flex items-center justify-center text-[#9A7B4F]">
              <ShoppingBag className="w-6 h-6" strokeWidth={1.5} />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-xl font-bold text-[#171615]">حقيبة التسوق فارغة</h3>
              <p className="text-sm text-[#5C5852]">
                استكشفي تشكيلة العبايات المصنوعة من الكريب الياباني والحرير الطبيعي.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 bg-[#171615] text-[#FAF8F5] px-6 py-2.5 rounded-md text-sm font-medium hover:bg-[#2B2927] transition-colors cursor-pointer"
            >
              تصفحي التشكيلة
            </button>
          </div>
        ) : step === 'cart' ? (
          <>
            {/* Free shipping indicator */}
            <div className="px-6 py-3.5 bg-[#EFECE6]/70 border-b border-[#E6E1D8] space-y-2">
              <p className="text-xs text-[#171615]">
                {qualifiesFreeShipping ? (
                  <span>حصلتِ على شحن مجاني سريع داخل المملكة والخليج.</span>
                ) : (
                  <span>
                    أضيفي بقيمة{' '}
                    <strong className="tabular-nums">
                      {remainingForFreeShipping.toLocaleString('en-US')} ر.س
                    </strong>{' '}
                    للحصول على شحن مجاني.
                  </span>
                )}
              </p>
              <div className="h-1 w-full bg-[#E6E1D8] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#9A7B4F] transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {/* Itemized Cart List */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E6E1D8]">
              {items.map((item) => (
                <div key={item.key} className="py-4 flex gap-4">
                  <div className="w-20 aspect-[3/4] bg-[#EFECE6] rounded-md overflow-hidden shrink-0">
                    <ResilientImage
                      src={item.product.image}
                      alt={item.product.name}
                      title={item.product.name}
                      className="w-full h-full object-cover object-top"
                      containerClassName="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold text-[#171615] leading-snug">
                          {item.product.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          className="text-[#8A847C] hover:text-[#171615] p-1 cursor-pointer"
                          aria-label={`إزالة ${item.product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#6B655E]">
                        المقاس: <span className="tabular-nums">{item.size}</span>
                        <span className="mx-1.5" aria-hidden="true">
                          ·
                        </span>
                        {item.color}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#9A7B4F]">تشمل طرحة متناسقة مجاناً</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E6E1D8] rounded-md bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          className="w-8 h-8 flex items-center justify-center text-[#5C5852] hover:text-[#171615] cursor-pointer"
                          aria-label="إنقاص الكمية"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          className="w-8 h-8 flex items-center justify-center text-[#5C5852] hover:text-[#171615] cursor-pointer"
                          aria-label="زيادة الكمية"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#171615] tabular-nums">
                        {(item.product.price * item.quantity).toLocaleString('en-US')} ر.س
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer Summary */}
            <div className="p-6 border-t border-[#E6E1D8] bg-[#FAF8F5] space-y-4">
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-[#5C5852]">
                  <span>المجموع الفرعي</span>
                  <span className="tabular-nums">{subtotal.toLocaleString('en-US')} ر.س</span>
                </div>
                <div className="flex justify-between text-[#5C5852]">
                  <span>التوصيل</span>
                  <span className="tabular-nums">
                    {shippingCost === 0 ? 'مجاني' : `${shippingCost} ر.س`}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#E6E1D8] flex justify-between font-semibold text-base text-[#171615]">
                  <span>الإجمالي</span>
                  <span className="tabular-nums">{total.toLocaleString('en-US')} ر.س</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full bg-[#171615] text-[#FAF8F5] py-3.5 px-6 rounded-md text-sm font-medium hover:bg-[#2B2927] transition-colors cursor-pointer"
              >
                متابعة لإتمام الطلب
              </button>
            </div>
          </>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-y-auto">
            <div className="flex-1 p-6 space-y-5">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-[#171615]">بيانات التوصيل</h3>

                <div>
                  <label htmlFor="checkout-name" className="block text-xs text-[#5C5852] mb-1.5">
                    الاسم الكامل
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="نورة العبدالله"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-phone" className="block text-xs text-[#5C5852] mb-1.5">
                      رقم الجوال
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      required
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E1D8] rounded-md text-right focus:outline-none focus:border-[#171615]"
                    />
                  </div>

                  <div>
                    <label htmlFor="checkout-city" className="block text-xs text-[#5C5852] mb-1.5">
                      المدينة
                    </label>
                    <select
                      id="checkout-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                    >
                      <option value="الرياض">الرياض</option>
                      <option value="جدة">جدة</option>
                      <option value="الخبر والدمام">الخبر والدمام</option>
                      <option value="دبي">دبي</option>
                      <option value="أبوظبي">أبوظبي</option>
                      <option value="الكويت">الكويت</option>
                      <option value="الدوحة">الدوحة</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-address" className="block text-xs text-[#5C5852] mb-1.5">
                    الحي والشارع التفصيلي
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="حي الملقا، شارع أنس بن مالك"
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                  />
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#E6E1D8]">
                <h3 className="text-sm font-semibold text-[#171615]">طريقة الدفع</h3>
                <div className="grid grid-cols-1 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3.5 rounded-md border text-right transition-colors cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-[#171615] bg-[#EFECE6]/70'
                        : 'border-[#E6E1D8] bg-white hover:border-[#9A7B4F]'
                    }`}
                  >
                    <div className="text-sm font-medium text-[#171615]">الدفع عند الاستلام (COD)</div>
                    <div className="text-xs text-[#6B655E] mt-0.5">
                      ادفعي نقداً أو عبر الشبكة لمندوب التوصيل بدون رسوم إضافية
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3.5 rounded-md border text-right transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#171615] bg-[#EFECE6]/70'
                        : 'border-[#E6E1D8] bg-white hover:border-[#9A7B4F]'
                    }`}
                  >
                    <div className="text-sm font-medium text-[#171615]">بطاقة مدى / فيزا / ماستركارد</div>
                    <div className="text-xs text-[#6B655E] mt-0.5">
                      دفع إلكتروني آمن ومشفر فور تأكيد الطلب
                    </div>
                  </button>
                </div>
              </div>

              {formError && (
                <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 p-3 rounded-md">
                  {formError}
                </p>
              )}
            </div>

            <div className="p-6 border-t border-[#E6E1D8] bg-[#FAF8F5] space-y-3">
              <div className="flex justify-between text-sm font-semibold text-[#171615]">
                <span>المبلغ المطلوب</span>
                <span className="tabular-nums">{total.toLocaleString('en-US')} ر.س</span>
              </div>
              <button
                type="submit"
                className="w-full bg-[#171615] text-[#FAF8F5] py-3.5 px-6 rounded-md text-sm font-medium hover:bg-[#2B2927] transition-colors cursor-pointer"
              >
                تأكيد الطلب الآن
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
