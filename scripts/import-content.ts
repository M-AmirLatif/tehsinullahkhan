import fs from "fs";
import path from "path";
import prisma from "../lib/prisma";
import { hashPassword } from "../lib/auth";
import { normalizeUrduText, calculateReadingTime } from "../lib/urdu";

// 22 quarantined files that contain private data, phone numbers, ID cards, receipts, or medical trauma
export const QUARANTINED_FILES = new Set([
  "0021.jpg", // Payouts screenshot with earnings
  "0064.jpg", // Pay slip and cash wads
  "0067.jpg", // Currency notes and payment screen
  "0097.jpg", // Pakistani National Identity Card (CNIC) with private data
  "0111.jpg", // Coaching flyer with phone number
  "0138.jpg", // WhatsApp chat with visible phone number
  "0145.jpg", // JazzCash bank receipt with Tehsin Ullah Khan's private phone number
  "0155.jpg", // Deceased body in shroud
  "0158.jpg", // Hospital trauma / deceased bodies
  "0160.jpg", // Injured individual with facial cuts in bed
  "0162.jpg", // Injured youth in bed
  "0167.jpg", // Open grave / burial
  "0176.jpg", // Surgical operation instruments
  "0191.jpg", // Sick infant in incubator
  "0193.jpg", // ICU premature infant
  "0194.jpg", // ICU infant on life support
  "0195.jpg", // Newborn ICU incubators
  "0218.jpg", // Deceased body wrapped in shroud
  "0219.jpg", // Active open surgery
  "0220.jpg", // ICU hospital patient
  "0232.jpg", // Teargas / protest injury
  "0233.jpg", // Injured protester with mask
]);

