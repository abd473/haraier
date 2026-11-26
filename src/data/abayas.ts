export type AbayaCategory = 'all' | 'daily' | 'evening' | 'silk';

export interface ColorOption {
  name: string;
  hex: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  sizePurchased: string;
  comment: string;
}

export interface AbayaProduct {
  id: string;
  name: string;
  subtitle: string;
  category: Exclude<AbayaCategory, 'all'>;
  categoryLabel: string;
  fabric: string;
  price: number;
  image: string;
  cut: string;
  note?: string;
  description: string;
  details: string[];
  colors: ColorOption[];
  sizes: string[];
  includesSheila: boolean;
  isFeatured?: boolean;
  reviews: ProductReview[];
}

export const HERO_IMAGE = '/src/assets/images/hero_harayer_abaya_1795688693576.jpg';
export const CRAFT_IMAGE = '/src/assets/images/craft_silk_fabric_1795688697525.jpg';

export const ABAYA_PRODUCTS: AbayaProduct[] = [
  {
    id: 'harayer-najd-silk',
    name: 'عباية نجد بالحرير المثنى',
    subtitle: 'أكمام بليسيه يدوية',
    category: 'silk',
    categoryLabel: 'حرير وكريب',
    fabric: 'حرير طبيعي مطفي',
    price: 980,
    image: '/src/assets/images/abaya_obsidian_silk_1795688694239.jpg',
    cut: 'قصة كلوش انسيابية',
    note: 'إصدار محدود',
    description:
      'عباية سوداء فاحمة من الحرير الطبيعي المطفي تتميز بأكمام مثنية يدوياً بدقة عالية تمنحك حضوراً راقياً في المناسبات الرسمية والاجتماعات الخاصة.',
    details: [
      'حرير طبيعي ياباني ناعم الملمس ومقاوم للتجعد',
      'أكمام بليسيه منفذة يدوياً مع أزرار مغطاة بالحرير',
      'إغلاق أمامي مخفي بطقطق معدني ياباني',
      'تشمل طرحة شيفون حرير متناسقة مجاناً',
    ],
    colors: [
      { name: 'أسود ملكي', hex: '#171615' },
      { name: 'كحلي ليلي', hex: '#1F2937' },
    ],
    sizes: ['50', '52', '54', '56', '58', '60'],
    includesSheila: true,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-101',
        author: 'نورة القحطاني',
        city: 'الرياض',
        rating: 5,
        date: '14 نوفمبر 2026',
        sizePurchased: '54',
        comment: 'خامة الحرير فاخرة جداً وثقيلة بالانسدال بدون ما تتجعد، وأكمام البليسيه أعطتها فخامة هادئة للمناسبات.',
      },
      {
        id: 'rev-102',
        author: 'لمى العتيبي',
        city: 'جدة',
        rating: 5,
        date: '2 نوفمبر 2026',
        sizePurchased: '56',
        comment: 'سواد القماش عميق وراقي والتفصيل نظيف من الداخل والخارج. مقاس 56 طلع مضبوط تماماً.',
      },
    ],
  },
  {
    id: 'harayer-ramal-linen',
    name: 'عباية رمال باللينن والقطن',
    subtitle: 'تفصيل نهاري مريح',
    category: 'daily',
    categoryLabel: 'عبايات يومية',
    fabric: 'لينن وكتان طبيعي',
    price: 690,
    image: '/src/assets/images/abaya_sand_linen_1795688693838.jpg',
    cut: 'قصة مستقيمة مفتوحة',
    description:
      'تصميم نهاري خفيف بلون رملي دافئ يجمع بين تهوية الكتان الطبيعي ونعومة الحرير، مثالية للإطلالات الصباحية والسفر والأجواء الدافئة.',
    details: [
      'مزيج 70% لينن طبيعي و30% حرير بارد',
      'ياقة كلاسيكية ناعمة مع جيوب جانبية مخفية',
      'خياطة مزدوجة تضمن ثبات القصة بعد الغسيل',
      'تشمل طرحة بلون متطابق مجاناً',
    ],
    colors: [
      { name: 'رملي دافئ', hex: '#C8B9A6' },
      { name: 'عاجي طبيعي', hex: '#E5DEC9' },
      { name: 'أسود فاحم', hex: '#171615' },
    ],
    sizes: ['50', '52', '54', '56', '58', '60'],
    includesSheila: true,
    reviews: [
      {
        id: 'rev-201',
        author: 'سارة الدوسري',
        city: 'الخبر',
        rating: 5,
        date: '18 نوفمبر 2026',
        sizePurchased: '52',
        comment: 'أخف عباية صيفية عندي، اللون الرملي طبيعي وبارد جداً في الصباح والدوام.',
      },
      {
        id: 'rev-202',
        author: 'ريم الحربي',
        city: 'الرياض',
        rating: 4,
        date: '5 نوفمبر 2026',
        sizePurchased: '54',
        comment: 'مريحة وعملية جداً للسفر، والطرحة المرفقة نفس الدرجة بالضبط.',
      },
    ],
  },
  {
    id: 'harayer-layali-embroidery',
    name: 'عباية ليالي بالتطريز البرونزي',
    subtitle: 'تطريز يدوي فاخر',
    category: 'evening',
    categoryLabel: 'سهرة ومناسبات',
    fabric: 'كريب ياباني فاخر',
    price: 1240,
    image: '/src/assets/images/abaya_midnight_velvet_1795688694170.jpg',
    cut: 'قصة A-Line متوازنة',
    note: 'الأكثر طلباً',
    description:
      'قطعة سهرة استثنائية تزدان بتطريز نباتي متقن بخيوط الحرير والبرونز المعتق على الياقة والأكمام، صُممت لتعكس الفخامة الهادئة في المناسبات الكبرى.',
    details: [
      'كريب ياباني فاخر عالي الكثافة بانسدال ثقيل',
      'تطريز يدوي بخيوط معدنية ناعمة لا تسبب حساسية',
      'بطانة داخلية خفيفة عند الأكمام لثبات الشكل',
      'تشمل طرحة بطرف مطرز مطابق مجاناً',
    ],
    colors: [
      { name: 'أسود فحمي', hex: '#1C1D1E' },
      { name: 'عنابي داكن', hex: '#4A2026' },
    ],
    sizes: ['52', '54', '56', '58', '60'],
    includesSheila: true,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-301',
        author: 'العنود آل ثاني',
        city: 'الدوحة',
        rating: 5,
        date: '20 نوفمبر 2026',
        sizePurchased: '56',
        comment: 'التطريز البرونزي على الطبيعة أجمل بكثير من الصور، هادئ ومتقن ويناسب الزيارات الرسمية.',
      },
      {
        id: 'rev-302',
        author: 'مها السبيعي',
        city: 'الرياض',
        rating: 5,
        date: '9 نوفمبر 2026',
        sizePurchased: '54',
        comment: 'الكريب الياباني ثقيل ومرتب في اللبس، وصلتني بتغليف فاخر خلال يومين.',
      },
      {
        id: 'rev-303',
        author: 'دانة الماجد',
        city: 'دبي',
        rating: 5,
        date: '28 أكتوبر 2026',
        sizePurchased: '58',
        comment: 'قطعة مميزة فعلاً في خزانتي، التطريز ناعم وما يعلق بالملابس.',
      },
    ],
  },
  {
    id: 'harayer-lulu-organza',
    name: 'عباية لؤلؤ بالأورجانزا الحريرية',
    subtitle: 'طبقات حريرية متدرجة',
    category: 'evening',
    categoryLabel: 'سهرة ومناسبات',
    fabric: 'أورجانزا حرير طبيعي',
    price: 1150,
    image: '/src/assets/images/abaya_pearl_organza_1795688694584.jpg',
    cut: 'قصة طبقات انسيابية',
    description:
      'إطلالة احتفالية ناعمة بطبقات من الأورجانزا الحريرية بدرجة الشامبين الدافئ، تنساب برقة مع كل خطوة وتمنحك إشراقة أنثوية متفردة.',
    details: [
      'أورجانزا حرير 100% مبطنة بكريب حرير خفيف',
      'حواف مبرومة يدوياً (Hand-rolled hems)',
      'حزام داخلي اختياري لضبط المقاس حسب الرغبة',
      'تشمل طرحة حرير شامبين مجاناً',
    ],
    colors: [
      { name: 'شامبين لؤلؤي', hex: '#C7B6A2' },
      { name: 'رمادي دخاني', hex: '#7D7A75' },
    ],
    sizes: ['50', '52', '54', '56', '58'],
    includesSheila: true,
    reviews: [
      {
        id: 'rev-401',
        author: 'غادة المنصور',
        city: 'جدة',
        rating: 5,
        date: '11 نوفمبر 2026',
        sizePurchased: '54',
        comment: 'طبقات الأورجانزا تتحرك بانسيابية ناعمة واللون الشامبين يبرز تحت الإضاءة المسائية.',
      },
    ],
  },
  {
    id: 'harayer-bisht-nada',
    name: 'عباية بشت ندى الكلاسيكية',
    subtitle: 'اتساع مريح وأناقة خالدة',
    category: 'daily',
    categoryLabel: 'عبايات يومية',
    fabric: 'كريب ندى ياباني',
    price: 740,
    image: '/src/assets/images/abaya_olive_crepe_1795688695047.jpg',
    cut: 'قصة بشت واسعة',
    description:
      'عباية بشت عملية بقصة واسعة ومريحة من قماش كريب ندى الياباني المعروف ببرودته وسواد لونه العميق أو درجته الزيتونية الهادئة.',
    details: [
      'قماش ندى كوري/ياباني أصلي بارد على البشرة',
      'أكمام ضيقة عند المعصم لثبات أنيق أثناء الحركة',
      'مقاومة عالية للوبر والانكماش مع الاستخدام اليومي',
      'تشمل طرحة متناسقة مجاناً',
    ],
    colors: [
      { name: 'زيتوني داكن', hex: '#3B3F36' },
      { name: 'أسود كلاسيك', hex: '#171615' },
    ],
    sizes: ['50', '52', '54', '56', '58', '60'],
    includesSheila: true,
    reviews: [
      {
        id: 'rev-501',
        author: 'أمل الشهري',
        city: 'الدمام',
        rating: 5,
        date: '15 نوفمبر 2026',
        sizePurchased: '56',
        comment: 'الدرجة الزيتونية مختلفة وراقية جداً، وقصة البشت واسعة ومريحة للاستخدام اليومي.',
      },
      {
        id: 'rev-502',
        author: 'هند الغامدي',
        city: 'الرياض',
        rating: 4,
        date: '1 نوفمبر 2026',
        sizePurchased: '52',
        comment: 'قماش كريب ندى بارد وما يمسك الوبر نهائياً، أنصح فيها وبشدة.',
      },
    ],
  },
  {
    id: 'harayer-reem-piping',
    name: 'عباية ريم بتحديد البرونز',
    subtitle: 'خطوط معمارية دقيقة',
    category: 'silk',
    categoryLabel: 'حرير وكريب',
    fabric: 'كريب حرير ياباني',
    price: 890,
    image: '/src/assets/images/hero_harayer_abaya_1795688693576.jpg',
    cut: 'قصة نص كلوش',
    note: 'تشكيلة الموسم',
    description:
      'قطعة التوقيع الرئيسية في تشكيلة حراير، مصممة بخطوط طولية رفيعة من الحرير البرونزي تحدد القامة وتمنحها طولاً وانسيابية لافتة.',
    details: [
      'كريب حرير فاخر بملمس ناعم غير شفاف',
      'تحديد يدوي (Piping) من الساتان البرونزي',
      'تناسب الإطلالات المسائية والعملية الراقية',
      'تشمل طرحة سوداء محددة بالبرونز مجاناً',
    ],
    colors: [
      { name: 'أسود بتحديد برونزي', hex: '#171615' },
      { name: 'بني إسبريسو', hex: '#382B24' },
    ],
    sizes: ['50', '52', '54', '56', '58', '60'],
    includesSheila: true,
    isFeatured: true,
    reviews: [
      {
        id: 'rev-601',
        author: 'لطيفة الفهد',
        city: 'الكويت',
        rating: 5,
        date: '19 نوفمبر 2026',
        sizePurchased: '54',
        comment: 'تحديد البرونز يعطي طول وأناقة للقامة، قماش الكريب حرير عملي وفخم بنفس الوقت.',
      },
      {
        id: 'rev-602',
        author: 'جواهر الرشيد',
        city: 'الرياض',
        rating: 5,
        date: '7 نوفمبر 2026',
        sizePurchased: '56',
        comment: 'استخدمت حاسبة المقاس بالموقع وطلع مقاس 56 مثالي مع الكعب.',
      },
    ],
  },
];

export const CATEGORY_FILTERS: { id: AbayaCategory; label: string }[] = [
  { id: 'all', label: 'جميع التصاميم' },
  { id: 'daily', label: 'عبايات يومية' },
  { id: 'evening', label: 'سهرة ومناسبات' },
  { id: 'silk', label: 'حرير وكريب' },
];
