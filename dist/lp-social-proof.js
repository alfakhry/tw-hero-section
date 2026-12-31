import { css as H, html as n, nothing as l, LitElement as Z } from "lit";
function A() {
  var i, r, o, s, a, c, d, h, b;
  const t = window, e = ((o = (r = (i = t.salla) == null ? void 0 : i.lang) == null ? void 0 : r.getLocale) == null ? void 0 : o.call(r)) || ((c = (a = (s = t.Salla) == null ? void 0 : s.lang) == null ? void 0 : a.getLocale) == null ? void 0 : c.call(a)) || ((b = (h = (d = t.salla) == null ? void 0 : d.config) == null ? void 0 : h.get) == null ? void 0 : b.call(h, "user.language_code"));
  return String(e || document.documentElement.lang || "ar").slice(0, 2).toLowerCase();
}
function Y() {
  var e;
  const t = (document.documentElement.getAttribute("dir") || ((e = document.body) == null ? void 0 : e.getAttribute("dir")) || "").toLowerCase();
  return t === "rtl" || t === "ltr" ? t : ["ar", "he", "fa", "ur"].includes(A()) ? "rtl" : "ltr";
}
const C = {
  ar: {
    previous: "السابق",
    next: "التالي",
    play: "تشغيل الفيديو",
    rating: "التقييم {value} من 5",
    reviews: "{count} تقييم",
    securePayment: "وسائل دفع آمنة",
    step: "الخطوة {n}",
    verified: "مشتري موثّق",
    close: "إغلاق",
    image: "عرض الصورة {n}",
    ratedBy: "تقييم من قبل {count} عميل",
    yes: "متوفر",
    no: "غير متوفر",
    partial: "جزئياً",
    feature: "الميزة",
    quantity: "الكمية",
    startingFrom: "يبدأ من",
    secureCheckout: "دفع آمن ومضمون",
    recommendedBy: "موصى به من:",
    added: "تمت إضافة المنتج إلى السلة",
    outOfStock: "نفدت الكمية",
    choose: "اختر",
    save: "وفّر",
    each: "للوحدة"
  },
  en: {
    previous: "Previous",
    next: "Next",
    play: "Play video",
    rating: "Rated {value} out of 5",
    reviews: "{count} reviews",
    securePayment: "Secure payment methods",
    step: "Step {n}",
    verified: "Verified buyer",
    close: "Close",
    image: "Show image {n}",
    ratedBy: "rated by {count} customers",
    yes: "Included",
    no: "Not included",
    partial: "Partly",
    feature: "Feature",
    quantity: "Quantity",
    startingFrom: "Starting from",
    secureCheckout: "Secure checkout",
    recommendedBy: "As recommended by:",
    added: "Added to cart",
    outOfStock: "Out of stock",
    choose: "Choose",
    save: "Save",
    each: "each"
  }
};
function p(t, e = {}) {
  let r = (C[A()] || C.en)[t] ?? C.en[t] ?? t;
  return Object.entries(e).forEach(([o, s]) => r = r.replace(`{${o}}`, String(s))), r;
}
function g(t) {
  if (t == null) return "";
  if (typeof t == "string") return t;
  if (typeof t == "number") return String(t);
  if (typeof t == "object") {
    const e = t;
    return e[A()] || e.ar || e.en || Object.values(e).find((i) => typeof i == "string" && i) || "";
  }
  return "";
}
function f(t, e) {
  return t == null ? e : g(t).trim();
}
function v(t, e) {
  return t == null || t === "" ? e : Array.isArray(t) ? t.length > 0 : !(t === !1 || t === 0 || t === "0" || t === "false");
}
function w(t, e) {
  const i = g(t).trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(i) ? i : e;
}
const j = /^(https:\/\/(?:cdn\.salla\.sa|cdn\.files\.salla\.network))\/(?!cdn-cgi\/)(.+)$/i;
function S(t, e) {
  const i = j.exec(t || "");
  return i ? `${i[1]}/cdn-cgi/image/width=${Math.round(e)},format=auto/${i[2]}` : t;
}
const q = "#1a8917";
function O() {
  try {
    const t = getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim();
    return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t) ? t : "";
  } catch {
    return "";
  }
}
function G(t) {
  const e = w(t, "");
  return e && e.toLowerCase() !== q ? e : O() || q;
}
function L(t, e, i = -1 / 0, r = 1 / 0) {
  const o = Number.parseFloat(g(t));
  return Number.isFinite(o) ? Math.min(r, Math.max(i, o)) : e;
}
function I(t, e) {
  const i = Array.isArray(t) ? t[0] : t;
  if (i && typeof i == "object") {
    const r = i.value ?? i.key ?? i.id;
    return r ? String(r) : e;
  }
  return i ? String(i) : e;
}
function E(t) {
  return Array.isArray(t) ? t.filter((e) => e && typeof e == "object") : [];
}
function m(t, e, i) {
  if (t[i] !== void 0 && t[i] !== "") return t[i];
  const r = t[`${e}.${i}`];
  return r !== void 0 ? r : t[i];
}
function y(t) {
  const e = g(t).trim();
  if (!e) return "";
  if (e.startsWith("#")) return e;
  if (e.startsWith("/")) return /^\/[\/\\]/.test(e) ? "" : e;
  try {
    const i = new URL(e);
    return i.protocol === "https:" || i.protocol === "http:" ? i.href : "";
  } catch {
    return "";
  }
}
function R(t) {
  let e = t.replace("#", "");
  e.length === 3 && (e = e.split("").map((c) => c + c).join(""));
  const i = Number.parseInt(e, 16), [r, o, s] = [i >> 16 & 255, i >> 8 & 255, i & 255].map((c) => {
    const d = c / 255;
    return d <= 0.03928 ? d / 12.92 : ((d + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * o + 0.0722 * s > 0.45 ? "#111827" : "#ffffff";
}
const F = "https://cdn.salla.network/images/placeholder.png", X = {
  "تصميم عملي يرافقك في كل مكان": "A practical design that goes everywhere with you",
  "حجم مناسب للحقيبة وعبوة محكمة تحافظ على جودة المنتج.": "Bag-friendly size and a sealed pack that keeps the product fresh.",
  "سهل الحمل والاستخدام": "Easy to carry and use",
  "جودة مختبرة قبل أن تصلك": "Quality tested before it reaches you",
  "كل دفعة تمر بفحص جودة دقيق لتحصل على نفس التجربة في كل مرة.": "Every batch is quality checked so you get the same experience every time.",
  "مصنوع وفق أعلى المعايير": "Made to the highest standards",
  "عبوة المنتج الأساسية\nعيّنة إضافية مجانية\nدليل الاستخدام\nتغليف هدية أنيق": `Main product pack
Free extra sample
User guide
Elegant gift wrapping`,
  "مزايا تصنع الفرق": "Features that make the difference",
  "صُمّم بعناية ليمنحك أفضل تجربة ممكنة.": "Carefully designed to give you the best possible experience.",
  "ماذا يوجد داخل العلبة؟": "What's in the box?",
  "كل ما تحتاجه لتبدأ مباشرة بعد الاستلام.": "Everything you need to start right after delivery.",
  "اطلب الآن": "Order now",
  "عطر فاخر يدوم طويلاً — رائحة تبقى معك طوال اليوم": "A luxury fragrance that lasts — a scent that stays with you all day",
  "الكمية محدودة": "Limited stock",
  "اختر العرض المناسب": "Choose your offer",
  "اشترِ الآن": "Buy now",
  "سارة القحطاني": "Sara A.",
  "من أفضل المنتجات اللي جربتها، النتيجة واضحة والتغليف فخم.": "One of the best products I have tried — clear results and luxurious packaging.",
  "عبدالله الشمري": "Abdullah S.",
  "وصلني الطلب بسرعة والجودة أعلى من توقعاتي. أكيد بكرر الطلب.": "Fast delivery and better quality than I expected. I'll definitely order again.",
  "نورة العتيبي": "Noura O.",
  "تجربة ممتازة وخدمة العملاء متعاونين جداً.": "Great experience and very helpful customer service.",
  "فهد الدوسري": "Fahad D.",
  "يستاهل كل ريال، أنصح فيه أهلي وأصحابي.": "Worth every riyal — I recommend it to family and friends.",
  "آراء عملائنا": "What our customers say",
  "أكثر من 5000 عميل جرّبوا المنتج، وهذه بعض تجاربهم.": "More than 5,000 customers tried it. Here are some of their stories.",
  "انضم لعملائنا السعداء": "Join our happy customers",
  "شحن سريع": "Fast shipping",
  "توصيل خلال يومين لجميع مدن المملكة، مع إمكانية تتبّع الطلب.": "Delivery within two days across Saudi Arabia, with order tracking.",
  "دفع آمن": "Secure payment",
  "تابي ومدى و STC Pay وبطاقات بنكية، لإتمام الطلب براحة.": "Tabby, mada, STC Pay and cards for an easy checkout.",
  "دعم متواصل": "Always-on support",
  "فريق جاهز للرد على استفساراتك قبل الشراء وبعده.": "A team ready to answer your questions before and after you buy.",
  "استرجاع سهل": "Easy returns",
  "إرجاع مجاني خلال 14 يوم إذا لم يُفتح المنتج.": "Free returns within 14 days if the product is unopened.",
  "مميزات المتجر": "Why shop with us",
  "نلتزم بخدمة واضحة من لحظة الطلب حتى الاستلام.": "Clear, reliable service from order to delivery.",
  "اطلب بسهولة": "Order easily",
  "اختر الكمية المناسبة وأكمل الطلب خلال أقل من دقيقة.": "Pick your quantity and check out in under a minute.",
  "استلم بسرعة": "Get it fast",
  "يصلك الطلب خلال يومين إلى باب بيتك مع إمكانية التتبّع.": "Your order reaches your door within two days, with tracking.",
  "استمتع بالنتيجة": "Enjoy the results",
  "لاحظ الفرق من أول استخدام، أو استرجع مبلغك بكل سهولة.": "See the difference from the first use, or get your money back easily.",
  "كيف يغيّر المنتج يومك؟": "How it changes your day",
  "ثلاث خطوات بسيطة تفصلك عن النتيجة التي تبحث عنها.": "Three simple steps to the result you want.",
  "كم تستغرق مدة الشحن؟": "How long does shipping take?",
  "من يوم إلى ثلاثة أيام عمل داخل المملكة، ويصلك رابط لتتبّع الطلب.": "One to three business days within Saudi Arabia, with a tracking link.",
  "هل يمكنني إرجاع المنتج؟": "Can I return the product?",
  "نعم، يمكنك الإرجاع خلال 14 يوماً من الاستلام إذا كان المنتج بحالته الأصلية.": "Yes, you can return it within 14 days of delivery if it is in its original condition.",
  "ما طرق الدفع المتاحة؟": "Which payment methods are available?",
  "مدى، Apple Pay، البطاقات البنكية، والتقسيط عبر تابي وتمارا.": "mada, Apple Pay, cards, and instalments with Tabby and Tamara.",
  "هل المنتج أصلي؟": "Is the product original?",
  "جميع منتجاتنا أصلية 100% ومضمونة من المصدر.": "All our products are 100% original and guaranteed from the source.",
  "كيف أتواصل معكم؟": "How can I reach you?",
  "عبر واتساب أو الدردشة في المتجر، وفريقنا يرد خلال دقائق.": "Via WhatsApp or store chat — our team replies within minutes.",
  "الأسئلة الشائعة": "Frequently asked questions",
  "جمعنا لك إجابات أكثر الأسئلة التي تصلنا. لم تجد إجابتك؟ تواصل معنا في أي وقت.": "Answers to the questions we hear most. Can't find yours? Reach us anytime.",
  "ثقة تدوم معك طوال اليوم": "Confidence that lasts all day",
  "تركيبة مدروسة تمنحك نتيجة واضحة تلاحظها من أول استخدام، وتبقى معك من الصباح حتى المساء.": "A carefully designed formula with results you notice from the first use, lasting from morning to evening.",
  "مكوّنات طبيعية تناسب الجميع": "Natural ingredients for everyone",
  "اخترنا مكوّنات لطيفة وآمنة للاستخدام اليومي، بدون إضافات تزعجك.": "Gentle ingredients that are safe for daily use, with nothing you don't need.",
  "لماذا يحبّه عملاؤنا؟": "Why customers love it",
  "فوائد حقيقية تلاحظها في حياتك اليومية.": "Real benefits you notice in daily life.",
  "مكوّنات طبيعية بالكامل": "All-natural ingredients",
  "ثبات يدوم أكثر من 10 ساعات": "Lasts more than 10 hours",
  "ضمان استرجاع المبلغ": "Money-back guarantee",
  "شحن مجاني وسريع": "Fast, free shipping",
  "خدمة عملاء على مدار الساعة": "24/7 customer service",
  "لماذا نحن الخيار الأفضل؟": "Why we are the better choice",
  "قارن بنفسك بين منتجنا والبدائل المنتشرة في السوق.": "Compare our product with the usual alternatives.",
  منتجنا: "Our product",
  "منتج آخر": "Another product",
  "البدائل التقليدية": "Traditional alternatives",
  "جاهز تبدأ تجربتك اليوم؟": "Ready to start today?",
  "انضم لآلاف العملاء الراضين، والكمية المتوفرة بهذا السعر محدودة.": "Join thousands of happy customers — stock at this price is limited.",
  "عبوة مقاومة للتسريب": "Leak-proof pack",
  "فحص جودة لكل دفعة": "Quality check on every batch"
};
function u(t) {
  return A() === "ar" ? t : X[t] ?? t;
}
const U = H`
  :host {
    display: block;
    font-family: inherit;
    color: #1f2937;
    --lp-radius: 16px;
    --lp-muted: #6b7280;
    --lp-heading: #111827;
  }
  * { box-sizing: border-box; }
  img { max-width: 100%; display: block; }

  .section { padding: 2.75rem 1rem; overflow-x: clip; }
  .container { max-width: 1140px; margin-inline: auto; }

  .head { text-align: center; max-width: 680px; margin: 0 auto 1.75rem; }
  .head h2 { margin: 0 0 0.5rem; font-size: 1.85rem; line-height: 1.35; font-weight: 700; color: var(--lp-heading); }
  .head p { margin: 0; color: var(--lp-muted); font-size: 1.05rem; line-height: 1.75; }

  .sr-only {
    position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
    overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;
  }

  /* Rating stars */
  .stars { display: inline-flex; gap: 2px; vertical-align: middle; }
  .stars svg { width: 18px; height: 18px; display: block; }

  /* Call to action block */
  .cta-block { display: flex; flex-direction: column; align-items: center; gap: 0.75rem; margin-top: 1.75rem; text-align: center; }
  .cta-rating { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 0.45rem; font-size: 0.95rem; color: #374151; }
  .cta-rating strong { font-weight: 700; }
  .cta-btn {
    display: inline-flex; align-items: center; justify-content: center;
    min-width: min(100%, 320px); min-height: 52px; padding: 0.85rem 2rem;
    border: 0; border-radius: 12px; cursor: pointer; text-decoration: none;
    font: inherit; font-size: 1.1rem; font-weight: 700;
    transition: filter 0.15s ease, transform 0.15s ease;
  }
  .cta-btn:hover { filter: brightness(0.94); }
  .cta-btn:active { transform: translateY(1px); }
  .cta-btn:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }
  .cta-note { margin: 0; color: var(--lp-muted); font-size: 0.9rem; }
  .pay { display: flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 0.4rem; margin: 0; padding: 0; list-style: none; }
  .pay img { height: 28px; width: auto; }

  /* Horizontal scroller with prev/next buttons */
  .scroller { position: relative; }
  .track {
    /* position: relative keeps absolutely positioned bits inside the cards (screen-reader labels)
       clipped by the scroller; without it they stick out and widen the whole page on phones. */
    position: relative;
    display: flex; gap: 1rem; overflow-x: auto; scroll-snap-type: x mandatory;
    scroll-behavior: smooth; scrollbar-width: none; padding: 0.25rem 0.1rem 0.75rem;
    overscroll-behavior-x: contain;
  }
  .track::-webkit-scrollbar { display: none; }
  .track > * { scroll-snap-align: start; flex: 0 0 auto; }
  .nav {
    position: absolute; top: 50%; transform: translateY(-50%); z-index: 2;
    width: 40px; height: 40px; border-radius: 50%; border: 1px solid #e5e7eb;
    background: #fff; color: #111827; cursor: pointer; display: grid; place-items: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  }
  .nav svg { width: 18px; height: 18px; }
  .nav.prev { inset-inline-start: -14px; }
  .nav.next { inset-inline-end: -14px; }
  .nav:focus-visible { outline: 3px solid #111827; outline-offset: 2px; }

  @media (max-width: 768px) {
    .section { padding: 1.75rem 1rem; }
    .head { margin-bottom: 1.1rem; }
    .cta-block { margin-top: 1.25rem; gap: 0.6rem; }
    .head h2 { font-size: 1.45rem; }
    .nav { display: none; }
    .cta-btn { width: 100%; }
  }

  @media (prefers-reduced-motion: reduce) {
    .track { scroll-behavior: auto; }
    .cta-btn { transition: none; }
  }
`, Q = {
  tabby: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%235AFEAE' d='M54.3 35H15.7C11.982 35 9 32.05 9 28.44v-7.88C9 16.92 12.014 14 15.7 14h38.6c3.719 0 6.7 2.95 6.7 6.56v7.88c0 3.61-2.981 6.56-6.7 6.56'/%3E%3Cpath fill='%23292929' d='m51.639 20.749-2.661 9.95v.032h2.084l2.66-9.95H51.64zm-32.893 5.65c-.32.157-.641.22-.994.22-.737 0-1.154-.126-1.218-.722v-5.085l-1.86.22c1.25-.252 1.956-1.193 1.956-2.166v-.597h-2.084v2.794l-.128.031v5.148c.064 1.444 1.058 2.323 2.629 2.323a4.2 4.2 0 0 0 1.667-.345z'/%3E%3Cpath fill='%23292929' d='m19.067 20.372-5.835.88v1.443l5.835-.879zm0 2.135-5.835.879v1.38l5.835-.878zm6.54.659c-.096-1.601-1.122-2.574-2.79-2.574-.961 0-1.763.377-2.308 1.067s-.833 1.695-.833 2.92.288 2.228.833 2.919 1.347 1.036 2.309 1.036c1.667 0 2.693-.942 2.789-2.574v2.417h2.084V20.78l-2.084.314zm.128 1.412c0 1.413-.77 2.355-1.956 2.355-1.218 0-1.955-.88-1.955-2.355s.737-2.354 1.955-2.354c.578 0 1.09.22 1.443.66.32.407.513 1.004.513 1.694m8.015-3.986c-1.667 0-2.693.942-2.79 2.574v-4.614l-2.083.314v9.51h2.084V25.96c.096 1.632 1.122 2.574 2.789 2.574 1.955 0 3.142-1.476 3.142-3.956s-1.187-3.986-3.142-3.986m-.93 6.34c-1.186 0-1.956-.91-1.956-2.354 0-.69.193-1.287.513-1.695q.53-.66 1.443-.659c1.218 0 1.956.88 1.956 2.354 0 1.476-.738 2.355-1.956 2.355m9.714-6.34c-1.667 0-2.693.942-2.79 2.574v-4.614l-2.083.314v9.51h2.084V25.96c.096 1.632 1.122 2.574 2.789 2.574 1.956 0 3.142-1.476 3.142-3.956s-1.186-3.986-3.142-3.986m-.93 6.34c-1.186 0-1.955-.91-1.955-2.354 0-.69.192-1.287.513-1.695q.528-.66 1.442-.659c1.219 0 1.956.88 1.956 2.354 0 1.476-.737 2.355-1.956 2.355m4.072-6.183h2.212l1.795 7.628h-1.987zm9.746.785v-.597h-.257v-.125h.674v.125h-.257v.597zm.449 0v-.754h.256l.128.346c.032.094.064.125.064.156 0-.03.032-.062.065-.156l.128-.346h.256v.754h-.16v-.597l-.224.597h-.16l-.193-.597v.597z'/%3E%3C/svg%3E",
  mada: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cg clip-path='url(%23a)'%3E%3Cpath fill='%2384B740' d='M31.15 26.11H10v8.874h21.15z'/%3E%3Cpath fill='%23259BD6' d='M31.15 14H10v8.883h21.15z'/%3E%3Cpath fill='%2327292D' d='m52.3 33.18-.093.025c-.327.079-.446.11-.685.11-.553 0-1.206-.356-1.206-2.032 0-.863.113-2.01 1.143-2.01h.006c.176.016.377.04.754.182l.082.032zm.17-8.36-.17.04v3.1l-.15-.055-.044-.016c-.17-.063-.559-.205-.936-.205-2.06 0-2.493 1.961-2.493 3.606 0 2.255 1.005 3.552 2.757 3.552.741 0 1.288-.095 1.84-.325.509-.205.69-.498.69-1.123v-8.898c-.489.11-.998.222-1.494.324m5.954 8.416-.088.032-.314.103c-.295.095-.56.15-.76.15-.484 0-.773-.3-.773-.815 0-.332.12-.894.911-.894h1.024zm-.723-5.592c-.634 0-1.287.143-2.097.459l-.528.198.176 1.502.515-.213c.54-.222 1.212-.364 1.715-.364.226 0 .916 0 .916.941v.412h-.96c-1.752 0-2.562.703-2.562 2.214 0 1.29.747 2.065 2.003 2.065.39 0 .93-.095 1.394-.238l.025-.008.025.008.157.032c.49.11.999.221 1.495.34v-4.935c0-1.598-.766-2.413-2.274-2.413m-11.479 5.592-.088.032-.314.103c-.295.095-.553.15-.76.15-.483 0-.772-.3-.772-.815 0-.332.12-.894.904-.894h1.024zm-.716-5.592c-.64 0-1.287.143-2.097.459l-.528.198.176 1.502.515-.213c.54-.222 1.212-.364 1.714-.364.226 0 .917 0 .917.941v.412h-.96c-1.753 0-2.57.703-2.57 2.214 0 1.29.748 2.065 2.01 2.065.39 0 .93-.095 1.395-.238l.025-.008.025.008.15.032c.497.11.999.221 1.495.348v-4.936c.006-1.613-.76-2.42-2.267-2.42m-5.896.016c-.798 0-1.458.332-1.703.474l-.062.04-.057-.055c-.339-.309-.835-.467-1.526-.467-.61 0-1.18.11-1.802.34-.534.206-.741.53-.741 1.14v5.639h1.67v-5.213l.082-.031c.339-.143.54-.167.735-.167.483 0 .728.325.728.957v4.462h1.645V30.23c0-.268-.044-.427-.05-.458l-.056-.135.113-.063a1.64 1.64 0 0 1 .816-.214c.333 0 .728.167.728.957v4.462h1.64v-4.667c0-1.653-.704-2.452-2.16-2.452m17.583-7.87a4.6 4.6 0 0 1-.974-.11l-.094-.025V16.61c0-.253-.037-.411-.044-.435l-.05-.126.107-.056c.025-.016.05-.024.081-.04l.02-.015.112-.048c.02-.008.032-.015.044-.015.37-.127.71-.111.86-.127h.007c1.024 0 1.143 1.147 1.143 2.01-.006 1.676-.666 2.032-1.212 2.032M57.187 14h-.044c-.961 0-1.947.332-2.299.98-.188.317-.295.713-.301 1.18v3.14c0 .268-.044.371-.05.395l-.057.134h-3.033v-2.183h-.006c-.038-2.301-1.118-3.567-2.682-3.567H47.19c-.063.562-.113.957-.176 1.519h1.52c.797 0 1.218.854 1.218 2.167v2.199l-.106-.071a.9.9 0 0 0-.358-.064h-2.625c-.05.42-.113.965-.182 1.511h8.07c.275-.071.596-.134.872-.19.408.253 1.168.388 1.69.388 1.751 0 2.888-1.48 2.888-3.757-.006-2.254-1.105-3.733-2.813-3.781m-14.15 8.266h.075c1.752 0 2.569-.728 2.569-2.524 0-1.289-.748-2.317-2.003-2.317h-1.614c-.484 0-.773-.348-.773-.934 0-.395.12-.885.91-.885h3.53c.075-.578.113-.942.182-1.519h-3.667c-1.708 0-2.569.902-2.569 2.404 0 1.488.748 2.263 2.004 2.263h1.613c.484 0 .773.482.773.988 0 .333-.12 1.02-.904 1.02h-.27l-5.169-.015h-.942c-.797 0-1.356-.57-1.356-1.89v-.91c0-1.376.433-2.23 1.356-2.23h1.533c.069-.586.113-.958.175-1.511H36.4c-1.563 0-2.644 1.32-2.681 3.622v1.029c.037 2.301 1.118 3.4 2.681 3.4h1.526l2.801.009z'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='a'%3E%3Cpath fill='%23fff' d='M10 14h50v21H10z'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E",
  mastercard: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%23ED0006' fill-rule='evenodd' d='M35.5 34.314a13.5 13.5 0 0 1-8.852 3.298C19.11 37.612 13 31.43 13 23.806S19.11 10 26.648 10c3.378 0 6.469 1.242 8.852 3.298A13.5 13.5 0 0 1 44.353 10C51.89 10 58 16.181 58 23.806s-6.11 13.806-13.647 13.806c-3.379 0-6.47-1.242-8.853-3.298' clip-rule='evenodd'/%3E%3Cpath fill='%23F9A000' fill-rule='evenodd' d='M35.5 34.314a13.84 13.84 0 0 0 4.795-10.508A13.84 13.84 0 0 0 35.5 13.298 13.5 13.5 0 0 1 44.352 10C51.89 10 58 16.181 58 23.806s-6.11 13.806-13.648 13.806a13.5 13.5 0 0 1-8.852-3.298' clip-rule='evenodd'/%3E%3Cpath fill='%23FF5E00' fill-rule='evenodd' d='M35.5 13.298a13.84 13.84 0 0 1 4.795 10.508A13.84 13.84 0 0 1 35.5 34.314a13.84 13.84 0 0 1-4.795-10.508c0-4.208 1.86-7.976 4.795-10.508' clip-rule='evenodd'/%3E%3C/svg%3E",
  applepay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%23000' fill-rule='evenodd' d='M16.692 17.866c.94.08 1.88-.476 2.468-1.18.578-.723.96-1.695.862-2.686-.832.04-1.86.555-2.448 1.279-.539.624-1 1.635-.882 2.587m11.183 12.767V15.18h5.73c2.957 0 5.023 2.061 5.023 5.075 0 3.013-2.106 5.095-5.102 5.095h-3.28v5.283zm-7.863-12.579c-.828-.048-1.584.252-2.194.495-.393.156-.726.288-.979.288-.284 0-.63-.139-1.019-.295-.51-.205-1.092-.44-1.703-.428-1.4.02-2.703.822-3.418 2.101-1.469 2.558-.382 6.344 1.038 8.426.696 1.03 1.528 2.16 2.625 2.121.482-.018.83-.167 1.188-.322.414-.177.844-.362 1.514-.362.648 0 1.059.18 1.453.352.375.165.735.322 1.27.312 1.136-.02 1.85-1.03 2.546-2.061a9.1 9.1 0 0 0 1.13-2.35l.006-.02-.027-.013c-.25-.116-2.168-1.004-2.186-3.387-.019-2 1.52-3.012 1.762-3.172l.03-.02c-.98-1.466-2.507-1.625-3.036-1.665m22.944 12.698c1.488 0 2.87-.763 3.496-1.972h.049v1.853h2.194v-7.692c0-2.23-1.763-3.668-4.476-3.668-2.516 0-4.377 1.458-4.446 3.46h2.135c.176-.952 1.048-1.576 2.243-1.576 1.449 0 2.262.684 2.262 1.943v.852l-2.957.179c-2.752.168-4.24 1.308-4.24 3.29 0 2.003 1.537 3.331 3.74 3.331m.636-1.833c-1.263 0-2.066-.615-2.066-1.557 0-.971.774-1.536 2.252-1.625l2.635-.169v.872c0 1.448-1.215 2.479-2.82 2.479m12.378 2.319c-.95 2.706-2.037 3.598-4.348 3.598-.176 0-.764-.02-.9-.06v-1.853c.146.02.509.04.695.04 1.047 0 1.635-.446 1.997-1.606l.216-.684-4.015-11.25h2.477l2.791 9.129h.05l2.79-9.13h2.41zM30.245 17.202h2.732c2.057 0 3.232 1.11 3.232 3.063s-1.175 3.073-3.242 3.073h-2.722z' clip-rule='evenodd'/%3E%3C/svg%3E",
  googlepay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%233C4043' fill-rule='evenodd' d='M33.06 31.516v-6.042h3.119c1.277 0 2.356-.428 3.235-1.272l.211-.215a4.35 4.35 0 0 0-.21-6.089 4.45 4.45 0 0 0-3.236-1.296h-5.006v14.914zm0-7.873v-5.21h3.166c.68 0 1.325.262 1.806.738 1.02.999 1.043 2.664.059 3.698a2.45 2.45 0 0 1-1.865.774zm15.37-1.535c-.81-.749-1.911-1.13-3.307-1.13-1.793 0-3.141.666-4.032 1.987l1.664 1.058q.915-1.356 2.497-1.356c.669 0 1.313.25 1.817.702a2.25 2.25 0 0 1 .774 1.7v.44c-.727-.404-1.641-.618-2.767-.618-1.312 0-2.368.31-3.153.94s-1.184 1.463-1.184 2.521a3.17 3.17 0 0 0 1.114 2.498c.738.666 1.676 1 2.778 1 1.301 0 2.333-.584 3.118-1.75h.082v1.416h1.806v-6.291c0-1.32-.399-2.367-1.208-3.117m-5.123 7.529a1.55 1.55 0 0 1-.622-1.249c0-.559.258-1.023.762-1.391.516-.37 1.161-.56 1.923-.56 1.056-.011 1.876.227 2.463.702 0 .81-.317 1.51-.938 2.105a2.98 2.98 0 0 1-2.123.893 2.3 2.3 0 0 1-1.465-.5M53.693 36 60 21.311h-2.05l-2.92 7.327h-.035l-2.99-7.327h-2.05l4.138 9.551L51.747 36z' clip-rule='evenodd'/%3E%3Cpath fill='%234285F4' d='M26.544 24.166c0-.583-.047-1.166-.14-1.736h-7.96v3.294h4.56a3.97 3.97 0 0 1-1.688 2.605v2.14h2.72c1.594-1.486 2.508-3.687 2.508-6.303'/%3E%3Cpath fill='%2334A853' d='M18.444 32.539c2.274 0 4.197-.761 5.592-2.07l-2.72-2.14c-.762.523-1.735.82-2.872.82-2.204 0-4.068-1.51-4.736-3.532h-2.802v2.212c1.43 2.89 4.35 4.71 7.538 4.71'/%3E%3Cpath fill='%23FBBC04' d='M13.708 25.617a5.24 5.24 0 0 1 0-3.283v-2.2h-2.802a8.6 8.6 0 0 0 0 7.683z'/%3E%3Cpath fill='%23EA4335' d='M18.444 18.802a4.5 4.5 0 0 1 3.236 1.284l2.414-2.45a8.08 8.08 0 0 0-5.65-2.224c-3.189 0-6.108 1.832-7.538 4.722l2.802 2.212c.668-2.034 2.532-3.544 4.736-3.544'/%3E%3C/svg%3E",
  stcpay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cg clip-path='url(%23a)'%3E%3Cpath fill='%234F008C' d='M14.065 34.992c1.373.069 2.713-.59 3.74-1.837a5.1 5.1 0 0 0 .774-1.572c.177-.59.265-1.222.258-1.86a6 6 0 0 0-.242-1.733 4.9 4.9 0 0 0-.715-1.472c-.728-.935-1.646-1.548-2.633-1.756l-1.848-.49c-.748-.205-1.197-.725-1.197-1.44 0-.95.673-1.603 1.75-1.603.602-.032 1.188.262 1.631.817.25.37.406.838.45 1.337l2.662-.817c-.085-1.035-.434-1.997-.987-2.715-1.016-1.281-2.358-1.97-3.74-1.92-1.289-.055-2.546.55-3.524 1.695a5 5 0 0 0-.834 1.605 6.3 6.3 0 0 0-.288 1.928 5.4 5.4 0 0 0 .204 1.621c.148.516.37.986.656 1.38.701.887 1.569 1.491 2.506 1.746l1.818.593c.913.286 1.317.745 1.317 1.562 0 1.02-.666 1.603-1.766 1.603a1.9 1.9 0 0 1-.996-.214 2.5 2.5 0 0 1-.852-.736c-.291-.4-.462-.936-.478-1.5L9 30.03c.084 1.096.45 2.117 1.032 2.88.537.69 1.17 1.226 1.861 1.576s1.427.51 2.164.466zm20.19-.04a4.34 4.34 0 0 0 2.192-.512c.698-.367 1.337-.918 1.878-1.622.693-.9 1.192-2.04 1.444-3.298l-2.805-1.277a4.15 4.15 0 0 1-.748 1.706c-.527.677-1.229 1.044-1.953 1.02a2.3 2.3 0 0 1-1.152-.296 3.1 3.1 0 0 1-.98-.878c-.59-.921-.897-2.116-.86-3.338-.04-1.238.276-2.448.883-3.37.565-.744 1.323-1.155 2.11-1.143a1.97 1.97 0 0 1 1.023.243c.325.176.621.44.869.778.35.486.607 1.082.748 1.735l2.85-1.306c-.238-1.217-.699-2.33-1.339-3.237-.559-.725-1.218-1.29-1.938-1.666a4.46 4.46 0 0 0-2.259-.52 4.7 4.7 0 0 0-2.34.6c-.743.408-1.42 1.013-1.991 1.78-1.138 1.665-1.767 3.86-1.759 6.138s.654 4.464 1.804 6.114c1.159 1.54 2.714 2.397 4.331 2.39zm-9.665.04c.898.05 1.782-.309 2.514-1.02v-3.493c-.47.44-1.03.67-1.601.654a1 1 0 0 1-.645-.054 1.35 1.35 0 0 1-.551-.46 2.05 2.05 0 0 1-.33-.76 2.5 2.5 0 0 1-.03-.88V14h-3.15v4.421h6.322v4.176h-6.321v7.423c-.044 1.31.292 2.59.935 3.563.386.485.838.859 1.332 1.1a3 3 0 0 0 1.54.31'/%3E%3Cpath fill='%2303BB86' d='M42.846 29.5V18.424h1.363v.876c.216-.36.49-.647.8-.837s.648-.28.987-.26c1.568 0 2.696 1.721 2.696 4.188s-1.091 4.24-2.696 4.24a1.7 1.7 0 0 1-.99-.27 2.46 2.46 0 0 1-.797-.848v4.027zm1.363-8.055v2.014c.128.421.343.782.62 1.036s.6.391.933.393c.908 0 1.51-.936 1.51-2.446s-.602-2.427-1.51-2.427c-.333-.006-.66.126-.937.379s-.492.616-.616 1.04m5.408 2.32c-.021-.604.146-1.194.464-1.642s.763-.718 1.237-.75l2.444-.395v-.394a.8.8 0 0 0-.018-.28.7.7 0 0 0-.112-.241.5.5 0 0 0-.185-.154.4.4 0 0 0-.219-.034h-3.093V18.2h3.093c1.237 0 1.926.768 1.926 2.147v5.623h-1.392v-.985a2.6 2.6 0 0 1-.893.912 1.93 1.93 0 0 1-1.125.27c-.269.036-.54 0-.797-.107a1.9 1.9 0 0 1-.694-.511c-.2-.23-.36-.512-.47-.826a3 3 0 0 1-.166-.998zm2.482.955c.346.01.687-.108.982-.338s.53-.564.68-.962v-.984l-1.863.334c-.518.09-.773.434-.773.985 0 .552.363.985 1.005.985m4.182 3.054h.912c.141.021.283-.04.396-.172.113-.133.19-.326.215-.541l.167-.714-1.925-8.156h1.301l1.194 5.675L59.72 18.2H61l-2.112 9.366c-.289 1.292-.671 1.974-1.597 1.974h-.98z'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='a'%3E%3Cpath fill='%23fff' d='M9 14h52v21H9z'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E",
  tamara: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPYAAABQCAMAAAAdiXgJAAABgFBMVEWfZpafZbWtkrX/nm6aXLmk2fXgZbjia8f+n3cdHCCvhXuiye+mzPHUZLv+oHiOdnGWW7eutPinqsT/AADSZb3TZbz/nnRELDhWUVp0dIT/AP/1eOr/qqp/P79VVaqoy+7dacDQnZn///88Qkt/f39/f/9/v795ipx/v/9///+/P7+cYsT/VVX//wABAAHt2e765LT02M/24cuvZrruyNH1x7PQ5fv417XPd7rutrLMabvT2Pax1vj5p47pqbHpt8/q4vvTl8S3dbyxyezPhbvQusvOyufcpMjHicL7tZfxzOMAAADQw9nll7e55Prkq8sXFBfYlbniiLj9nXmbXbn+ons4MjTasrujXrmdYblkVVlqWGO9gsDZqLL9noO6vNeriY9vR2NLREm5wN0uKCy4fcDol8VcWWTYZ8JSOUaUk6jlisQ5PEVsanXie73iccL9wJ2iY8Ozd5PUfsQqHCNEODpIQT6BYViQaHWtVq2IWHCYipaxlZL/f3p/cmmdpsGv/sLkAAAAgHRSTlP3Gf8YmBgV8I///1acWtL/VAf/AZ3WS////wEVAwQDzXr/Af8CAgT/BAIEDQMB///8///+//7//f7+/v/+/v7//////v/+/////P8A//3/////+/39/f/++v3////+/f3////+//////v///////b/+P//////////A////wT//zWSKQsAAAlNSURBVHja1dyJV9s4AgZwAwXK9L6P6e4ce8/hjMlF4hzGBCcbJ5NkCJmGAIE0G6CUTum2u0Ch86+vfMiWbcmWHJN2v/favvBKnF8+SZad98KpRu5dqOrMw6tXb67njfwTzZs3SStpV366jDgPYR88Y6dgpQ7zi53Xr18vwWSz2Qf3b3w5p6rf3TO5nPGPhrbJeSf5DYH80yUnSO51u+BafoPJzn8N4F+i7Bn14up6fl0Pnp6caN2kspO+ZSPoJUeyeuZ/2/96Sp2z2RfqzM31dR91MvkpB3kyyd41hp3N7s/Pz6lTkH2hPlxfX1tzqD9TNm3bJSwbNL5/Q3cD9jNEjWcn/dif4yAvkdjZfeA+1dg/qDMA7S4bZWf+39glMhu458C6xv14Aeb1WOz058Yu+bGz+w/mTp9yz9SrunrNqUbYGSd7Au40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"
}, T = [
  ["mada", "mada"],
  ["applepay", "Apple Pay"],
  ["stcpay", "STC Pay"],
  ["tabby", "Tabby"],
  ["tamara", "Tamara"],
  ["mastercard", "Mastercard"],
  ["googlepay", "Google Pay"]
], J = ["mada", "applepay", "stcpay", "tabby", "mastercard"];
function B(t, e) {
  const i = `lp-star-${e.replace("#", "")}`;
  return n`<span class="stars" aria-hidden="true">
    ${[0, 1, 2, 3, 4].map((r) => {
    const o = Math.round(Math.max(0, Math.min(1, t - r)) * 100);
    return n`<svg viewBox="0 0 20 20">
        <defs>
          <linearGradient id="${i}-${o}">
            <stop offset="${o}%" stop-color="${e}"></stop>
            <stop offset="${o}%" stop-color="#d1d5db"></stop>
          </linearGradient>
        </defs>
        <path
          fill="url(#${i}-${o})"
          d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"
        ></path>
      </svg>`;
  })}
  </span>`;
}
function _() {
  return Array.from(document.querySelectorAll("body *")).find((t) => /^SALLA-HERO(-|$)/.test(t.tagName));
}
function $(t, e = "start") {
  var r;
  const i = (r = window.matchMedia) == null ? void 0 : r.call(window, "(prefers-reduced-motion: reduce)").matches;
  t.scrollIntoView({ behavior: i ? "auto" : "smooth", block: e });
}
function K() {
  const t = document.querySelector("section.s-block--fast-checkout");
  if (t) return t;
  const e = document.querySelector("salla-mini-checkout-widget");
  return (e == null ? void 0 : e.closest("section")) ?? e;
}
function ee() {
  for (const t of Array.from(document.querySelectorAll("salla-quick-buy"))) {
    const e = t.closest("div.fixed");
    if (!e || e.offsetWidth === 0 || getComputedStyle(e).display === "none") continue;
    const i = Array.from(e.querySelectorAll("button")).find(
      (r) => !r.closest("salla-quick-buy") && r.offsetWidth > 0
    );
    if (i) return i;
  }
  return null;
}
function D(t, e) {
  if (!(e > 1)) return;
  const i = t.querySelector("salla-quantity-input");
  if (typeof (i == null ? void 0 : i.setValue) == "function") {
    i.setValue(e);
    return;
  }
  const r = t.querySelector('input[name="quantity"]');
  r && (r.value = String(e), r.dispatchEvent(new Event("input", { bubbles: !0 })), r.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function te() {
  const t = document.getElementById("bundle-pro-widget");
  return t && t.childElementCount > 0 && t.offsetHeight > 0 ? t : null;
}
function ie(t) {
  const e = _(), i = e == null ? void 0 : e.dataset.wahajLink;
  if ((e == null ? void 0 : e.dataset.wahajAction) === "link" && i) {
    window.location.href = i;
    return;
  }
  const r = te();
  if (r) {
    $(r, "center");
    return;
  }
  const o = K();
  if (o) {
    D(o, Number((e == null ? void 0 : e.dataset.wahajQty) || 1)), $(o);
    return;
  }
  const s = ee();
  if (s) {
    s.click();
    const a = Number((e == null ? void 0 : e.dataset.wahajQty) || 1);
    if (a > 1) {
      let c = 0;
      const d = window.setInterval(() => {
        var b;
        const h = (b = document.querySelector("salla-mini-checkout-widget")) == null ? void 0 : b.closest("div.fixed");
        h != null && h.querySelector("salla-quantity-input") ? (window.clearInterval(d), D(h, a)) : ++c > 30 && window.clearInterval(d);
      }, 100);
    }
    return;
  }
  e ? $(e) : window.scrollTo({ top: 0, behavior: "smooth" });
}
function re(t, e) {
  const i = G(t.cta_color), r = T.map(([o]) => o).filter((o) => v(t[`pay_${o}`], J.includes(o)));
  return {
    enabled: v(t.show_cta, e.enabled ?? !0),
    text: f(t.cta_text, e.text),
    note: f(t.cta_note, ""),
    bg: i,
    fg: R(i),
    action: I(t.cta_action, "scroll"),
    link: y(t.cta_link),
    showRating: v(t.show_rating, !0),
    rating: L(t.rating_value, 4.8, 0, 5),
    ratingCount: f(t.rating_count, "5000"),
    starsColor: w(t.stars_color, "#f5a623"),
    payments: T.filter(([o]) => r.includes(o))
  };
}
function oe(t, e = "") {
  if (!t.enabled) return l;
  const i = `background:${t.bg};color:${t.fg}`, r = t.action === "link" && t.link ? n`<a class="cta-btn" style="${i}" href="${t.link}">${t.text}</a>` : n`<button class="cta-btn" type="button" style="${i}" @click=${() => ie()}>${t.text}</button>`;
  return n`<div class="cta-block ${e}">
    ${t.showRating ? n`<div class="cta-rating">
          ${B(t.rating, t.starsColor)}
          <span class="sr-only">${p("rating", { value: t.rating })}</span>
          <strong aria-hidden="true">${t.rating}</strong>
          ${t.ratingCount ? n`<span>· ${p("reviews", { count: t.ratingCount })}</span>` : l}
        </div>` : l}
    ${r}
    ${t.note ? n`<p class="cta-note">${t.note}</p>` : l}
    ${t.payments.length ? n`<ul class="pay" aria-label="${p("securePayment")}">
          ${t.payments.map(
    ([o, s]) => n`<li><img src="${Q[o]}" alt="${s}" loading="lazy" decoding="async" /></li>`
  )}
        </ul>` : l}
  </div>`;
}
function W(t, e, i, r) {
  const o = t == null ? void 0 : t.querySelector(e);
  if (!o) return;
  const s = Math.max(o.clientWidth * 0.8, 240);
  o.scrollBy({ left: s * i * (r ? -1 : 1), behavior: "smooth" });
}
const M = n`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`, N = n`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`, ne = /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/;
function z(t) {
  if (!t) return null;
  const e = t.match(ne);
  if (e) {
    const s = /\/shorts\//.test(t);
    return {
      kind: "youtube",
      embed: `https://www.youtube-nocookie.com/embed/${e[1]}?autoplay=1&rel=0&playsinline=1&modestbranding=1`,
      // oar2 is the portrait thumbnail YouTube makes for shorts; hq720 is the 16:9 one.
      poster: `https://i.ytimg.com/vi/${e[1]}/${s ? "oar2" : "hq720"}.jpg`,
      vertical: s
    };
  }
  const i = t.match(/tiktok\.com\/.*\/video\/(\d+)/) || t.match(/tiktok\.com\/(?:player\/v1|embed(?:\/v2)?)\/(\d+)/);
  if (i) return { kind: "tiktok", embed: V(i[1]), poster: "", vertical: !0 };
  if (/(?:vm|vt)\.tiktok\.com\/|tiktok\.com\/t\//.test(t)) return { kind: "tiktok", embed: "", poster: "", vertical: !0 };
  const r = t.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (r) return { kind: "vimeo", embed: `https://player.vimeo.com/video/${r[1]}?autoplay=1&dnt=1`, poster: "", vertical: !1 };
  const o = t.match(/instagram\.com\/(?:reels?|p|tv)\/([\w-]+)/);
  return o ? { kind: "instagram", embed: `https://www.instagram.com/reel/${o[1]}/embed/`, poster: "", vertical: !0 } : /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(t) ? { kind: "file", embed: "", poster: "", vertical: !0 } : null;
}
function V(t) {
  return `https://www.tiktok.com/player/v1/${t}?autoplay=1&rel=0&description=0&music_info=0`;
}
const P = /* @__PURE__ */ new Map();
function ae(t, e) {
  const i = { poster: e.poster, embed: e.embed };
  if (e.kind !== "tiktok" && e.kind !== "vimeo") return Promise.resolve(i);
  if (!P.has(t)) {
    const r = e.kind === "tiktok" ? `https://www.tiktok.com/oembed?url=${encodeURIComponent(t)}` : `https://vimeo.com/api/oembed.json?width=720&url=${encodeURIComponent(t)}`;
    P.set(
      t,
      fetch(r).then((o) => o.ok ? o.json() : {}).then((o) => {
        const s = typeof o.thumbnail_url == "string" ? o.thumbnail_url : "", a = typeof o.embed_product_id == "string" ? o.embed_product_id : "", c = Number(o.width), d = Number(o.height);
        return {
          poster: s,
          embed: e.embed || (a ? V(a) : ""),
          vertical: e.kind === "vimeo" && c && d ? d > c : void 0
        };
      }).catch(() => i)
    );
  }
  return P.get(t);
}
const se = () => [
  { avatar: "", name: u("سارة القحطاني"), rating: 5, text: u("من أفضل المنتجات اللي جربتها، النتيجة واضحة والتغليف فخم."), verified: !0 },
  { avatar: "", name: u("عبدالله الشمري"), rating: 5, text: u("وصلني الطلب بسرعة والجودة أعلى من توقعاتي. أكيد بكرر الطلب."), verified: !0 },
  { avatar: "", name: u("نورة العتيبي"), rating: 4, text: u("تجربة ممتازة وخدمة العملاء متعاونين جداً."), verified: !0 },
  { avatar: "", name: u("فهد الدوسري"), rating: 5, text: u("يستاهل كل ريال، أنصح فيه أهلي وأصحابي."), verified: !0 }
], k = class k extends Z {
  constructor() {
    super(), this.seen = !1, this.playing = -1, this.posters = {};
  }
  connectedCallback() {
    super.connectedCallback(), "IntersectionObserver" in window ? (this.observer = new IntersectionObserver(
      (e) => {
        var i;
        e.some((r) => r.isIntersecting) && (this.seen = !0, (i = this.observer) == null || i.disconnect(), this.loadPosters());
      },
      { rootMargin: "400px" }
    ), this.observer.observe(this)) : this.seen = !0;
  }
  disconnectedCallback() {
    var e;
    super.disconnectedCallback(), (e = this.observer) == null || e.disconnect();
  }
  updated(e) {
    e.has("config") && this.seen && this.loadPosters();
    const i = this.renderRoot.querySelector("dialog.player");
    i && !i.open && (typeof i.showModal == "function" ? i.showModal() : i.setAttribute("open", ""));
  }
  loadPosters() {
    for (const e of this.data.videos) {
      const i = z(e.url);
      !i || this.posters[e.url] || ae(e.url, i).then((r) => {
        (r.poster || r.embed !== i.embed || r.vertical !== void 0) && (this.posters = { ...this.posters, [e.url]: r });
      });
    }
  }
  info(e) {
    const i = z(e.url) || { kind: "file", embed: "", poster: "", vertical: !0 }, r = this.posters[e.url];
    return {
      ...i,
      embed: (r == null ? void 0 : r.embed) || i.embed,
      poster: e.cover || (r == null ? void 0 : r.poster) || i.poster,
      vertical: (r == null ? void 0 : r.vertical) ?? i.vertical
    };
  }
  open(e, i) {
    const r = this.info(e);
    if (!z(e.url) || !r.embed && r.kind !== "file") {
      window.open(e.url, "_blank", "noopener");
      return;
    }
    this.playing = i;
  }
  close() {
    const e = this.renderRoot.querySelector("dialog.player");
    e != null && e.open && typeof e.close == "function" && e.close();
    const i = this.playing;
    this.playing = -1, this.updateComplete.then(() => {
      var r;
      return (r = this.renderRoot.querySelectorAll(".video")[i]) == null ? void 0 : r.focus();
    });
  }
  get data() {
    const e = this.config || {}, i = E(e.reviews), r = e.reviews !== void 0 && e.reviews !== null ? i.map((a) => ({
      avatar: y(m(a, "reviews", "avatar")),
      name: g(m(a, "reviews", "name")).trim(),
      rating: L(m(a, "reviews", "rating"), 5, 1, 5),
      text: g(m(a, "reviews", "text")).trim(),
      verified: v(m(a, "reviews", "verified"), !0)
    })).filter((a) => a.text) : se(), o = E(e.videos).map((a) => ({
      url: y(m(a, "videos", "url")),
      cover: y(m(a, "videos", "cover")),
      caption: g(m(a, "videos", "caption")).trim()
    })).filter((a) => a.url), s = E(e.photos).map((a) => y(m(a, "photos", "image"))).filter(Boolean);
    return {
      bg: w(e.bg_color, "#ffffff"),
      title: f(e.heading, u("آراء عملائنا")),
      subtitle: f(e.subheading, u("أكثر من 5000 عميل جرّبوا المنتج، وهذه بعض تجاربهم.")),
      starsColor: w(e.reviews_stars_color ?? e.stars_color, "#f5a623"),
      showReviews: v(e.show_reviews, !0),
      reviews: r,
      showVideos: v(e.show_videos, !0),
      videosTitle: f(e.videos_title, ""),
      videos: o,
      showPhotos: v(e.show_photos, !0),
      photosTitle: f(e.photos_title, ""),
      photos: s,
      cta: re(e, { text: u("انضم لعملائنا السعداء") })
    };
  }
  nav(e, i) {
    const r = this.renderRoot;
    return n`
      <button class="nav prev" type="button" aria-label="${p("previous")}" @click=${() => W(r, e, -1, i)}>
        ${i ? N : M}
      </button>
      <button class="nav next" type="button" aria-label="${p("next")}" @click=${() => W(r, e, 1, i)}>
        ${i ? M : N}
      </button>
    `;
  }
  renderReview(e, i) {
    const r = e.name.trim().charAt(0) || "★";
    return n`<article class="review">
      <div class="who">
        ${e.avatar ? n`<img class="avatar" src="${S(e.avatar, 160)}" alt="${e.name}" loading="lazy" decoding="async" />` : n`<span class="avatar initial" aria-hidden="true">${r}</span>`}
        <div>
          ${e.name ? n`<div class="name">${e.name}</div>` : l}
          ${e.verified ? n`<span class="verified">✓ ${p("verified")}</span>` : l}
        </div>
      </div>
      <div>${B(e.rating, i)}<span class="sr-only">${p("rating", { value: e.rating })}</span></div>
      <p>${e.text}</p>
    </article>`;
  }
  renderVideo(e, i) {
    const r = this.info(e), o = e.caption || p("play"), s = { youtube: "YouTube", tiktok: "TikTok", vimeo: "Vimeo", instagram: "Instagram", file: "" }[r.kind], a = !r.poster && r.kind !== "file";
    return n`<button class="video ${a ? "blank" : ""}" type="button" aria-label="${o}" aria-haspopup="dialog" @click=${() => this.open(e, i)}>
      ${r.poster ? n`<img
            src="${r.poster}"
            alt=""
            loading="lazy"
            decoding="async"
            @error=${(c) => {
      const d = c.target, h = d.src.match(/i\.ytimg\.com\/vi\/([\w-]{11})\/(?!hqdefault)/);
      h && (d.src = `https://i.ytimg.com/vi/${h[1]}/hqdefault.jpg`);
    }}
          />` : r.kind === "file" ? n`<video src="${e.url}#t=0.1" preload="metadata" muted playsinline tabindex="-1" aria-hidden="true"></video>` : l}
      ${s ? n`<span class="src" aria-hidden="true">${s}</span>` : l}
      <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg></span>
      ${e.caption ? n`<span class="caption">${e.caption}</span>` : l}
    </button>`;
  }
  renderPlayer(e) {
    const i = this.info(e), r = e.caption || p("play");
    return n`<dialog
      class="player"
      aria-label="${r}"
      @cancel=${(o) => {
      o.preventDefault(), this.close();
    }}
      @click=${(o) => {
      const s = o.target;
      (s.classList.contains("player") || s.classList.contains("player-wrap")) && this.close();
    }}
    >
      <div class="player-wrap">
        <div class="frame ${i.vertical ? "v" : "h"}">
          ${i.embed ? n`<iframe
                src="${i.embed}"
                title="${r}"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowfullscreen
                referrerpolicy="strict-origin-when-cross-origin"
              ></iframe>` : n`<video src="${e.url}" controls autoplay playsinline></video>`}
        </div>
        ${e.caption ? n`<p class="player-caption">${e.caption}</p>` : l}
      </div>
      <button class="x" type="button" aria-label="${p("close")}" @click=${() => this.close()} autofocus>×</button>
    </dialog>`;
  }
  render() {
    const e = this.data, i = Y(), r = i === "rtl", o = e.showReviews && e.reviews.length > 0, s = e.showVideos && e.videos.length > 0, a = e.showPhotos && e.photos.length > 0;
    return !o && !s && !a && !e.cta.enabled ? l : n`
      <section class="section" dir="${i}" style="background:${e.bg}" aria-label="${e.title || l}">
        <div class="container">
          ${e.title || e.subtitle ? n`<div class="head">
                ${e.title ? n`<h2>${e.title}</h2>` : l}
                ${e.subtitle ? n`<p>${e.subtitle}</p>` : l}
              </div>` : l}

          ${o ? n`<div class="block scroller">
                <div class="track reviews-track">${e.reviews.map((c) => this.renderReview(c, e.starsColor))}</div>
                ${e.reviews.length > 3 ? this.nav(".reviews-track", r) : l}
              </div>` : l}

          ${s ? n`<div class="block">
                ${e.videosTitle ? n`<h3 class="block-title">${e.videosTitle}</h3>` : l}
                <div class="scroller">
                  <div class="track videos-track">${e.videos.map((c, d) => this.renderVideo(c, d))}</div>
                  ${e.videos.length > 4 ? this.nav(".videos-track", r) : l}
                </div>
                ${this.playing >= 0 && e.videos[this.playing] ? this.renderPlayer(e.videos[this.playing]) : l}
              </div>` : l}

          ${a ? n`<div class="block photos">
                ${e.photosTitle ? n`<h3 class="block-title">${e.photosTitle}</h3>` : l}
                <div class="track">
                  ${e.photos.map(
      (c) => n`<img class="photo" src="${S(c || F, 600)}" alt="" loading="lazy" decoding="async" />`
    )}
                </div>
              </div>` : l}

          ${oe(e.cta)}
        </div>
      </section>
    `;
  }
};
k.properties = {
  config: { type: Object },
  playing: { state: !0 },
  posters: { state: !0 }
}, k.styles = [
  U,
  H`
      .block + .block { margin-top: 2.5rem; }
      .block-title { margin: 0 0 1rem; font-size: 1.15rem; font-weight: 700; color: var(--lp-heading); }

      .review {
        width: min(320px, 82vw); background: #fff; border: 1px solid #eef0f2; border-radius: var(--lp-radius);
        padding: 1.4rem; display: flex; flex-direction: column; gap: 0.75rem;
      }
      .who { display: flex; align-items: center; gap: 0.75rem; }
      .avatar { width: 48px; height: 48px; border-radius: 50%; object-fit: cover; flex: 0 0 auto; background: #e5e7eb; }
      .initial { display: grid; place-items: center; font-weight: 700; font-size: 1.1rem; }
      .name { font-weight: 700; color: var(--lp-heading); }
      .verified { display: inline-flex; align-items: center; gap: 0.25rem; font-size: 0.8rem; color: #047857; }
      .review p { margin: 0; color: #374151; line-height: 1.75; }

      .video {
        position: relative; width: min(220px, 60vw); aspect-ratio: 9 / 16; border-radius: var(--lp-radius);
        overflow: hidden; background: #111827; padding: 0; border: 0; cursor: pointer; color: #fff; display: block;
      }
      .video img, .video video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; pointer-events: none; }
      .video.blank { background: radial-gradient(120% 80% at 30% 20%, #374151, #111827 70%); }
      .video .play {
        position: absolute; inset: 0; margin: auto; width: 60px; height: 60px; border-radius: 50%;
        background: rgba(255, 255, 255, 0.92); display: grid; place-items: center; color: #111827;
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25); transition: transform 0.15s;
      }
      .video:hover .play { transform: scale(1.08); }
      .video .play svg { width: 24px; height: 24px; margin-inline-start: 3px; }
      .video .src {
        position: absolute; top: 0.6rem; inset-inline-start: 0.6rem; font-size: 0.7rem; font-weight: 700;
        background: rgba(0, 0, 0, 0.55); padding: 2px 8px; border-radius: 999px;
      }
      .video .caption {
        position: absolute; inset-inline: 0; bottom: 0; padding: 2rem 0.85rem 0.85rem; font-size: 0.9rem; text-align: start;
        background: linear-gradient(to top, rgba(0, 0, 0, 0.75), transparent);
      }
      .video:focus-visible { outline: 3px solid #111827; outline-offset: 3px; }

      dialog.player {
        border: 0; padding: 0; background: transparent; max-width: none; max-height: none;
        width: 100vw; height: 100vh; height: 100dvh; margin: 0; inset: 0; overflow: hidden;
      }
      dialog.player::backdrop { background: rgba(0, 0, 0, 0.92); }
      .player-wrap { position: absolute; inset: 0; display: grid; place-items: center; padding: 3.5rem 1rem 1rem; }
      .frame { position: relative; background: #000; border-radius: 14px; overflow: hidden; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5); }
      .frame.v { aspect-ratio: 9 / 16; height: min(100%, 88dvh, calc((100vw - 2rem) * 16 / 9)); }
      .frame.h { aspect-ratio: 16 / 9; width: min(100%, 1000px, calc((100dvh - 5rem) * 16 / 9)); }
      .frame iframe, .frame video { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; background: #000; }
      .x {
        position: absolute; top: 0.75rem; inset-inline-end: 0.75rem; width: 44px; height: 44px; border-radius: 50%; border: 0;
        background: rgba(255, 255, 255, 0.95); color: #111827; font-size: 1.6rem; line-height: 1; cursor: pointer; display: grid; place-items: center;
      }
      .x:focus-visible { outline: 3px solid #fff; outline-offset: 3px; }
      .player-caption { position: absolute; bottom: 0.75rem; inset-inline: 1rem; text-align: center; color: #fff; font-size: 0.95rem; }

      .photos .photo { width: min(180px, 42vw); aspect-ratio: 1; border-radius: 12px; object-fit: cover; background: #e5e7eb; }
    `
];
let x = k;
typeof x < "u" && x.registerSallaComponent("salla-lp-social-proof");
export {
  x as default
};
