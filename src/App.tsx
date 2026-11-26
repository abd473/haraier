import { ArrowDownLeft, Heart, Search, SlidersHorizontal, Star, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ResilientImage } from './components/ResilientImage';
import { SizeGuideSection } from './components/SizeGuideSection';
import {
  ABAYA_PRODUCTS,
  CATEGORY_FILTERS,
  HERO_IMAGE,
  type AbayaCategory,
  type AbayaProduct,
  type ProductReview,
} from './data/abayas';

type SortOption = 'featured' | 'price-asc' | 'price-desc';

export default function App() {
  const [showPromo, setShowPromo] = useState(true);
  const [activeCategory, setActiveCategory] = useState<AbayaCategory | 'wishlist'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<AbayaProduct | null>(null);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [reviewsByProduct, setReviewsByProduct] = useState<Record<string, ProductReview[]>>(() =>
    Object.fromEntries(ABAYA_PRODUCTS.map((p) => [p.id, p.reviews]))
  );

  // Concierge form state
  const [conciergeEmail, setConciergeEmail] = useState('');
  const [conciergeNote, setConciergeNote] = useState('');
  const [conciergeSent, setConciergeSent] = useState(false);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const filteredProducts = useMemo(() => {
    let list = ABAYA_PRODUCTS.filter((item) => {
      if (activeCategory === 'wishlist') {
        if (!wishlistIds.includes(item.id)) return false;
      } else if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.trim().toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.fabric.toLowerCase().includes(q) ||
          item.categoryLabel.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q)
        );
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy, wishlistIds]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      showToast(exists ? 'تمت إزالة القطعة من المفضلة' : 'تمت إضافة القطعة إلى المفضلة');
      return next;
    });
  };

  const handleAddToCart = (product: AbayaProduct, size: string, colorName: string) => {
    const key = `${product.id}-${size}-${colorName}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, product, size, color: colorName, quantity: 1 }];
    });
    showToast(`أضيفت "${product.name}" إلى حقيبة التسوق`);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleConciergeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!conciergeEmail.trim()) return;
    setConciergeSent(true);
    setConciergeEmail('');
    setConciergeNote('');
  };

  const handleAddReview = (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date'>
  ) => {
    const newReview: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('ar-SA', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };
    setReviewsByProduct((prev) => ({
      ...prev,
      [productId]: [newReview, ...(prev[productId] || [])],
    }));
    showToast('شكراً لك، تمت إضافة تقييمك بنجاح');
  };

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#171615]">
      {/* Slim Dismissible Top Announcement */}
      {showPromo && (
        <div className="bg-[#171615] text-[#FAF8F5] text-xs px-4 py-2 flex items-center justify-center relative">
          <p className="text-center leading-tight">
            شحن مجاني للطلبات فوق <span className="tabular-nums">750</span> ر.س · طرحة متناسقة مجانية مع كل عباية
          </p>
          <button
            type="button"
            onClick={() => setShowPromo(false)}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-1 text-[#A8A29A] hover:text-white cursor-pointer"
            aria-label="إغلاق الشريط الإعلاني"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Strict 3-Zone Top Bar */}
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        {/* Section 1: Storefront Hero */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 pb-12 md:pt-8 md:pb-16">
          <div className="relative rounded-xl overflow-hidden bg-[#EFECE6] aspect-[4/5] sm:aspect-[16/9] max-h-[640px] w-full">
            <ResilientImage
              src={HERO_IMAGE}
              alt="تشكيلة حراير للعبايات الفاخرة"
              title="دار حراير"
              className="w-full h-full object-cover object-center"
              containerClassName="w-full h-full"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 md:p-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-xl space-y-3">
                <p className="text-xs sm:text-sm text-[#D8C3A5] font-medium">
                  مجموعة الموسم الجديد · تفصيل يدوي في الرياض ودبي
                </p>
                <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight text-balance">
                  فخامة الحرير وانسيابية الكريب الياباني
                </h1>
                <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-lg">
                  عبايات صُممت بروح معمارية هادئة لتمنحك حضوراً واثقاً من ساعات النهار وحتى
                  أمسياتك الخاصة.
                </p>
              </div>

              <a
                href="#collection"
                className="inline-flex items-center justify-center gap-2 bg-[#FAF8F5] text-[#171615] px-6 py-3.5 text-sm font-semibold rounded-md hover:bg-[#EFECE6] transition-colors duration-200 whitespace-nowrap shrink-0 self-start md:self-auto"
              >
                <span>تصفحي التشكيلة</span>
                <ArrowDownLeft className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: Featured Collection & Catalog */}
        <section id="collection" className="max-w-7xl mx-auto px-4 sm:px-8 py-10 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#E6E1D8]">
            <div className="space-y-1.5">
              <p className="text-xs font-medium text-[#9A7B4F]">التشكيلة المختارة</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#171615]">
                إبداعات دار حراير
              </h2>
            </div>

            <p className="text-xs sm:text-sm text-[#5C5852] tabular-nums">
              عرض {filteredProducts.length} من أصل {ABAYA_PRODUCTS.length} تصاميم
            </p>
          </div>

          {/* Interactive Filter & Search Toolbar */}
          <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Category Segmented Controls */}
            <div
              role="tablist"
              aria-label="تصنيفات العبايات"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFECE6] rounded-lg self-start"
            >
              {CATEGORY_FILTERS.map((cat) => {
                const active = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#171615] shadow-xs'
                        : 'text-[#5C5852] hover:text-[#171615]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}

              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === 'wishlist'}
                onClick={() => setActiveCategory('wishlist')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeCategory === 'wishlist'
                    ? 'bg-white text-[#171615] shadow-xs'
                    : 'text-[#5C5852] hover:text-[#171615]'
                }`}
              >
                <Heart
                  className="w-3.5 h-3.5"
                  fill={wishlistIds.length > 0 ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>المفضلة</span>
                {wishlistIds.length > 0 && (
                  <span className="tabular-nums text-xs">({wishlistIds.length})</span>
                )}
              </button>
            </div>

            {/* Search & Sort Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#6B655E] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحثي باسم العباية أو القماش..."
                  aria-label="البحث في العبايات"
                  className="w-full sm:w-64 pr-9 pl-3 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md placeholder:text-[#8A847C] focus:outline-none focus:border-[#171615]"
                />
              </div>

              <div className="relative flex items-center">
                <SlidersHorizontal
                  className="w-4 h-4 text-[#6B655E] absolute right-3 pointer-events-none"
                  aria-hidden="true"
                />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  aria-label="ترتيب المنتجات"
                  className="w-full sm:w-auto pr-9 pl-4 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md text-[#171615] focus:outline-none focus:border-[#171615] cursor-pointer"
                >
                  <option value="featured">المختارة أولاً</option>
                  <option value="price-asc">السعر: من الأقل للأعلى</option>
                  <option value="price-desc">السعر: من الأعلى للأقل</option>
                </select>
              </div>
            </div>
          </div>

          {/* 3-Column Uniform Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-[#EFECE6]/50 border border-[#E6E1D8] rounded-lg space-y-3">
              <p className="font-display text-2xl font-bold text-[#171615]">
                لم يتم العثور على تصاميم مطابقة
              </p>
              <p className="text-sm text-[#5C5852]">
                {activeCategory === 'wishlist'
                  ? 'قائمة المفضلة فارغة حالياً. يمكنك حفظ العبايات المفضلة بالضغط على أيقونة القلب.'
                  : 'جربي البحث بكلمة أخرى أو تصفح جميع تصاميم حراير.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  setSearchQuery('');
                }}
                className="mt-2 bg-[#171615] text-[#FAF8F5] px-5 py-2.5 text-xs font-medium rounded-md hover:bg-[#2B2927] transition-colors cursor-pointer"
              >
                عرض جميع العبايات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredProducts.map((product) => {
                const wishlisted = wishlistIds.includes(product.id);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col bg-white border border-[#E6E1D8] rounded-lg overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {/* Card Media Frame (Consistent 3:4 aspect ratio) */}
                    <div className="relative aspect-[3/4] bg-[#EFECE6] overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="w-full h-full block text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B4F]"
                        aria-label={`عرض تفاصيل ${product.name}`}
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.name}
                          title={product.name}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                          containerClassName="w-full h-full"
                        />
                      </button>

                      {/* Wishlist Button */}
                      <button
                        type="button"
                        onClick={() => handleToggleWishlist(product.id)}
                        className={`absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                          wishlisted
                            ? 'bg-[#171615] border-[#171615] text-[#D8C3A5]'
                            : 'bg-[#FAF8F5]/90 border-[#E6E1D8] text-[#171615] hover:bg-white'
                        }`}
                        aria-label={wishlisted ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={wishlisted ? 'currentColor' : 'none'}
                          strokeWidth={1.75}
                        />
                      </button>
                    </div>

                    {/* Card Details (Strict identical field order across all cards) */}
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-1.5">
                        {/* Unboxed Metadata */}
                        <div className="flex items-center justify-between gap-2 text-xs text-[#6B655E]">
                          <div className="flex items-center gap-1.5 truncate">
                            <span>{product.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span>{product.fabric}</span>
                          </div>
                          {product.note && (
                            <span className="text-[#9A7B4F] font-medium whitespace-nowrap shrink-0">
                              {product.note}
                            </span>
                          )}
                        </div>

                        <h3 className="text-base font-semibold text-[#171615] leading-snug">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="hover:text-[#9A7B4F] transition-colors text-right cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs text-[#5C5852]">{product.subtitle}</p>
                          {(() => {
                            const productReviews = reviewsByProduct[product.id] || [];
                            const count = productReviews.length;
                            const avg =
                              count > 0
                                ? (
                                    productReviews.reduce((s, r) => s + r.rating, 0) / count
                                  ).toFixed(1)
                                : null;
                            return avg ? (
                              <button
                                type="button"
                                onClick={() => setSelectedProduct(product)}
                                className="inline-flex items-center gap-1 text-xs text-[#4A4640] hover:text-[#171615] tabular-nums shrink-0 cursor-pointer"
                                aria-label={`التقييم ${avg} من ${count} تقييمات`}
                              >
                                <Star
                                  className="w-3 h-3 text-[#9A7B4F]"
                                  fill="currentColor"
                                  aria-hidden="true"
                                />
                                <span className="font-medium text-[#171615]">{avg}</span>
                                <span className="text-[#6B655E]">({count})</span>
                              </button>
                            ) : null;
                          })()}
                        </div>
                      </div>

                      <div className="pt-3 border-t border-[#E6E1D8] flex items-center justify-between gap-3">
                        <span className="text-[15px] font-semibold text-[#171615] tabular-nums">
                          {product.price.toLocaleString('en-US')} ر.س
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="px-3 py-1.5 text-xs font-medium text-[#5C5852] hover:text-[#171615] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            التفاصيل
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleAddToCart(
                                product,
                                product.sizes.includes('54') ? '54' : product.sizes[0],
                                product.colors[0].name
                              )
                            }
                            className="bg-[#171615] text-[#FAF8F5] px-3.5 py-1.5 text-xs font-medium rounded-md hover:bg-[#2B2927] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            إضافة سريعة
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Section 3: Craftsmanship & Size Guide */}
        <SizeGuideSection />
      </main>

      {/* Section 4: Quiet Editorial Footer & Private Concierge */}
      <footer id="concierge" className="bg-[#EFECE6] border-t border-[#E6E1D8] pt-14 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DED8CE]">
            <div className="lg:col-span-5 space-y-3">
              <span className="font-display text-3xl font-bold text-[#171615] block">حراير</span>
              <p className="text-sm text-[#4A4640] leading-relaxed max-w-md">
                دار متخصصة في تصميم وحياكة العبايات الفاخرة من أرقى الأقمشة اليابانية والطبيعية.
                نقدم خدمة التفصيل الخاص والتوصيل السريع لكافة مدن المملكة والخليج.
              </p>
              <p className="text-xs text-[#6B655E] pt-1">
                بوتيكاتنا: الرياض (حي السفارات) · جدة (الخياط) · دبي (جميرا)
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <h3 className="text-sm font-semibold text-[#171615]">خدمة العميلات</h3>
              <ul className="space-y-2 text-sm text-[#5C5852]">
                <li>
                  <a href="#collection" className="hover:text-[#171615] transition-colors">
                    التشكيلة الكاملة
                  </a>
                </li>
                <li>
                  <a href="#size-guide" className="hover:text-[#171615] transition-colors">
                    حاسبة ودليل المقاسات
                  </a>
                </li>
                <li>
                  <a href="#craftsmanship" className="hover:text-[#171615] transition-colors">
                    الأقمشة والعناية بالحرير
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="hover:text-[#171615] transition-colors cursor-pointer"
                  >
                    مراجعة حقيبة التسوق
                  </button>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <h3 className="text-sm font-semibold text-[#171615]">استشارة تفصيل خاص</h3>
              {conciergeSent ? (
                <div className="bg-white border border-[#E6E1D8] rounded-md p-4 text-sm text-[#171615]">
                  تم استلام رسالتك بنجاح. ستتواصل معك مستشارة الأناقة في حراير خلال ساعات العمل.
                </div>
              ) : (
                <form onSubmit={handleConciergeSubmit} className="space-y-2.5">
                  <input
                    type="email"
                    required
                    value={conciergeEmail}
                    onChange={(e) => setConciergeEmail(e.target.value)}
                    placeholder="البريد الإلكتروني أو رقم الجوال"
                    aria-label="البريد الإلكتروني أو رقم الجوال للاستشارة"
                    className="w-full px-3.5 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={conciergeNote}
                      onChange={(e) => setConciergeNote(e.target.value)}
                      placeholder="تعديل طول أو استفسار عن قماش..."
                      aria-label="ملاحظات التفصيل الخاص"
                      className="flex-1 px-3.5 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                    />
                    <button
                      type="submit"
                      className="bg-[#171615] text-[#FAF8F5] px-4 py-2 text-xs font-medium rounded-md hover:bg-[#2B2927] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      إرسال
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#6B655E]">
            <p>© {new Date().getFullYear()} دار حراير للعبايات الفاخرة. جميع الحقوق محفوظة.</p>
            <p>الدفع عند الاستلام متاح في جميع مدن الخليج</p>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-50 bg-[#171615] text-[#FAF8F5] px-4 py-3 rounded-lg shadow-lg border border-[#2B2927] flex items-center gap-4 text-xs sm:text-sm"
        >
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="text-[#D8C3A5] hover:underline font-medium whitespace-nowrap shrink-0 cursor-pointer"
          >
            عرض الحقيبة
          </button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        reviews={selectedProduct ? reviewsByProduct[selectedProduct.id] || [] : []}
        isWishlisted={selectedProduct ? wishlistIds.includes(selectedProduct.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onAddReview={handleAddReview}
      />

      {/* Slide-Over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}
