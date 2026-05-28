# Syria Insight Map - خريطة السوريا الذكية

<div dir="rtl">

## 🌍 نظرة عامة

**Syria Insight Map** هو منصة رقمية متقدمة وتفاعلية مصممة لتوفير رؤى استراتيجية شاملة عن فرص الاستثمار والتنمية الاقتصادية في المحافظات السورية. يجمع الموقع بين تقنيات البيانات المتقدمة والذكاء الاصطناعي لتقديم تحليلات شاملة وأدوات مقارنة قوية.

## ✨ الميزات الرئيسية

### 📊 لوحة معلومات تفاعلية
- عرض مؤشرات الأداء الرئيسية (KPIs) في الوقت الفعلي
- رسوم بيانية ومخططات تفاعلية
- إحصائيات شاملة عن الاستثمارات والمشاريع

### 🗺️ خريطة سوريا التفاعلية
- خريطة تفاعلية مع طبقات حرارية متقدمة
- عرض معلومات المحافظات بشكل مرئي
- تصفية البيانات حسب المنطقة الجغرافية
- وسيط معلومات مخصص يعرض تفاصيل كل محافظة

### 🔍 أداة المقارنة المتقدمة
- مقارنة شاملة بين المحافظات المختلفة
- رسم بياني رادار للمقارنة البصرية
- مختارات ديناميكية للمحافظات

### 🎯 فرص الاستثمار
- قائمة شاملة بفرص الاستثمار المتاحة
- بطاقات تفصيلية لكل فرصة استثمارية
- نظام تصفية متقدم
- محاكي استثمار لحساب العوائد
- محاكي استثمار مع تحليلات مالية

### 👥 نظام المجتمع والمشاركة
- منتدى نقاش حول الفرص الاستثمارية
- نموذج إضافة فرص استثمارية جديدة
- نظام التصويت والتعليقات
- مركز الإشعارات

### 🎖️ نظام التحفيز
- نظام النقاط والمستويات
- جمع الأوسمة والإنجازات
- شاشة التقدم للمستخدم
- إشعارات الإنجازات

### 🤖 مساعد ذكي يعمل بالذكاء الاصطناعي
- مساعد ذكي قائم على OpenAI GPT
- وضع القصة التفاعلية
- اقتراحات محددة مسبقاً
- دعم الحوار ثنائي الاتجاه
- فقاعات الدردشة

### 📰 الأخبار والتحديثات
- أخبار محدثة عن الاستثمارات والفرص
- تصفية الأخبار حسب المحافظة

### 📊 التقارير والتحليلات
- تقارير شاملة عن الفرص الاستثمارية
- إمكانية التصدير بصيغ مختلفة
- بيانات وجداول تفصيلية

### 🤝 نظام الشركاء والمستثمرين
- قائمة الشركاء والمستثمرين
- تصفية حسب نوع الشريك (مستثمر، شركة، منظمة)
- معلومات التواصل الكاملة
- إمكانية الإعجاب والاهتمام

### 🌐 الترجمة والتوطين
- دعم العربية والإنجليزية
- واجهة ثنائية الاتجاه (RTL/LTR)
- كاشف لغة تلقائي

### 📱 الواجهة المستخدم الحديثة
- تصميم مستجيب على جميع الأجهزة
- مكونات UI قابلة لإعادة الاستخدام
- نظام ألوان متقدم مع Tailwind CSS
- رسوم متحركة سلسة مع Framer Motion

### 🔐 إدارة المستخدمين
- صفحة ملف المستخدم
- حفظ التفضيلات المحلية
- نظام البطاقة الشخصية
- إدارة المحفظة الاستثمارية

## 🏗️ البنية المعمارية

### المكونات الرئيسية