// 50 Curated Gallery Items (15 personal + 35 space/astronomy)
export const CURATED_GALLERY: Array<{ filename: string; category: string; caption: string; folder: "images" | "postsimages" }> = [
  // 15 Personal Portraits
  { folder: "images", filename: "004.jpg", category: "ذاتی", caption: "تحسین اللہ خان — سائنسی مصنف اور فلکیاتی کمیونیکیٹر" },
  { folder: "images", filename: "002.jpg", category: "ذاتی", caption: "تحسین اللہ خان — تعارفی پورٹریٹ" },
  { folder: "images", filename: "006.jpg", category: "ذاتی", caption: "روایتی واسکٹ اور لباس میں فکری لمحات" },
  { folder: "images", filename: "007.jpg", category: "ذاتی", caption: "کمپیوٹر لیب اور تعلیمی سرگرمیوں کے دوران" },
  { folder: "images", filename: "001.jpg", category: "ذاتی", caption: "سفید سوٹ اور سیاہ ٹائی میں پورٹریٹ" },
  { folder: "images", filename: "005.jpg", category: "ذاتی", caption: "پاکستان یادگار اسلام آباد کے سامنے" },
  { folder: "images", filename: "003.jpg", category: "ذاتی", caption: "مطالعہ اور سائنسی افکار" },
  { folder: "images", filename: "009.jpg", category: "ذاتی", caption: "تحسین اللہ خان" },
  { folder: "images", filename: "010.jpg", category: "ذاتی", caption: "پورٹریٹ سیشن" },
  { folder: "images", filename: "012.jpg", category: "ذاتی", caption: "سائنسی مباحثے کے دوران" },
  { folder: "images", filename: "014.jpg", category: "ذاتی", caption: "سفید روایتی لباس میں وقار اور سادگی" },
  { folder: "images", filename: "016.jpg", category: "ذاتی", caption: "تحسین اللہ خان" },
  { folder: "images", filename: "019.jpg", category: "ذاتی", caption: "پورٹریٹ" },
  { folder: "images", filename: "023.jpg", category: "ذاتی", caption: "تعلیمی سفر اور جستجو" },
  { folder: "images", filename: "027.jpg", category: "ذاتی", caption: "تحسین اللہ خان" },

  // 35 Astronomy & Space Photography
  { folder: "postsimages", filename: "0123.jpg", category: "خلائی", caption: "ارٹیمس 2 اورین کیپسول سے زمین کے ڈے/نائٹ ٹرمینیٹر کا مسحور کن نظارہ" },
  { folder: "postsimages", filename: "0012.jpg", category: "فلکیات", caption: "زمین کے قریب ترین مدار میں چمکتا ہوا درخشاں سپر مون" },
  { folder: "postsimages", filename: "0016.jpg", category: "خلائی", caption: "ونگ کمانڈر محمد ذیشان — پہلے پاکستانی خلاباز خلائی سوٹ میں" },
  { folder: "postsimages", filename: "0013.jpg", category: "خلائی", caption: "خلاباز محمد ذیشان کا قومی پرچم کے ساتھ سلام" },
  { folder: "postsimages", filename: "0017.jpg", category: "خلائی", caption: "شینزو راکٹ لانچ پیڈ پر روانگی کیلئے تیار" },
  { folder: "postsimages", filename: "0002.jpg", category: "خلائی", caption: "تیانگونگ خلائی اسٹیشن کے اندر خلابازوں کی سائنسی سرگرمیاں" },
  { folder: "postsimages", filename: "0018.jpg", category: "فلکیات", caption: "ایمپونینگ گولڈ مائن کی زیرِ زمین گہرائی اور مارکیٹ کا جائزہ" },
  { folder: "postsimages", filename: "0019.jpg", category: "فلکیات", caption: "پیو ریسرچ رپورٹ: 2035 تک عالمی آبادیاتی پروجیکشن" },
  { folder: "postsimages", filename: "0022.jpg", category: "فلکیات", caption: "وائجر 1 پیل بلیو ڈاٹ اور مچھر کے پر کی کائناتی تمثیل" },
  { folder: "postsimages", filename: "0023.jpg", category: "فلکیات", caption: "وائجر 1 سے 6 بلین کلومیٹر دور لی گئی زمین کی تصویر (پیل بلیو ڈاٹ)" },
  { folder: "postsimages", filename: "0006.jpg", category: "خلائی", caption: "غروبِ آفتاب کے وقت راکٹ کا آسمان کی بلندیوں کی طرف شاندار سفر" },
  { folder: "postsimages", filename: "0008.jpg", category: "خلائی", caption: "نیلے آسمان میں مدار کی طرف گامزن راکٹ" },
  { folder: "postsimages", filename: "0025.jpg", category: "فلکیات", caption: "نظامِ شمسی کے مدار اور سیاروں کا کائناتی توازن" },
  { folder: "postsimages", filename: "0034.jpg", category: "خلائی", caption: "خلائی راکٹ کے بوسٹرز کی فضا میں کامیاب علیحدگی" },
  { folder: "postsimages", filename: "0043.jpg", category: "فلکیات", caption: "چاند کی سطح اور گڑھوں کا انتہائی قریبی دوربین نظارہ" },
  { folder: "postsimages", filename: "0044.jpg", category: "خلائی", caption: "خلائی راکٹ بادلوں کو چیرتے ہوئے خلا کے دہانے پر" },
  { folder: "postsimages", filename: "0045.jpg", category: "فلکیات", caption: "ڈیپ اسپیس ریڈیو ٹیلی اسکوپ اور کائناتی سگنلز کی تلاش" },
  { folder: "postsimages", filename: "0050.jpg", category: "فلکیات", caption: "رات کے سیاہ آسمان پر ٹوٹتا ہوا چمکدار شہابِ ثاقب" },
  { folder: "postsimages", filename: "0054.jpg", category: "فلکیات", caption: "شام کے افق پر سیاروں کا دلکش خط مستقیم میں ملاپ" },
  { folder: "postsimages", filename: "0065.jpg", category: "خلائی", caption: "ڈیپ اسپیس خلائی پروب اور سیارچوں کے چٹانی مناظر" },
  { folder: "postsimages", filename: "0075.jpg", category: "فلکیات", caption: "اینڈرومیڈا اسپائرل کہکشاں کے اربوں دمکتے ستارے" },
  { folder: "postsimages", filename: "0081.jpg", category: "فلکیات", caption: "ہماری کہکشاں ملکی وے کا کائناتی نقشہ اور زمین کا مقام" },
  { folder: "postsimages", filename: "0090.jpg", category: "خلائی", caption: "اسٹارشپ خلائی جہاز زمین کے مدار میں گردش کرتے ہوئے" },
  { folder: "postsimages", filename: "0096.jpg", category: "فلکیات", caption: "چاند کے افق سے طلوع ہوتی ہلال نما زمین کا مسحور کن منظر" },
  { folder: "postsimages", filename: "0120.jpg", category: "فلکیات", caption: "مریخ کی سطح سے کیوروسٹی روور کے کیمرے میں زمین بطور روشن ستارہ" },
  { folder: "postsimages", filename: "0125.jpg", category: "فلکیات", caption: "سورج کے شمسی طوفان اور سن اسپاٹس کا تفصیلی مشاہدہ" },
  { folder: "postsimages", filename: "0129.jpg", category: "فلکیات", caption: "اسٹروائڈ بیلٹ کے گھومتے ہوئے نایاب فلکی پتھر" },
  { folder: "postsimages", filename: "0166.jpg", category: "فلکیات", caption: "زمین کا فضائی غلاف اور کالی خلا کے درمیان نازک حدِ فاصل" },
  { folder: "postsimages", filename: "0168.jpg", category: "فلکیات", caption: "خلائی دوربین سے لیا گیا گھنے کائناتی ستاروں کا جھرمٹ" },
  { folder: "postsimages", filename: "0169.jpg", category: "فلکیات", caption: "زحل کے طلسماتی چھلے اور مشتری کے گردشی بادل" },
  { folder: "postsimages", filename: "0173.jpg", category: "خلائی", caption: "جیمز ویب اور ہبل خلائی دوربینیں مدار میں فعال" },
  { folder: "postsimages", filename: "0178.jpg", category: "فلکیات", caption: "زمین کی مقناطیسی ڈھال اور شمالی قطب پر جگمگاتی شفق (ارورا)" },
  { folder: "postsimages", filename: "0179.jpg", category: "فلکیات", caption: "زحل کے برفیلے اور چٹانی چاندوں کا تفصیلی البم" },
  { folder: "postsimages", filename: "0226.jpg", category: "فلکیات", caption: "مکمل سورج گرہن کے دوران سورج کا تاج (کرونا)" },
  { folder: "postsimages", filename: "0241.jpg", category: "فلکیات", caption: "مرتے ہوئے ستارے کا عظیم دھماکہ (سپر نووا نیبولا)" },
  { folder: "postsimages", filename: "0242.jpg", category: "خلائی", caption: "خلاباز کا زمین کی نیلی وسعتوں کے اوپر خلائی چہل قدمی (اسپیس واک)" },
  { folder: "postsimages", filename: "0248.jpg", category: "فلکیات", caption: "شہابِ ثاقب کی آتشیں بارش کا طویل مشاہداتی کیمرہ شاٹ" },
];

export async function copyPublicAssets() {
  const publicDir = path.join(process.cwd(), "public");
  const publicImages = path.join(publicDir, "images");
  const publicPosts = path.join(publicDir, "postsimages");

  fs.mkdirSync(publicImages, { recursive: true });
  fs.mkdirSync(publicPosts, { recursive: true });

  // 1. Copy images/ (all 30 personal images)
  const imagesDir = path.join(process.cwd(), "images");
  if (fs.existsSync(imagesDir)) {
    const files = fs.readdirSync(imagesDir);
    for (const f of files) {
      if (f.toLowerCase().endsWith(".jpg") || f.toLowerCase().endsWith(".png")) {
        fs.copyFileSync(path.join(imagesDir, f), path.join(publicImages, f));
      }
    }
    console.log(`Copied ${files.length} personal images to public/images/`);
  }

  // 2. Copy postsimages/ (strictly excluding 22 quarantined files)
  const postsDir = path.join(process.cwd(), "postsimages");
  let copiedCount = 0;
  let quarantinedCount = 0;

  if (fs.existsSync(postsDir)) {
    const files = fs.readdirSync(postsDir);
    for (const f of files) {
      if (QUARANTINED_FILES.has(f)) {
        quarantinedCount++;
        continue;
      }
      if (f.toLowerCase().endsWith(".jpg") || f.toLowerCase().endsWith(".png")) {
        fs.copyFileSync(path.join(postsDir, f), path.join(publicPosts, f));
        copiedCount++;
      }
    }
    console.log(`Copied ${copiedCount} safe post images to public/postsimages/ (Quarantined and excluded: ${quarantinedCount})`);
  }
}

