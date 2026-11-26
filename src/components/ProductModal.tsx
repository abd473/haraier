import { Check, Heart, Ruler, Star, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { AbayaProduct, ProductReview } from '../data/abayas';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: AbayaProduct | null;
  reviews: ProductReview[];
  isWishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onClose: () => void;
  onAddToCart: (product: AbayaProduct, size: string, colorName: string) => void;
  onAddReview: (
    productId: string,
    review: Omit<ProductReview, 'id' | 'date'>
  ) => void;
}

function formatReviewCountLabel(count: number): string {
  if (count === 0) return 'لا توجد تقييمات بعد';
  if (count === 1) return 'تقييم واحد';
  if (count === 2) return 'تقييمان';
  if (count <= 10) return `${count} تقييمات`;
  return `${count} تقييماً`;
}

export function ProductModal({
  product,
  reviews,
  isWishlisted,
  onToggleWishlist,
  onClose,
  onAddToCart,
  onAddReview,
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState<string>('54');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [justAdded, setJustAdded] = useState(false);

  // Review form state
  const [rating, setRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [authorName, setAuthorName] = useState('');
  const [authorCity, setAuthorCity] = useState('الرياض');
  const [reviewSize, setReviewSize] = useState('54');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewError, setReviewError] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const reviewsSectionRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (product) {
      const defaultSize = product.sizes.includes('54') ? '54' : product.sizes[0];
      setSelectedSize(defaultSize);
      setReviewSize(defaultSize);
      setSelectedColor(product.colors[0]?.name || '');
      setJustAdded(false);
      setRating(5);
      setHoverRating(0);
      setAuthorName('');
      setAuthorCity('الرياض');
      setReviewComment('');
      setReviewError('');
      setReviewSubmitted(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const reviewCount = reviews.length;
  const averageRating =
    reviewCount > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount).toFixed(1)
      : '0.0';

  const handleAdd = () => {
    onAddToCart(product, selectedSize, selectedColor);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  const scrollToReviews = () => {
    reviewsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !reviewComment.trim()) {
      setReviewError('يرجى كتابة اسمك ورأيك في العباية قبل النشر.');
      return;
    }
    setReviewError('');
    onAddReview(product.id, {
      author: authorName.trim(),
      city: authorCity.trim() || 'الرياض',
      rating,
      sizePurchased: reviewSize,
      comment: reviewComment.trim(),
    });
    setAuthorName('');
    setReviewComment('');
    setRating(5);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 3000);
  };

  const activeStarValue = hoverRating || rating;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF8F5] border border-[#E6E1D8] rounded-xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="sticky top-4 left-4 float-left ml-4 mt-4 z-20 w-10 h-10 flex items-center justify-center bg-[#FAF8F5]/95 border border-[#E6E1D8] rounded-md text-[#171615] hover:bg-[#EFECE6] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B4F]"
          aria-label="إغلاق نافذة المنتج"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Split: Imagery & Contiguous Purchase Module */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-6 bg-[#EFECE6]">
            <div className="aspect-[3/4] w-full h-full">
              <ResilientImage
                src={product.image}
                alt={product.name}
                title={product.name}
                className="w-full h-full object-cover object-top"
                containerClassName="w-full h-full"
              />
            </div>
          </div>

          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              {/* Quiet unboxed metadata */}
              <div className="flex items-center gap-2 text-xs text-[#6B655E]">
                <span>{product.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{product.fabric}</span>
                <span aria-hidden="true">·</span>
                <span>{product.cut}</span>
              </div>

              <div>
                <h2
                  id="product-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#171615] leading-snug text-balance"
                >
                  {product.name}
                </h2>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xl font-semibold text-[#171615] tabular-nums">
                    {product.price.toLocaleString('en-US')} ر.س
                  </p>

                  {/* Live Rating & Review Counter Trigger */}
                  <button
                    type="button"
                    onClick={scrollToReviews}
                    className="inline-flex items-center gap-1.5 text-xs text-[#4A4640] hover:text-[#171615] transition-colors cursor-pointer"
                  >
                    <Star
                      className="w-3.5 h-3.5 text-[#9A7B4F]"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                    <span className="font-semibold text-[#171615] tabular-nums">
                      {reviewCount > 0 ? averageRating : '—'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="underline underline-offset-4 tabular-nums">
                      {formatReviewCountLabel(reviewCount)} ({reviewCount})
                    </span>
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#4A4640]">{product.description}</p>

              {/* Color Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#171615]">اللون: {selectedColor}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'border-[#171615] bg-[#EFECE6] text-[#171615] font-medium'
                            : 'border-[#E6E1D8] text-[#5C5852] hover:border-[#9A7B4F]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Size Selector */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#171615]">المقاس (الطول بالإنش)</span>
                  <a
                    href="#size-guide"
                    onClick={onClose}
                    className="inline-flex items-center gap-1 text-[#9A7B4F] hover:text-[#171615] transition-colors"
                  >
                    <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>دليل القياس</span>
                  </a>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`py-2.5 text-sm tabular-nums rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#171615] text-[#FAF8F5] border-[#171615] font-medium'
                            : 'bg-transparent text-[#171615] border-[#E6E1D8] hover:border-[#171615]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Craftsmanship Details */}
              <div className="pt-3 border-t border-[#E6E1D8]">
                <h3 className="text-xs font-semibold text-[#171615] mb-2">تفاصيل القطعة والعناية</h3>
                <ul className="space-y-1.5 text-xs text-[#5C5852]">
                  {product.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2">
                      <span className="text-[#9A7B4F] mt-0.5" aria-hidden="true">
                        —
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="pt-4 border-t border-[#E6E1D8] flex items-center gap-3">
              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 inline-flex items-center justify-center gap-2 bg-[#171615] text-[#FAF8F5] px-6 py-3.5 text-sm font-medium rounded-md hover:bg-[#2B2927] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B4F]"
              >
                {justAdded ? (
                  <>
                    <Check className="w-4 h-4 text-[#D8C3A5]" aria-hidden="true" />
                    <span>تمت الإضافة إلى الحقيبة</span>
                  </>
                ) : (
                  <span>أضيفي إلى الحقيبة — {product.price.toLocaleString('en-US')} ر.س</span>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                className={`w-12 h-12 flex items-center justify-center rounded-md border transition-colors cursor-pointer shrink-0 ${
                  isWishlisted
                    ? 'border-[#9A7B4F] bg-[#9A7B4F]/10 text-[#9A7B4F]'
                    : 'border-[#E6E1D8] text-[#5C5852] hover:border-[#171615] hover:text-[#171615]'
                }`}
                aria-label={isWishlisted ? 'إزالة من المفضلة' : 'إضافة إلى المفضلة'}
              >
                <Heart
                  className="w-5 h-5"
                  fill={isWishlisted ? 'currentColor' : 'none'}
                  strokeWidth={1.75}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <div
          ref={reviewsSectionRef}
          id="product-modal-reviews"
          className="border-t border-[#E6E1D8] p-6 sm:p-8 space-y-6 bg-[#FAF8F5]"
        >
          {/* Reviews Header & Counter */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E6E1D8]">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <h3 className="font-display text-2xl font-bold text-[#171615]">تقييمات العميلات</h3>
                <span
                  className="text-sm font-semibold text-[#9A7B4F] tabular-nums"
                  aria-label={`عدد التقييمات: ${reviewCount}`}
                >
                  ({reviewCount})
                </span>
              </div>
              <p className="text-xs text-[#5C5852]">
                تجارب موثوقة من عميلات دار حراير حول القصة وخامة القماش
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1" aria-label={`التقييم العام ${averageRating} من 5`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-4 h-4 ${
                      star <= Math.round(Number(averageRating))
                        ? 'text-[#9A7B4F]'
                        : 'text-[#DED8CE]'
                    }`}
                    fill="currentColor"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="text-base font-semibold text-[#171615] tabular-nums">
                {reviewCount > 0 ? `${averageRating} / 5` : '0 / 5'}
              </span>
              <span className="text-xs text-[#6B655E] tabular-nums">
                · {formatReviewCountLabel(reviewCount)}
              </span>
            </div>
          </div>

          {/* Reviews Grid: List (7 cols) + Add Review Form (5 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Existing Reviews List */}
            <div className="md:col-span-7">
              {reviews.length === 0 ? (
                <div className="py-8 text-center bg-[#EFECE6]/50 border border-[#E6E1D8] rounded-lg px-4">
                  <p className="text-sm text-[#4A4640]">
                    لا توجد تقييمات لهذه القطعة حتى الآن. كوني أول من يشارك تجربته.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#E6E1D8]">
                  {reviews.map((review) => (
                    <article key={review.id} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-0.5" aria-label={`تقييم ${review.rating} من 5`}>
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`w-3.5 h-3.5 ${
                                star <= review.rating ? 'text-[#9A7B4F]' : 'text-[#DED8CE]'
                              }`}
                              fill="currentColor"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <span className="text-xs text-[#6B655E] tabular-nums">{review.date}</span>
                      </div>

                      <p className="text-sm text-[#2B2927] leading-relaxed">{review.comment}</p>

                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#6B655E]">
                        <span className="font-medium text-[#171615]">{review.author}</span>
                        <span aria-hidden="true">·</span>
                        <span>{review.city}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">المقاس {review.sizePurchased}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Interactive Star Review Form */}
            <form
              onSubmit={handleReviewSubmit}
              className="md:col-span-5 bg-[#EFECE6]/70 border border-[#E6E1D8] rounded-lg p-5 space-y-4"
            >
              <div className="space-y-1">
                <h4 className="text-sm font-semibold text-[#171615]">أضيفي تقييمك</h4>
                <p className="text-xs text-[#5C5852]">شاركي رأيك في القماش والمقاس</p>
              </div>

              {/* Star Selector */}
              <div className="space-y-1.5">
                <span className="block text-xs font-medium text-[#171615]">
                  التقييم بالنجوم (<span className="tabular-nums">{activeStarValue}</span> من 5)
                </span>
                <div
                  className="inline-flex items-center gap-1.5"
                  onMouseLeave={() => setHoverRating(0)}
                >
                  {[1, 2, 3, 4, 5].map((star) => {
                    const filled = star <= activeStarValue;
                    return (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        aria-label={`تقييم ${star} من 5 نجوم`}
                        className="p-1 rounded transition-transform duration-150 hover:scale-110 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B4F]"
                      >
                        <Star
                          className={`w-5 h-5 ${filled ? 'text-[#9A7B4F]' : 'text-[#C8C1B6]'}`}
                          fill={filled ? 'currentColor' : 'none'}
                          strokeWidth={1.75}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label htmlFor="review-author" className="block text-xs text-[#5C5852] mb-1">
                  الاسم
                </label>
                <input
                  id="review-author"
                  type="text"
                  required
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="مثال: سارة العبدالله"
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="review-city" className="block text-xs text-[#5C5852] mb-1">
                    المدينة
                  </label>
                  <input
                    id="review-city"
                    type="text"
                    value={authorCity}
                    onChange={(e) => setAuthorCity(e.target.value)}
                    placeholder="الرياض"
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md focus:outline-none focus:border-[#171615]"
                  />
                </div>

                <div>
                  <label htmlFor="review-size" className="block text-xs text-[#5C5852] mb-1">
                    المقاس المختار
                  </label>
                  <select
                    id="review-size"
                    value={reviewSize}
                    onChange={(e) => setReviewSize(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md tabular-nums focus:outline-none focus:border-[#171615]"
                  >
                    {product.sizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="review-comment" className="block text-xs text-[#5C5852] mb-1">
                  رأيك في العباية
                </label>
                <textarea
                  id="review-comment"
                  rows={3}
                  required
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="اكتبي تجربتك مع الخامة والتفصيل..."
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E6E1D8] rounded-md resize-none focus:outline-none focus:border-[#171615]"
                />
              </div>

              {reviewError && (
                <p role="alert" className="text-xs text-red-700">
                  {reviewError}
                </p>
              )}

              {reviewSubmitted && (
                <p role="status" className="text-xs font-medium text-[#171615]">
                  تم نشر تقييمك بنجاح، شكراً لمشاركتك.
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#171615] text-[#FAF8F5] py-2.5 px-4 rounded-md text-xs font-medium hover:bg-[#2B2927] transition-colors cursor-pointer"
              >
                نشر التقييم
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