```
src/
├── components/          # المكونات المعاد استخدامها
│   ├── ai/             # مكونات الذكاء الاصطناعي
│   ├── community/      # مكونات المجتمع
│   ├── compare/        # أداة المقارنة
│   ├── dashboard/      # لوحة المعلومات
│   ├── gamification/   # نظام التحفيز
│   ├── governorate/    # مكونات المحافظة
│   ├── home/           # مكونات الصفحة الرئيسية
│   ├── layout/         # التخطيط الرئيسي
│   ├── map/            # مكونات الخريطة
│   ├── opportunities/  # الفرص الاستثمارية
│   ├── search/         # البحث والتصفية
│   └── ui/             # مكونات واجهة المستخدم
├── pages/              # صفحات التطبيق
├── hooks/              # Hooks مخصصة
├── utils/              # دوال مساعدة
├── store/              # إدارة الحالة (Zustand)
├── i18n/               # إعدادات الترجمة
├── styles/             # أنماط CSS عام
└── data/               # بيانات وهمية
```

## 🛠️ التقنيات المستخدمة

### Frontend Framework
- **React 18.3** - مكتبة بناء الواجهات
- **TypeScript** - لغة برمجة آمنة الأنواع
- **Vite** - بيئة تطوير ومجمع سريع

### UI & Styling
- **Tailwind CSS** - إطار عمل أنماط أداة-أولاً
- **Framer Motion** - مكتبة الرسوم المتحركة
- **Lucide React** - مجموعة الأيقونات

### المخططات والبيانات
- **Chart.js** - مكتبة الرسوم البيانية
- **React ChartJS 2** - تكامل React
- **Recharts** - مكتبة رسوم بيانية تفاعلية
- **Leaflet** - مكتبة الخرائط التفاعلية
- **React Leaflet** - تكامل React

### الخدمات الذكية
- **OpenAI API** - دعم الذكاء الاصطناعي
- **i18next** - إدارة الترجمة والتوطين
- **React Hook Form** - إدارة النماذج
- **Zod** - التحقق من صحة البيانات

### إدارة الحالة والتخزين
- **Zustand** - إدارة الحالة المركزية
- **LocalStorage** - تخزين البيانات محلياً
- **React Hot Toast** - إشعارات الرسائل

### الأدوات الإضافية
- **jsPDF** - تحويل إلى ملفات PDF
- **html2canvas** - تحويل HTML إلى صور
- **Canvas Confetti** - تأثيرات احتفالية
- **Date-fns** - معالجة التواريخ
- **XLSX** - معالجة جداول البيانات

### أدوات التطوير
- **ESLint** - فحص الأكواد
- **PostCSS** - معالج CSS متقدم
- **Autoprefixer** - إضافة بادئات CSS تلقائية

## 🚀 البدء السريع

### المتطلبات
- Node.js (الإصدار 18 أو أحدث)
- npm أو yarn

### التثبيت

```bash
# استنساخ المستودع
git clone [رابط المستودع]
cd syria-insight-map

# تثبيت المكتبات
npm install
# أو
yarn install
```

### متغيرات البيئة

أنشئ ملف `.env` في جذر المشروع:

```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_API_BASE_URL=your_api_base_url
```

### تشغيل المشروع في بيئة التطوير

```bash
npm run dev
# أو
yarn dev
```

سيتم فتح التطبيق تلقائياً في المتصفح على `http://localhost:5173`

### بناء الإصدار الإنتاجي

```bash
npm run build
# أو
yarn build
```

سيتم إنشاء الملفات المُحسَّنة في مجلد `dist/`

### معاينة الإنتاج محلياً

```bash
npm run preview
# أو
yarn preview
```

### فحص الأكواد

```bash
npm run lint
# أو
yarn lint
```

## 📄 وصف الصفحات الرئيسية

### 🏠 الصفحة الرئيسية (Home)
واجهة بطل جذابة تعرض ميزات الموقع الرئيسية مع مقدمة عن فرص الاستثمار في السوريا.