export const ARTICLES_DATA = [
  {
    title: "ارٹیمس مشن: زمین کا ٹرمینیٹر اور فضائی تہیں",
    slug: "artemis-mission-earth-terminator-and-atmospheric-layers",
    categorySlug: "astronomy",
    categoryName: "فلکیات",
    coverImage: "/postsimages/0123.jpg",
    publishedAt: new Date("2026-11-20T10:00:00Z"),
    needsReview: false,
    reviewNotes: "تاریخ اشاعت تخمینی ہے، مالک کی تصدیق درکار ہے۔",
    tags: ["فلکیات", "زمین", "ارٹیمس", "اوزون", "ایٹموسفیر"],
    content: `ہماری زمین کی یہ خوب صورت تصویر بھی "ارٹیمس ٹو مشن" کے اورین کیپسول سے لی گئی ہے۔یہ زمین کی ٹرمینیٹر ہے یہ زمین کا وہ حصہ ہے جو رات اور دن کو تقسیم کرتا ہے، جسے ٹرمینیٹر بھی کہا جاتا ہے زمین کا جو حصہ روشن ہے، اس طرف دن ہے اور جس طرف اندھیرا ہے اس طرف رات ہے۔۔۔ زمین کم و بیش 24 گھنٹوں میں اپنے محور کے گرد ایک چکر پورا کرتی ہے۔ اس چکر کے دوران زمین کا رخ تبدیل ہو جاتا ہے، جس سے رات اور دن بنتے ہیں۔ زمین ایک طرف کو جھکی ہوئی ہے۔۔۔۔۔۔۔۔ زمین کے اسی جھکاؤ کی وجہ سے موسم بدلتے ہیں۔۔۔ دن اور رات کے دورانئے میں فرق بھی اسی جھکاؤ کی وجہ سے آتا ہے۔۔۔زمین کا سورج سے مناسب فاصلہ ہونا، چاند کا زمین کے ساتھ لاک ہونا، مشتری اسٹروائڈ بیلٹ کے مخالف ہونا اور زمین کے گرد مختلف لئیر کا ہونا کوئی اتفاق نہیں ہوسکتا۔

زمین کے اردگرد 6 مختلف لئیرز موجود ہیں سائنسدانوں کا کہنا ہے کہ یہ 6 تہیں مختلف گیسوں سے بنے ہیں۔۔۔۔ ہر ایک تہہ کا اپنا ایک کام ہے۔ اور یہ ہمارے لیے مختلف اہم کام سر انجام دے رہے ہیں اگر یہ تہیں نا ہوتیں۔۔۔ تو ہم زمین پر ایک دن بھی زندہ نہیں رہ سکتے تھے۔ بلکہ زمین پر کسی بھی جاندار کے لئیے اس کے بغیر زندہ رہنا نا ممکن تھا۔ ان چھ تہوں کے مختلف نام دیے ہیں۔۔۔۔۔۔ پہلی تہہ کو ٹروپو سفیٸر کہتے ہیں۔۔۔۔۔۔ یہ زمین سے بارہ کلو میٹر کی دوری پر واقع ہے،، اور اس کی موٹاٸی 8 کلو میٹر سے لیکر 13 کلو میٹر تک ہوتی ہے۔۔۔۔ آپ جتنے بھی جہاز دیکھتے ہیں وہ اس تہہ کے اندر ہی اڑتے رہتے ہیں اور اس تہہ سے باہر نہیں نکل سکتے۔

دوسری تہہ کو سائنس کی زبان میں "سٹــراٹو سفٸیر" کہتے ہیں یہ زمین سے پچاس کلو میٹر کی دوری پر ہوتا ہے، اس کی موٹائی 35 کلومیٹر تک ہوتی ہے اس تہہ میں اوزون لٸیر بھی موجود ہوتی ہے جو ہمیں خطرناک "الٹرا وائلٹ" شعاعوں سے بچاتی رہتی ہے، زمین سے تقریبا 85 کلومیٹر کی دوری پر میزو سفٸیر تہہ موجود ہے اس تہہ کی موٹاٸی تقریبا 25 کلو میٹر تک ہوتی ہے۔اس میں ہم سانس نہیں لے سکتے یہ لٸیر مختلف گیسوں پر مشتمل ہے۔ لیکن اکسیجن کا نام و نشان نہیں ہے۔

اس کے بعد چوتھی تہہ تھرمو سفٸیر ہے۔ اسکی موٹاٸی بہت زیادہ یعنی 510 کلومیٹر تک ہوتی ہے،،، اس تہہ میں آواز بھی سفر نہیں کرسکتی، کیونکہ یہاں ہوا نہیں ہے۔۔ جو آواز Sound کو ایک جگہ سے دوسری جگہ لے جا سکے۔

پانچویں تہہ کو آٸینو سفیئر کہتے۔۔۔۔ ہیں یہ دن کے وقت بڑھتا اور رات کے وقت گھٹتا رہتا ہے۔۔۔۔۔۔سورج کی روشنی جب اس پر پڑتی ہے تو وہاں پر موجود گیس کے ایٹموں سے الیکٹرانز نکال دیتی ہے۔ اس طرح وہ آٸینز بن جاتے ہیں۔۔۔۔۔۔ اس وجہ سے اس تہہ کو آٸینو سفیئر کہتے ہیں۔ یہ تہہ ہم ریڈیو سگنلز کے لیے استمعال کرتے ہیں۔یہ تہہ چونکہ ریڈیو ویوز کو منعکس کرتی ہے۔۔۔ اس وجہ سے اس تہہ کو ہم "کمیو نیکیشن" کے لیے استمعال کرتے ہیں۔۔۔ میں ایک بار پھر سے دہراتا ہوں کہ زمین کا سورج سے مناسب فاصلہ ہونا، چاند کا زمین کے ساتھ لاک ہونا،مشتری سیارہ اسٹروائڈ بیلٹ کے مخالف ہونا اور زمین کے گرد مختلف لئیر کا ہونا کوئی اتفاق نہیں ہوسکتا۔ میں اتفاق در اتفاق کا قائل نہیں ہوں۔۔۔۔۔۔۔۔۔۔!!`,
  },
  {
    title: "سپر مون: جب چاند زمین کے قریب ترین فاصلے پر آتا ہے",
    slug: "supermoon-perigee-and-ocean-tides",
    categorySlug: "solar-system",
    categoryName: "نظامِ شمسی",
    coverImage: "/postsimages/0012.jpg",
    publishedAt: new Date("2026-11-15T20:00:00Z"),
    needsReview: false,
    reviewNotes: "تاریخ اشاعت تخمینی ہے، تصدیق طلب۔",
    tags: ["سپر مون", "چاند", "کشش ثقل", "مدار"],
    content: `آج سپر مون ہے، چاند زمین کے قریب ترین فاصـــلے پر آیا ہے، چاند اس وقت زمین سے تین لاکھ ساٹھ ہزار اور نو سو کلومیٹـــر دوری پر واقع ہے جب کہ عام دنوں میں چاند زمین سے تقریباً 384,000 کلومیـٹر دوری پر ہوتا ہے، اس لیے آج کا چاند تھـــوڑا بڑا اور روشن نظر آرہا ہے۔ اگر آپ سمندر کے قریب رہتے ہیں تو آج رات سمندر کے پانیوں پر چاند کا کشش ثقل واضح طور پر نظر آئے گا۔۔۔۔۔۔!!!`,
  },
  {
    title: "پاکستان کا فخر: محمد ذیشان کی چین کے شینزو-24 مشن میں تاریخی سلیکشن",
    slug: "pakistan-first-astronaut-muhammad-zeeshan-shenzhou-24",
    categorySlug: "space-missions",
    categoryName: "خلائی مشنز",
    coverImage: "/postsimages/0016.jpg",
    publishedAt: new Date("2026-11-24T18:00:00Z"),
    needsReview: true,
    reviewNotes: "مشن کے پے لوڈ اسپیشلسٹ، ونگ کمانڈر کے عہدے اور مشن کی تواریخ کی تصدیق درکار ہے۔",
    tags: ["خلاباز", "پاکستان", "شینزو24", "تیانگونگ", "خلائی مشن"],
    content: `پاکستان کا فخر محمد ذیشان کی سلیکشن کنفـــرم ہوگئی، جب کہ خرم داؤد رہ گیا۔محمد ذیشان وہ واحد خوش قسمت پاکستانی ہے جو پاکستان کی تاریخ میں پہلی دفعہ خلاء جارہا ہے کل 25 نومبر 2026 کو پاکستانی وقت کے مطابق صبح پانچ بج کر اٹـھارہ منـٹ پر روانہ ہوگا۔ یہ پاکستان کیلئے بڑے فخر کی بات ہے کیونکہ تاریخ میں پہلی بار کوئی پاکستانی خلاء جا رہا ہے دلچسپ بات یہ ہے کہ محــمد ذیشان اکـــیلا نہیں ہے بلکہ چین کے دو مشہور خلاباز تانگ ہونگـــبو اور وو یی بھی ساتھ ہوں گے۔ تینوں خلاباز کل تیانگـونگ خلائی اسٹیشن کے لیے چین کے شیـنزو-24 مشن پر سوار ہونے کی تیاری کر رہے ہیں۔ 

محمد ذیشان کل پے لوڈ اسپیشلـــسٹ کے طور پر خدمات سرانجام دیں گے، خلا میں سائنسی سرگرمیـــوں میں حصہ لیں گے اور چین کے تیانگـــــونگ اسپیس اسٹیشن کا دورہ کرنے والے پہلے پاکستانی اور پہلے غیـــــر ملکی شہری بن جائیں گے۔ یہ پاکستان کے لیے بہت فخـــر کی بات ہے۔ پاکستان کی تاریخ میں پہلی بار ہمارا سبز پرچم زمین سے لاکھوں میٹر دور خلا میں ہماری نمائندگی کرے گا محمد ذیشان آپ پاکستان کا فخر اور عزت ہیں۔محمد ذیشان اس تاریخی مشن کا ونگ کمانڈر ہے کل اس مشن کو آپ لائیو دیکھیں گے۔۔۔۔۔۔!!`,
  },
  {
    title: "سونا کائنات کے ستاروں میں بنتا ہے: ایمپونینگ گولڈ مائن اور مارکیٹ کا جائزہ",
    slug: "gold-origin-in-stars-mponeng-mine-and-physics",
    categorySlug: "physics",
    categoryName: "فزکس",
    coverImage: "/postsimages/0018.jpg",
    publishedAt: new Date("2026-11-20T14:00:00Z"),
    needsReview: true,
    reviewNotes: "سونے کی مارکیٹ ویلیو، فی تولہ ریٹ اور سائنسی کان کنی کے حقائق کی تصدیق درکار ہے۔",
    tags: ["سونا", "ستارے", "فزکس", "ایمپونینگ مائن", "معاشیات"],
    content: `انسان ہزاروں سالوں سے سونے کی تلاش کر رہا ہے سونا ایک نایاب دھات ہے جو ہزاروں سال بعد بھی خراب نہیں ہوتا۔ سونا زمین کی پیداوار نہیں ہے بلکہ یہ ستاروں میں بنتا ہے اور وہاں سے زمیـن پر آیا ہے زمین کی کور میں اربوں ٹن سـونا موجود ہے، لیکن ان کو ہم نکال نہیں سکتے ہیں کیونکہ یہ زمین کی بہت گہرائی میں موجود ہے اور وہاں ہماری ٹیکنالوجیــــز نہیں پہنچ سکتی، کیونکہ یہ زمین کی سطح سے ساڈھے چھ ہزار کلومیٹر نیچے ہیں۔

سب سے زیادہ سونا جوہانسـبرگ جنوبی افریقہ میں ہے، ماہرین کے مطابق گزشتہ 130 سالوں میں لگ بھگ چالیس ہزار ٹن سونا نکالا جا چکا ہے دلچسپ بات یہ ہے کہ جوہانســــبرگ شہر سے صرف 60 کلومیٹر مغرب کی طرف ایمپونیـــنگ گولڈ مائن واقع ہے، جو زمین کی گہری کانوں میں سے ایک ہے۔ حیـرت انگیز بات یہ ہے کہ ہر روز ہزاروں کان کن اس زیر زمین دنیا میں اتــرتے ہیں اور وہاں اپنا کام کرتے ہیں۔ لیکن یہاں سب سے بڑا مسلہ یہ ہے کہ درجہ حرارت بہت زیادہ ہے یہ اتنا گرم ہے کہ کولنــــــــگ سسٹم کے بغیر وہاں کام کرنا تقریباً ناممکن ہے۔ اسلیے وہاں کچھ اس طرح سسٹم بنایا ہوا ہے کہ ہزاروں ٹن برف کو زیر زمین لایا جاتا ہے اور اسے نمک کے ساتھ ملا کر ایک منجمد مرکب تیار کیا جاتا ہے جو ہوا کو ٹھنـــــڈا کرنے میں مدد کرتا ہے، ممـکن ہے کہ آپکی گھـر میں جو سونا ہے وہ بھی یہاں سے نکالا گیا ہوں اس گولڈ مائن میں تقریباً ہر ایک چٹان میں کچھ نہ کچھ سونا ہوتا ہے، 

سونا اتنا قیمتی کیــوں ہے؟ اس کی بنیادی وجہ کیا ہے ؟ سونا اس لیے بہت زیادہ قیمتی ہے کیــوں کہ سونا ہزاروں سال گزرنے کے بعد بھی نہ زنگ کھاتا ہے نہ رنگ بدلتا ہے اور نہ ہی خراب ہوتا ہے، سونا صرف زیورات میں اســــــــتعمال نہیں ہوتا بلکہ یہ بجلی کا بہترین موصل ہے، آپ کو یہ جان کر حیـرت ہوگی کہ آج کل جدید موبائل، سیٹلائٹ اور بائیو میڈیکل آلات بھی استعمال ہوتا ہے۔

الحمدللہ آج سونا کا مارکیــٹ مکمل طور پر کریش کرگئی ہے، سونا 370,000 روپے فی تولہ تک پہنـچ گیا ہے، لیکن میـرا آپ لوگوں کو مشورہ ہے کہ سونا نہ خریدیں کیونکہ یہ مزید گرے گا۔۔۔۔۔۔۔!!!`,
  },
  {
    title: "پیو ریسرچ رپورٹ کا جائزہ: عالمی آبادیاتی رجحانات اور 2035 کی پیش گوئی",
    slug: "pew-research-demographic-projections-2035",
    categorySlug: "scientific-discoveries",
    categoryName: "سائنسی دریافتیں",
    coverImage: "/postsimages/0019.jpg",
    publishedAt: new Date("2026-11-18T16:00:00Z"),
    needsReview: true,
    reviewNotes: "پیو ریسرچ سینٹر رپورٹ کی اشاعت کی تاریخ اور شرح پیدائش کے اعداد و شمار کی توثیق درکار ہے۔",
    tags: ["تحقیق", "پیو ریسرچ", "آبادیات", "اسلام"],
    content: `پاکستانی ملحدین کے لیے بری خبر ہے۔ عیـسائیت صدیوں سے دنیا میں سب سے زیادہ پیـــروی کرنے والا مذہب رہا ہے۔ پوری دنیا میں عیــسائیت کے پیــروکار مسلـمانوں سے زیادہ ہیں۔ لیکن آج سے آٹھ سال بعد ایسا بالکل بھی نہیں ہوگا آج پیو ریسرچ سینٹر کی جانب سے ایک رپورٹ جاری کردی گئی، جن میں ایک بہت بڑا دعــویٰ کیا گیا۔ نئے پروجیکشن کے مطابق اسلام تاریخ میں پہلی بار عیسائیت کو پیچھے چھـوڑ دیں گے اور آج سے آٹھ سال بعد یعنی 2035 تک اسلام دنیا کا سب سے "بڑا مذہب" بن جائے گا۔ یہ کوئی عام دعـویٰ نہیں ہے، پیو ریسرچ سینٹر ایک نامی گرامی ریسرچ انسٹیٹیوٹ ہے

اس رپورٹ میں یہ انـــدازہ لگایا گیا ہے کہ 2035 تک دنیا بھر میں مسلمانوں کی تعداد 2.52 بلین عیسائیـــــوں کے مقابلے میں تقریباً 2.57 بلین تک پہنچ سکتی ہے۔ 2020 اور 2025 کے درمیان مسلم خواتین کے اوسطاً 3.1 بچے تھے، جب کہ عیـسائی خواتین میں یہ شرح 2.5 تھی، اسلام بہت تیز رفتاری سے بڑھ رہا ہے۔ اگر موجودہ آبادیاتی رجحانات جاری رہے تو 2070 تک مسلمانوں کی آبادی تین اعشاریہ چھ سے بھی تجاوز کر سکتی ہے۔ نیچے گراف دیکھ سکتے ہیں۔۔۔۔۔۔۔!!!!`,
  },
  {
    title: "وائجر 1 کا پیل بلیو ڈاٹ اور مچھر کے پر کے برابر زمین کی کائناتی حقیقت",
    slug: "pale-blue-dot-and-cosmic-scale-hadith-reflection",
    categorySlug: "universe-and-galaxies",
    categoryName: "کائنات اور کہکشائیں",
    coverImage: "/postsimages/0022.jpg",
    publishedAt: new Date("2026-11-22T12:00:00Z"),
    needsReview: false,
    reviewNotes: "تاریخ اشاعت تخمینی ہے، تصدیق طلب۔",
    tags: ["وائجر 1", "پیل بلیو ڈاٹ", "کائنات", "اسٹرونومی", "حکمت"],
    content: `جب ہم بچے تھے اور اسٹرونومی کے بارے میں بہت کم جانتے تھے اس وقت جب ہم اپنے علماء کرام سے یہ حدیث سنتے تھے "اگر اللہ کے نزدیک دنیا یعنی زمین مچھــر کے ایک پر کے برابر بھی ہوتی تو کافر کو پانی کا ایک گھـونٹ بھی نہ پلاتا"۔ میں جب بھی یہ الفاظ سنتا تو سوچتا کہ زمین کی اوقات مچھر کے پر کے برابر بھی نہیں

یہ کیسے ممـــــکن ہے ؟ زمین ایک بڑا سیارہ ہے جس میں بڑے بڑے پہاڑ، بڑے بڑے سمندر، کروڑوں سمندری مخلوق، جنـگلی حیات سے بھرے بہت بڑے جنــــگلات اور اربوں انسان ہیں۔ اتنی بڑی چیز کی قدر مچھــر کے پر سے کم کیسے ہو سکتی ہے؟ میرا حدیث پر یقین تھا، لیـکن میں اس کے معنی کو پوری طرح سے نہیں سمــجھ سکا۔ کیونکہ میں اسٹرونومی کے بارے میں زیادہ نہیں جانتا تھا۔

لیکن جب میں نے "اسٹرونومی" کا مطالعہ شروع کیا اور وائجر ون کے ذریعے لی گئی زمین کی یہ تصویر دیکھی۔۔۔ تو میرا یقین پختہ ہوگیا۔ میں سمجھ گیا کہ ہمارا سیارہ واقعی چھـوٹا ہے اور اس کی کائنات میں کوئی اوقات نہیں ہے، مچھر کے پر جتنا بھی نہیں، اس تصویر کو غور سے دیکھیں۔ یہ چھوٹا سا نقطہ ہماری زمین ہے، جو تقریباً چھ بلین کلومیٹر کے فاصــــلے سے لیا گیا ہے۔ اگر ہمارا سیارہ زمین اچانک خلا کی وسعتـــوں میں غائب ہو جائے تو باقی کائنات پر کچھ فرق پڑے گا؟ ہرگز نہیں اگر ہمارا پورا نظام شمسی بشمول سورج اور اس کے تمام سیارے بھی غائب ہوجائیں تب بھی کائنات پر کوئی فرق نہیں پڑے گا، کیوں کہ کائنات میں ستاروں کی تعداد اربوں میں نہیں بلکہ کھربوں میں ہے، قابل مشاہدہ کائنات میں 24 اکٹیلین صرف ستارے ہیں جب کہ سیارے ان سے بہت زیادہ ہے، ان کی تعداد زمین کے تمام ساحلوں پر موجود ریت کے ذروں سے بھی  زیادہ ہے۔

اس چھوٹے سے نقـــطے کو دیکھیں وہ بادشاہ کہاں ہیں؟ کہاں ہیں ان کی سلطنتیں، سرحدیں، فوج اور جھنڈے؟ کہاں ہیں وہ سمندر، پہاڑ اور جنگل جو ہمیں بہت بڑا لگتا ہے؟ یہ ہمارا حقیـقی گھــر ہے، اگر یہ نقطہ کائنات سے اچانک غائب ہو جائے، تو اس سے کائنات پر اتنا ہی فرق پڑے گا۔ جتنا سمندر سے ایک گلاس پانی پینے سے اس کے حجم میں پڑتا ہے۔۔۔۔۔۔۔۔۔۔۔!!!`,
  },
];

