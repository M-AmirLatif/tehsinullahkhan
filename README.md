# تحسین اللہ خان — اردو سائنسی و فلکیاتی پلیٹ فارم (Tehsin Ullah Khan)

ایک مکمل، پروڈکشن ریڈی، اردو (RTL) پرسنل پورٹ فولیو اور سائنس کمیونیکیشن ویب سائٹ برائے **تحسین اللہ خان**، بنوں (پاکستان)۔

---

## 🚀 تکنیکی تفصیلات (Tech Stack)

- **Framework**: Next.js 15 (App Router) + React 19 + TypeScript (Strict)
- **Styling**: Tailwind CSS v3 configured with RTL logical properties & custom cosmic palette
- **Typography**: Noto Nastaliq Urdu (Display & Body line-height 2.4), Noto Sans Arabic (UI Controls, Forms, Dates)
- **Database**: SQLite (Local Dev) & PostgreSQL (Production) with Prisma ORM
- **Authentication**: Secure Session Management using `jose` HS256 JWT in HTTP-Only Lax cookies & `bcryptjs` password hashing
- **Rich Text Editor**: Tiptap RTL Editor with bilingual technical term `<bdi dir="ltr">` wrapper
- **SEO**: Dynamic XML Sitemap, RSS 2.0 Feed (`/feed.xml`), JSON-LD (`Person`, `WebSite`, `BlogPosting`), OpenGraph & Twitter Cards

---

## ⚙️ فوری سیٹ اپ (Local Setup)

### 1. انحصار انسٹال کریں (Install Dependencies)
```bash
npm install
```

### 2. ماحولیاتی متغیرات (Environment Variables)
فائل `.env.example` کو `.env` کے نام سے کاپی کریں:
```bash
cp .env.example .env
```
ضروری متغیرات:
```env
DATABASE_URL="file:./dev.db"
AUTH_SECRET="your-secure-random-32-char-secret"
ADMIN_EMAIL="admin@tehsinkhan.pk"
ADMIN_PASSWORD="TehsinAdmin2026!Science"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

### 3. ڈیٹا بیس کی تیاری اور سیڈنگ (Database & Seed)
```bash
npx prisma generate
npx prisma db push
npm run import-content
```
*نوٹ:* `npm run import-content` مکمل طور پر **Idempotent** ہے؛ اسے بار بار چلانے سے ڈپلیکیٹ ریکارڈز نہیں بنتے۔

### 4. ایپلیکیشن چلائیں (Run Application)
پروڈکشن موڈ میں بلڈ اور اسٹارٹ:
```bash
npm run build
npm start
```
یا ڈویلپمنٹ موڈ:
```bash
npm run dev
```

---

## 🗄️ پروڈکشن میں PostgreSQL پر منتقلی (SQLite to PostgreSQL Migration)

پروڈکشن (Supabase, Neon, Railway یا AWS RDS) پر منتقل کرنے کے مراحل:

1. `prisma/schema.prisma` میں ڈیٹا بیس پرووائیڈر تبدیل کریں:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
2. `.env` فائل میں پروڈکشن پوسٹگریس کنکشن اسٹرنگ سیٹ کریں:
   ```env
   DATABASE_URL="postgresql://user:password@db-host:5432/dbname?sslmode=require"
   ```
3. اسکیمہ پش کریں اور سیڈ رن کریں:
   ```bash
   npx prisma generate
   npx prisma db push
   npm run import-content
   ```
*(ہمارے تمام ماڈلز میں آئی ڈیز `cuid()` کے تحت ہیں اور ڈیٹا ٹائپس دونوں ڈیٹا بیسز کے لیے 100% ہم آہنگ ہیں)*۔

---

## 🛡️ پرائیویسی اور حساس ڈیٹا قرنطینہ (Quarantine Protocol)

سیکیورٹی اور پرائیویسی رول #2 کے تحت درج ذیل **22 حساس فائلیں** ویب سائٹ، میڈیا لائبریری اور پبلک ڈائریکٹری سے مستقل طور پر خارج رکھی گئی ہیں:
- `postsimages/0021.jpg`: فیس بک مونیٹائزیشن پی آؤٹس اور بینک ٹرانزیکشن کی اسکرین شاٹس
- `postsimages/0064.jpg`, `0067.jpg`: نقد کرنسی اور مالیاتی دستاویزات
- `postsimages/0097.jpg`: پاکستانی قومی شناختی کارڈ (CNIC) بمع پرائیویٹ معلومات
- `postsimages/0111.jpg`, `0138.jpg`: واٹس ایپ چیٹ اور ٹیوشن اشتہار بمع فون نمبرز
- `postsimages/0145.jpg`: جاز کیش رسید بمع مالک کا پرائیویٹ فون نمبر
- `postsimages/0155.jpg`, `0158.jpg`, `0160.jpg`, `0162.jpg`, `0167.jpg`, `0176.jpg`, `0191.jpg`, `0193.jpg`, `0194.jpg`, `0195.jpg`, `0218.jpg`, `0219.jpg`, `0220.jpg`, `0232.jpg`, `0233.jpg`: ہسپتال، سرجری، ایمرجنسی ٹراما، جنازہ اور احتجاجی تشدد کے مناظر

---

## 📋 پری لانچ چیک لسٹ برائے مالک (Pre-launch Owner Checklist)

لانچ سے قبل مالک (تحسین اللہ خان) ایڈمن ڈیش بورڈ میں جا کر مندرجہ ذیل کوائف کی توثیق فرما لیں:
- [ ] **Tuition World فیس بک لنک**: موجودہ لنک `facebook.com/Tuitionworld.Dhaka` پر جاتا ہے۔ تصدیق کریں کہ آیا یہ مطلوبہ لنک ہے یا مقامی بنوں کا صفحہ درج کرنا ہے۔
- [ ] **کتاب «ستاروں کے اُس پار»**: قیمت (950 روپے درج ہے)، سالِ اشاعت، اور ناشر کے کوائف ایڈمن پینل سے اپ ڈیٹ کریں۔
- [ ] **سوانح و تعارف کے پلیس ہولڈرز**: بچپن، تعلیمی سفر اور اسکولنگ کے حصوں میں جو "[مواد تصدیق کے بعد شامل کیا جائے گا]" کے بیجز ہیں، انہیں ایڈمن میں فائنل کریں۔
- [ ] **تصدیق طلب تحریریں**: ایڈمن ڈیش بورڈ کے الرٹ سیکشن میں موجود 3 مضامین (محمد ذیشان خلاباز، سونے کی تخلیق، اور پیو ریسرچ رپورٹ) کے سائنسی اعداد و شمار اور اشاعتی تواریخ کا جائزہ لیں۔

---

## 🔐 ایڈمن اسناد (Admin Credentials)

- پورٹل یو آر ایل: `/admin/login`
- ای میل: `admin@tehsinkhan.pk`
- پاس ورڈ: `TehsinAdmin2026!Science` (پہلے لاگ ان کے بعد تبدیل کر لیں)