### 🎯 صفحة الفرص الاستثمارية (Opportunities)
قائمة شاملة بجميع فرص الاستثمار المتاحة مع تصفية متقدمة وبطاقات تفصيلية.

### 📊 صفحة المقارنة (Compare)
أداة متقدمة لمقارنة المحافظات مع رسم بياني رادار والمزيد من الإحصائيات.

### 🏛️ صفحة المحافظة (Governorate)
صفحة مخصصة لكل محافظة توضح الفرص والموارد والتحليلات SWOT والرؤى الذكية.

### 👤 صفحة الملف الشخصي (Profile)
إدارة بيانات المستخدم والمحفظة الاستثمارية والإعدادات الشخصية.

### 📋 صفحة التقارير (Reports)
تقارير شاملة قابلة للتصدير عن الفرص الاستثمارية والمحافظات.

### 🤝 صفحة الشركاء (Partners)
قائمة المستثمرين والشركات والمنظمات الشريكة مع معلومات التواصل الكاملة.

### 📰 صفحة الأخبار (News)
أخبار محدثة عن فرص الاستثمار والتطورات الاقتصادية.

### 💬 صفحة المنتدى (Forum)
منتدى نقاش تفاعلي للمستثمرين والشركاء.

### 📺 صفحة البث المباشر (Live Streams)
جلسات البث المباشر والندوات الاستثمارية.

### 🎮 صفحة المكافآت (Loyalty)
برنامج المكافآت والنقاط والأوسمة.

### 📱 صفحة تفاصيل المشروع (Project Details)
تفاصيل شاملة لكل مشروع استثماري مع التحليلات والإحصائيات.

## 🎨 نظام التصميم

### الألوان الأساسية
- **الأزرق**: `#0066CC` - الألوان الأساسية والأزرار
- **الأخضر**: `#10B981` - الإيجابيات والنمو
- **الأحمر**: `#EF4444` - التنبيهات والأخطاء
- **الأرجواني**: `#8B5CF6` - العناصر الثانوية
- **الرمادي الداكن**: `#1E293B` - الخلفيات

### Responsive Design
- **Mobile**: من 320px
- **Tablet**: من 768px
- **Desktop**: من 1024px
- **Large Desktop**: من 1280px

## 🔌 التكامل مع OpenAI

يستخدم الموقع API OpenAI لتوفير مساعد ذكي يعطي توصيات استثمارية ويجيب على الأسئلة.