export async function importContent() {
  console.log("=== Starting Idempotent Content Import ===");

  // 1. Copy Public Assets
  await copyPublicAssets();

  // 2. Ensure Admin User
  const adminEmail = process.env.ADMIN_EMAIL || "admin@tehsinkhan.pk";
  const adminPass = process.env.ADMIN_PASSWORD || "TehsinAdmin2026!Science";
  const passHash = await hashPassword(adminPass);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: { passwordHash: passHash, name: "تحسین اللہ خان", role: "admin" },
    create: {
      email: adminEmail,
      passwordHash: passHash,
      name: "تحسین اللہ خان",
      role: "admin",
    },
  });
  console.log(`Admin user ensured: ${admin.email}`);

  // 3. Ensure Categories
  const categoriesToSeed = [
    { slug: "astronomy", nameUr: "فلکیات", description: "فلکیاتی مشاہدات، سیارے اور آسمانی مظاہر", sortOrder: 1 },
    { slug: "solar-system", nameUr: "نظامِ شمسی", description: "سورج، چاند، سیارے اور ان کے طلسماتی مدار", sortOrder: 2 },
    { slug: "universe-and-galaxies", nameUr: "کائنات اور کہکشائیں", description: "کہکشاؤں کی ساخت، نیبولا اور کائناتی وسعتیں", sortOrder: 3 },
    { slug: "black-holes", nameUr: "بلیک ہولز", description: "کشش ثقل کا حتمی راز اور بلیک ہولز کے اسرار", sortOrder: 4 },
    { slug: "space-missions", nameUr: "خلائی مشنز", description: "شینزو، ارٹیمس، اپولو اور عالمی خلائی مشنز", sortOrder: 5 },
    { slug: "astronauts", nameUr: "خلاباز اور خلائی سفر", description: "خلائی اسٹیشن، خلابازوں کا سفر اور سائنسی سرگرمیاں", sortOrder: 6 },
    { slug: "nasa-and-space-agencies", nameUr: "ناسا اور خلائی ادارے", description: "عالمی خلائی اداروں کی سائنسی دریافتیں", sortOrder: 7 },
    { slug: "physics", nameUr: "فزکس", description: "مادے اور توانائی کے سائنسی قوانین", sortOrder: 8 },
    { slug: "scientific-discoveries", nameUr: "سائنسی دریافتیں", description: "نئی دریافتیں، مشاہدات اور سائنسی شواہد", sortOrder: 9 },
    { slug: "modern-science", nameUr: "جدید سائنسی تحقیق", description: "جدید سائنس، کائناتی فزکس اور تحقیقی مقالے", sortOrder: 10 },
  ];

  for (const cat of categoriesToSeed) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: { nameUr: cat.nameUr, description: cat.description, sortOrder: cat.sortOrder },
      create: cat,
    });
  }
  console.log(`Categories ensured: ${categoriesToSeed.length}`);

  // 4. Seed MediaAssets
  console.log("Seeding MediaAssets...");
  const seededMediaMap = new Map<string, string>();

  // Personal images
  const publicImages = path.join(process.cwd(), "public", "images");
  if (fs.existsSync(publicImages)) {
    for (const f of fs.readdirSync(publicImages)) {
      const url = `/images/${f}`;
      const media = await prisma.mediaAsset.upsert({
        where: { id: `personal_${f}` },
        update: { filename: f, url, kind: "personal", alt: `تحسین اللہ خان - ${f}` },
        create: {
          id: `personal_${f}`,
          filename: f,
          url,
          kind: "personal",
          alt: `تحسین اللہ خان - ${f}`,
          caption: "تحسین اللہ خان",
        },
      });
      seededMediaMap.set(url, media.id);
    }
  }

  // Safe Post images
  const publicPosts = path.join(process.cwd(), "public", "postsimages");
  if (fs.existsSync(publicPosts)) {
    for (const f of fs.readdirSync(publicPosts)) {
      const url = `/postsimages/${f}`;
      const media = await prisma.mediaAsset.upsert({
        where: { id: `post_${f}` },
        update: { filename: f, url, kind: "post", alt: `سائنسی مشاہدہ - ${f}` },
        create: {
          id: `post_${f}`,
          filename: f,
          url,
          kind: "post",
          alt: `سائنسی مشاہدہ - ${f}`,
          caption: "فلکیاتی و سائنسی تصویر",
        },
      });
      seededMediaMap.set(url, media.id);
    }
  }

  // 5. Seed Curated Gallery
  console.log(`Seeding Curated Gallery (${CURATED_GALLERY.length} items)...`);
  let sortOrder = 1;
  for (const item of CURATED_GALLERY) {
    const url = `/${item.folder}/${item.filename}`;
    const mediaId = seededMediaMap.get(url);
    if (mediaId) {
      await prisma.galleryItem.upsert({
        where: { mediaAssetId: mediaId },
        update: {
          category: item.category,
          caption: item.caption,
          sortOrder,
          visible: true,
        },
        create: {
          mediaAssetId: mediaId,
          category: item.category,
          caption: item.caption,
          sortOrder,
          visible: true,
        },
      });
      sortOrder++;
    }
  }

  // 6. Seed Articles (Verbatim)
  console.log("Seeding Verbatim Articles...");
  for (const art of ARTICLES_DATA) {
    const cat = await prisma.category.findUnique({ where: { slug: art.categorySlug } });
    const contentHtml = art.content
      .split("\n\n")
      .map((p) => `<p>${p.trim()}</p>`)
      .join("");
    const excerpt = art.content.slice(0, 160).trim() + "...";
    const readingTime = calculateReadingTime(art.content);
    const contentSearch = normalizeUrduText(`${art.title} ${art.content}`);

    const article = await prisma.article.upsert({
      where: { slug: art.slug },
      update: {
        title: art.title,
        excerpt,
        contentHtml,
        contentSearch,
        coverImage: art.coverImage,
        readingTimeMinutes: readingTime,
        status: "published",
        featured: art.slug.includes("artemis") || art.slug.includes("pale-blue-dot"),
        needsReview: art.needsReview,
        reviewNotes: art.reviewNotes,
        publishedAt: art.publishedAt,
        authorId: admin.id,
        categoryId: cat?.id,
        seoTitle: art.title,
        seoDescription: excerpt,
      },
      create: {
        slug: art.slug,
        title: art.title,
        excerpt,
        contentHtml,
        contentSearch,
        coverImage: art.coverImage,
        readingTimeMinutes: readingTime,
        status: "published",
        featured: art.slug.includes("artemis") || art.slug.includes("pale-blue-dot"),
        needsReview: art.needsReview,
        reviewNotes: art.reviewNotes,
        publishedAt: art.publishedAt,
        authorId: admin.id,
        categoryId: cat?.id,
        seoTitle: art.title,
        seoDescription: excerpt,
      },
    });

    // Handle tags
    for (const tagName of art.tags) {
      const tag = await prisma.tag.upsert({
        where: { name: tagName },
        update: {},
        create: { name: tagName },
      });
      await prisma.articleTag.upsert({
        where: {
          articleId_tagId: {
            articleId: article.id,
            tagId: tag.id,
          },
        },
        update: {},
        create: {
          articleId: article.id,
          tagId: tag.id,
        },
      });
    }
  }

  // 7. Seed Book
  console.log("Seeding Book Details...");
  const existingBook = await prisma.book.findFirst();
  const bookData = {
    title: "ستاروں کے اُس پار",
    subtitle: "اللہ اکبر کا مفہوم فلکیات کی روشنی میں",
    description: `کائنات کی وسعتوں میں موجود ہر ذرہ، ہر کہکشاں اور ہر توانائی کا منبع ایک ایسی لا محدود قوت کی نشاندہی کرتا ہے جو انسانی فہم سے بالاتر ہے یہی حقیقت "اللہ اکبر" کے مفہوم کو سائنسی طور پر بیان کرتی ہے۔ بگ بینگ سے لے کر کوانٹم فزکس تک، ہر سائنسی نظریہ اس حقیقت کی تصدیق کرتا ہے۔`,
    authorIntro: "تحسین اللہ خان — سائنس کمیونیکیٹر اور فلکیاتی مصنف",
    publisher: "[مواد تصدیق کے بعد شامل کیا جائے گا]",
    year: "2026",
    isbn: "[مواد تصدیق کے بعد شامل کیا جائے گا]",
    price: "950 روپے",
    coverImage: "/images/008.jpg",
    purchaseUrl: "",
    published: true,
  };

  if (existingBook) {
    await prisma.book.update({
      where: { id: existingBook.id },
      data: bookData,
    });
  } else {
    await prisma.book.create({ data: bookData });
  }

  // 8. Seed Timeline Items
  console.log("Seeding Timeline Milestones...");
  const timelineMilestones = [
    {
      title: "Power Of Student UST-Bannu",
      description: "یونیورسٹی آف سائنس اینڈ ٹیکنالوجی بنوں (UST-Bannu) سے وابستہ سٹوڈنٹ پلیٹ فارم (درج شدہ ادارہ)",
      dateFrom: "",
      dateTo: "",
      isCurrent: false,
      confirmed: true,
      sortOrder: 1,
    },
    {
      title: "ٹیوشن ورلڈ (Tuition World) سے وابستگی",
      description: "تعلیمی سرگرمیاں اور تدریسی خدمات (27 جولائی 2022 تا حال)",
      dateFrom: "27 جولائی 2022",
      dateTo: "حال",
      isCurrent: true,
      confirmed: true,
      sortOrder: 2,
    },
    {
      title: "فلکیات اور اسٹروفزکس (Astronomy & Astrophysics)",
      description: "پروفائل پر باضابطہ طور پر بطور فیلڈ اور سائنسی دائرہ کار کا اندراج (16 نومبر 2025)",
      dateFrom: "16 نومبر 2025",
      dateTo: "حال",
      isCurrent: true,
      confirmed: true,
      sortOrder: 3,
    },
    {
      title: "ابتدائی تعلیمی سفر اور اسکولنگ",
      description: "بچپن کے تعلیمی مدارج اور سائنس سے ابتدائی لگاؤ",
      dateFrom: "",
      dateTo: "",
      isCurrent: false,
      confirmed: false,
      sortOrder: 4,
    },
    {
      title: "سائنسی ابلاغ اور تحریری سفر کا آغاز",
      description: "سوشل میڈیا اور عوامی حلقوں میں اردو میں فلکیاتی مضامین کی باقاعدہ اشاعت",
      dateFrom: "",
      dateTo: "",
      isCurrent: false,
      confirmed: false,
      sortOrder: 5,
    },
  ];

  for (const item of timelineMilestones) {
    const existing = await prisma.timelineItem.findFirst({ where: { title: item.title } });
    if (existing) {
      await prisma.timelineItem.update({ where: { id: existing.id }, data: item });
    } else {
      await prisma.timelineItem.create({ data: item });
    }
  }

  // 9. Seed Site Settings
  console.log("Seeding Site Settings...");
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      siteName: "تحسین اللہ خان - سائنسی تحریریں اور فلکیات",
      siteUrl: "http://localhost:3000",
      featuredQuote: "سب سے افضل صدقہ یہ ہے کہ ایک مسلمان پہلے خود علم حاصل کرے پھر اپنے مسلمان بھائی کو سکھائے۔",
      quoteAttribution: "ابن ماجہ",
      bioShort: "تحسین اللہ خان — بنوں، پاکستان سے تعلق رکھنے والے سائنس کمیونیکیٹر، جو اردو زبان میں فلکیات، کائنات، اور جدید سائنسی تحقیق کو عام فہم اور دلکش انداز میں پیش کرتے ہیں۔",
      facebookUrl: "https://www.facebook.com/tehsin.ullah.khan.970988",
      tiktokUrl: "https://tiktok.com/@123tehsin",
      institutionLink: "https://www.facebook.com/profile.php?id=100083217252773",
      workLink: "https://www.facebook.com/Tuitionworld.Dhaka",
      institutionName: "Power Of Student UST-Bannu (درج شدہ ادارہ)",
      workName: "Tuition World (تعلیمی سرگرمیاں)",
    },
  });

  // 10. Seed Page Content (About sections)
  console.log("Seeding Page Content...");
  const aboutSections = [
    {
      key: "about_bio",
      titleUr: "ذاتی تعارف",
      content: "تحسین اللہ خان بنوں (خیبر پختونخوا، پاکستان) سے تعلق رکھنے والے ایک باجذبہ ڈیجیٹل تخلیق کار اور سائنس کمیونیکیٹر ہیں۔ وہ اردو زبان میں فلکیات، اسٹروفزکس، خلائی دریافتوں اور سائنسی حقائق کو عام فہم اور شستہ انداز میں تحریر کرتے ہیں۔",
      isPlaceholder: false,
    },
    {
      key: "about_childhood",
      titleUr: "بچپن اور آبائی علاقہ",
      content: "آبائی علاقہ بنوں، خیبر پختونخوا، پاکستان ہے۔ بچپن اور ابتدائی پرورش کے تفصیلی کوائف [مواد تصدیق کے بعد شامل کیا جائے گا]۔",
      isPlaceholder: true,
    },
    {
      key: "about_education",
      titleUr: "تعلیمی سفر",
      content: "پروفائل پر درج شدہ تعلیمی ادارہ: Power Of Student UST-Bannu۔ (نوٹ: کسی غیر تصدیق شدہ ڈگری یا اعزاز کا دعویٰ نہیں کیا گیا؛ تفصیلی تعلیمی اسناد [مواد تصدیق کے بعد شامل کیا جائے گا])۔",
      isPlaceholder: false,
    },
    {
      key: "about_science_interest",
      titleUr: "سائنس اور فلکیات سے دلچسپی",
      content: "تحسین اللہ خان کے لیے کائنات کا مطالعہ صرف سائنسی تحقیق نہیں بلکہ کائناتی شعور اور رب کائنات کی حکمت کو سمجھنے کا سفر ہے۔ ان کی تحریروں میں زمین کی حفاظت سے لے کر وائجر 1 کے پیل بلیو ڈاٹ تک وسیع کائناتی زاویے ملتے ہیں۔ باضابطہ فیلڈ کے طور پر 16 نومبر 2025 سے فلکیات و اسٹروفزکس کا اندراج موجود ہے۔",
      isPlaceholder: false,
    },
    {
      key: "about_struggle",
      titleUr: "جدوجہد اور کامیابیاں",
      content: "ایک کتاب \"ستاروں کے اُس پار\" کے مصنف۔ پسماندہ علاقوں کے نوجوانوں میں سائنسی شعور بیدار کرنے کی مسلسل جدوجہد۔ تفصیلی اعزازات [مواد تصدیق کے بعد شامل کیا جائے گا]۔",
      isPlaceholder: true,
    },
    {
      key: "about_professional",
      titleUr: "پیشہ ورانہ سفر اور تدریسی سرگرمیاں",
      content: "27 جولائی 2022 سے لے کر تاحال 'ٹیوشن ورلڈ' (Tuition World) سے وابستگی اور تعلیمی سرگرمیاں جاری ہیں۔",
      isPlaceholder: false,
    },
    {
      key: "about_philosophy",
      titleUr: "علم بانٹنے کا فلسفہ",
      content: "«سب سے افضل صدقہ یہ ہے کہ ایک مسلمان پہلے خود علم حاصل کرے پھر اپنے مسلمان بھائی کو سکھائے۔» (ابن ماجہ) — یہی تحسین اللہ خان کے تمام سائنسی ابلاغ اور تحریری سفر کی روح ہے۔",
      isPlaceholder: false,
    },
  ];

  for (const sec of aboutSections) {
    await prisma.pageContent.upsert({
      where: { key: sec.key },
      update: sec,
      create: sec,
    });
  }

  console.log("=== Content Import Completed Successfully! ===");
}

if (require.main === module) {
  importContent()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Import failed:", err);
      process.exit(1);
    });
}