### الإعدادات المطلوبة
1. الحصول على مفتاح API من [OpenAI](https://platform.openai.com/)
2. إضافة المفتاح إلى ملف `.env`
3. تشغيل المساعد الذكي في الواجهة

## 📚 الخطافات المخصصة (Custom Hooks)

### `useDebounce`
تأخير تنفيذ دالة للحد من عدد مرات التنفيذ.

### `useLocalStorage`
إدارة بيانات التخزين المحلي مع المزامنة التلقائية.

### `useToast`
عرض إشعارات الرسائل في الواجهة.

### `useAnimation`
إدارة الرسوم المتحركة والتأثيرات البصرية.

## 🗄️ إدارة الحالة

يستخدم المشروع **Zustand** لإدارة الحالة المركزية عبر التطبيق.

```typescript
// مثال من useAppStore.ts
const store = useAppStore();
const { user, setUser, selectedGovernorate } = store;
```

## 🌐 الترجمة والتوطين

يستخدم المشروع **i18next** لدعم لغات متعددة:

```typescript
// في src/i18n/config.ts
import i18n from 'i18next';
import { useTranslation } from 'react-i18next';

// في المكونات
const { t } = useTranslation();
```

## 📝 البيانات الوهمية

يحتوي المشروع على بيانات وهمية شاملة في `src/data/mockData.json` تتضمن:
- معلومات المحافظات
- بيانات الفرص الاستثمارية
- بيانات المستثمرين والشركاء
- الإحصائيات الاقتصادية

## 🔐 الأمان والخصوصية

- التحقق من صحة النماذج باستخدام Zod
- عدم تخزين المعلومات الحساسة محلياً
- دعم متغيرات البيئة للمعلومات الحساسة
- الامتثال لمعايير الأمان الحديثة

## 📦 الهيكل الملفي المفصل

```
src/
├── App.tsx                              # المكون الرئيسي
├── main.tsx                             # نقطة الدخول
├── vite-env.d.ts                        # تعريفات Vite
│
├── components/
│   ├── ExamplesComponent.tsx            # مثال المكونات
│   ├── InvestmentCalculator.tsx         # حاسبة الاستثمار
│   ├── LanguageSwitcher.tsx             # محول اللغة
│   ├── NotificationCenter.tsx           # مركز الإشعارات
│   ├── RatingSystem.tsx                 # نظام التقييم
│   │
│   ├── ai/
│   │   ├── AIAssistant.tsx              # المساعد الذكي الرئيسي
│   │   ├── ChatBubble.tsx               # فقاعة الدردشة
│   │   ├── StoryMode.tsx                # وضع القصة
│   │   └── SuggestedPrompts.tsx         # الاقتراحات المحددة مسبقاً
│   │
│   ├── community/
│   │   ├── AddOpportunityForm.tsx       # نموذج إضافة فرصة
│   │   ├── CommentSection.tsx           # قسم التعليقات
│   │   ├── CommunityPanel.tsx           # لوحة المجتمع
│   │   └── VoteButtons.tsx              # أزرار التصويت
│   │
│   ├── compare/
│   │   ├── CompareTool.tsx              # أداة المقارنة الرئيسية
│   │   ├── ComparisonView.tsx           # عرض المقارنة
│   │   ├── GovernorateSelector.tsx      # مختار المحافظة
│   │   └── RadarComparison.tsx          # رسم بياني رادار
│   │
│   ├── dashboard/
│   │   ├── Charts.tsx                   # الرسوم البيانية
│   │   ├── MetricsCards.tsx             # بطاقات المؤشرات
│   │   ├── MetricsCardsSyrian.tsx       # بطاقات المؤشرات (عربي)
│   │   └── OpportunityRadar.tsx         # رادار الفرص
│   │
│   ├── gamification/
│   │   ├── AchievementToast.tsx         # إشعار الإنجاز
│   │   ├── BadgeCollection.tsx          # مجموعة الأوسمة
│   │   ├── LevelProgress.tsx            # تقدم المستوى
│   │   └── PointsDisplay.tsx            # عرض النقاط
│   │
│   ├── governorate/
│   │   ├── GovernorateHeader.tsx        # رأس المحافظة
│   │   ├── OpportunitiesTab.tsx         # علامة الفرص
│   │   ├── OverviewTab.tsx              # علامة النظرة العامة
│   │   ├── ResourcesTab.tsx             # علامة الموارد
│   │   ├── SmartInsights.tsx            # الرؤى الذكية
│   │   └── SWOTAnalysis.tsx             # تحليل SWOT
│   │
│   ├── home/
│   │   ├── Features.tsx                 # قسم الميزات
│   │   ├── Hero.tsx                     # قسم البطل
│   │   └── HeroSyrian.tsx               # قسم البطل (عربي)
│   │
│   ├── layout/
│   │   ├── Footer.tsx                   # التذييل
│   │   ├── Layout.tsx                   # التخطيط الرئيسي
│   │   └── Navbar.tsx                   # شريط التنقل
│   │
│   ├── map/
│   │   ├── CustomPopup.tsx              # وسيط معلومات مخصص
│   │   ├── HeatmapController.tsx        # متحكم الخريطة الحرارية
│   │   ├── HeatmapLayer.tsx             # طبقة الخريطة الحرارية
│   │   ├── MapLegend.tsx                # وسيط الخريطة
│   │   └── SyriaMap.tsx                 # خريطة سوريا الرئيسية
│   │
│   ├── opportunities/
│   │   ├── InvestmentSimulator.tsx      # محاكي الاستثمار
│   │   ├── OpportunityCard.tsx          # بطاقة الفرصة
│   │   ├── OpportunityFilter.tsx        # مرشح الفرص
│   │   └── OpportunityList.tsx          # قائمة الفرص
│   │
│   ├── search/                          # مكونات البحث
│   │
│   └── ui/                              # مكونات UI الأساسية
│
├── pages/
│   ├── BlogPage.tsx                     # صفحة المدونة
│   ├── ComparePage.tsx                  # صفحة المقارنة
│   ├── ForumPage.tsx                    # صفحة المنتدى
│   ├── GovernoratePage.tsx              # صفحة المحافظة
│   ├── Home.tsx                         # الصفحة الرئيسية
│   ├── LiveStreamPage.tsx               # صفحة البث المباشر
│   ├── LoyaltyPage.tsx                  # صفحة المكافآت
│   ├── NewsPage.tsx                     # صفحة الأخبار
│   ├── OpportunitiesPage.tsx            # صفحة الفرص
│   ├── PartnersPage.tsx                 # صفحة الشركاء
│   ├── PaymentPage.tsx                  # صفحة الدفع
│   ├── PortfolioPage.tsx                # صفحة المحفظة
│   ├── ProfilePage.tsx                  # صفحة الملف الشخصي
│   ├── ProjectDetailsPage.tsx           # صفحة تفاصيل المشروع
│   └── ReportsPage.tsx                  # صفحة التقارير
│
├── store/
│   └── useAppStore.ts                   # إدارة الحالة المركزية
│
├── hooks/
│   ├── useAnimation.ts                  # خطاف الرسوم المتحركة
│   ├── useDebounce.ts                   # خطاف التأخير
│   ├── useLocalStorage.ts               # خطاف التخزين المحلي
│   └── useToast.ts                      # خطاف الإشعارات
│
├── i18n/
│   └── config.ts                        # إعدادات الترجمة
│
├── utils/
│   ├── animations.config.ts             # إعدادات الرسوم المتحركة
│   ├── animations.ts                    # دوال الرسوم المتحركة
│   ├── design-system.tsx                # نظام التصميم
│   ├── formatters.ts                    # دوال التنسيق
│   ├── helpers.ts                       # دوال مساعدة عامة
│   ├── openai.ts                        # تكامل OpenAI
│   └── validators.ts                    # دوال التحقق
│
├── styles/
│   ├── animations.css                   # أنماط الرسوم المتحركة
│   ├── components.css                   # أنماط المكونات
│   ├── design-tokens.css                # رموز التصميم
│   ├── globals.css                      # الأنماط العامة
│   ├── responsive.css                   # الأنماط المستجيبة
│   ├── theme.css                        # موضوع الألوان
│   └── utilities.css                    # دوال الأنماط
│
└── data/
    └── mockData.json                    # البيانات الوهمية
```

## 📖 دليل المساهمة

### معايير الكود
1. استخدم TypeScript لكل الملفات الجديدة
2. اتبع معايير ESLint المشروع
3. استخدم مكونات React الوظيفية
4. أضف تعليقات واضحة للأكواد المعقدة

### خطوات المساهمة
1. انسخ (Fork) المستودع
2. أنشئ فرع ميزة (`git checkout -b feature/amazing-feature`)
3. قم بإجراء التعديلات المطلوبة
4. التزم بالتغييرات (`git commit -m 'Add amazing feature'`)
5. ادفع إلى الفرع (`git push origin feature/amazing-feature`)
6. افتح طلب دمج (Pull Request)

## 🐛 الإبلاغ عن الأخطاء

إذا وجدت أي أخطاء أو مشاكل، يرجى فتح مشكلة في قسم Issues مع:
- وصف واضح للمشكلة
- خطوات لإعادة إنتاج المشكلة
- لقطات شاشة إن أمكن
- معلومات البيئة (النسخة، المتصفح، الجهاز)

## 📄 الترخيص

هذا المشروع مرخص تحت [رخصة MIT](LICENSE).

## 👥 الفريق والمساهمون

تم تطوير هذا المشروع بواسطة فريق متخصص من المطورين والمصممين.

## 📞 التواصل والدعم

- 📧 البريد الإلكتروني: info@syria-insight-map.sy
- 🌐 الموقع: [www.syria-insight-map.sy](https://www.syria-insight-map.sy)
- 💬 وسائل التواصل الاجتماعي: [@SyriaInsightMap](https://social-media.com)

## 🙏 شكر وتقدير

شكر خاص لجميع المساهمين والشركاء الذين ساهموا في تطوير هذا المشروع.

---

<div dir="ltr">

# Syria Insight Map - Syrian Investment & Development Platform

## 🌍 Overview

**Syria Insight Map** is an advanced and interactive digital platform designed to provide comprehensive strategic insights into investment opportunities and economic development across Syrian governorates. The platform combines advanced data technologies and artificial intelligence to deliver comprehensive analytics and powerful comparison tools.

## ✨ Key Features

- **Interactive Dashboard**: Real-time KPIs, charts, and comprehensive statistics
- **Interactive Syria Map**: Heat map layers, governorate information display, geographic filtering
- **Advanced Comparison Tool**: Compare governorates with radar charts and dynamic selectors
- **Investment Opportunities**: Comprehensive list with filtering, investment simulator, and detailed cards
- **Community System**: Forum discussion, opportunity submission forms, voting and comments
- **Gamification**: Points and levels system, badge collection, achievement notifications
- **AI Assistant**: GPT-powered recommendations, story mode, suggested prompts
- **Multi-language Support**: Arabic and English with automatic detection
- **Responsive Design**: Works seamlessly on all devices
- **User Management**: Profile management, preferences storage, portfolio management
- **News & Updates**: Latest investment and economic development news
- **Reports & Analytics**: Comprehensive exportable reports
- **Partners Network**: Investors, companies, and organizations directory

## 🛠️ Technology Stack

### Core Technologies
- React 18.3 - UI library
- TypeScript - Type-safe programming
- Vite - Fast build tool
- Tailwind CSS - Utility-first styling
- Framer Motion - Animation library

### Additional Libraries
- Leaflet & React Leaflet - Interactive maps
- Chart.js & Recharts - Data visualization
- OpenAI API - AI capabilities
- i18next - Internationalization
- Zustand - State management
- React Hook Form & Zod - Form management
- jsPDF & html2canvas - Document generation

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Create .env file
echo "VITE_OPENAI_API_KEY=your_key" > .env

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 📁 Project Structure

The project follows a modular architecture with clear separation of concerns:
- `/components` - Reusable UI components
- `/pages` - Application pages
- `/hooks` - Custom React hooks
- `/store` - State management
- `/utils` - Utility functions
- `/styles` - Global styles
- `/data` - Mock data

## 📝 Component Organization

Components are organized by feature:
- `ai/` - AI assistant components
- `community/` - Community features
- `compare/` - Comparison tools
- `dashboard/` - Dashboard components
- `gamification/` - Gamification system
- `governorate/` - Governorate pages
- `map/` - Map components
- `opportunities/` - Investment opportunities

## 📚 Documentation

For more detailed documentation, visit:
- [Component Documentation](./docs/components.md)
- [API Integration Guide](./docs/api.md)
- [Styling Guide](./docs/styling.md)

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - See [LICENSE](LICENSE) file for details

## 📞 Support

For support and inquiries:
- Email: info@syria-insight-map.sy
- Website: www.syria-insight-map.sy

</div>

