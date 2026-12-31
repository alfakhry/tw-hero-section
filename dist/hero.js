import { html as s, LitElement as dt, render as ut, nothing as h, css as ht } from "lit";
function O() {
  var e, i, r, n, o, c, l, d, p;
  const a = window, t = ((r = (i = (e = a.salla) == null ? void 0 : e.lang) == null ? void 0 : i.getLocale) == null ? void 0 : r.call(i)) || ((c = (o = (n = a.Salla) == null ? void 0 : n.lang) == null ? void 0 : o.getLocale) == null ? void 0 : c.call(o)) || ((p = (d = (l = a.salla) == null ? void 0 : l.config) == null ? void 0 : d.get) == null ? void 0 : p.call(d, "user.language_code"));
  return String(t || document.documentElement.lang || "ar").slice(0, 2).toLowerCase();
}
function W() {
  var t;
  const a = (document.documentElement.getAttribute("dir") || ((t = document.body) == null ? void 0 : t.getAttribute("dir")) || "").toLowerCase();
  return a === "rtl" || a === "ltr" ? a : ["ar", "he", "fa", "ur"].includes(O()) ? "rtl" : "ltr";
}
const H = {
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
function y(a, t = {}) {
  let i = (H[O()] || H.en)[a] ?? H.en[a] ?? a;
  return Object.entries(t).forEach(([r, n]) => i = i.replace(`{${r}}`, String(n))), i;
}
function v(a) {
  if (a == null) return "";
  if (typeof a == "string") return a;
  if (typeof a == "number") return String(a);
  if (typeof a == "object") {
    const t = a;
    return t[O()] || t.ar || t.en || Object.values(t).find((e) => typeof e == "string" && e) || "";
  }
  return "";
}
function k(a, t) {
  return a == null || a === "" ? t : Array.isArray(a) ? a.length > 0 : !(a === !1 || a === 0 || a === "0" || a === "false");
}
function _(a, t) {
  const e = v(a).trim();
  return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(e) ? e : t;
}
const nt = /^(https:\/\/(?:cdn\.salla\.sa|cdn\.files\.salla\.network))\/(?!cdn-cgi\/)(.+)$/i;
function E(a, t) {
  const e = nt.exec(a || "");
  return e ? `${e[1]}/cdn-cgi/image/width=${Math.round(t)},format=auto/${e[2]}` : a;
}
function pt(a, t) {
  if (nt.test(a || ""))
    return t.map((e) => `${E(a, e)} ${e}w`).join(", ");
}
const X = "#1a8917";
function ft() {
  try {
    const a = getComputedStyle(document.documentElement).getPropertyValue("--color-primary").trim();
    return /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(a) ? a : "";
  } catch {
    return "";
  }
}
function Q(a) {
  const t = _(a, "");
  return t && t.toLowerCase() !== X ? t : ft() || X;
}
function R(a, t, e = -1 / 0, i = 1 / 0) {
  const r = Number.parseFloat(v(a));
  return Number.isFinite(r) ? Math.min(i, Math.max(e, r)) : t;
}
function q(a, t) {
  const e = Array.isArray(a) ? a[0] : a;
  if (e && typeof e == "object") {
    const i = e.value ?? e.key ?? e.id;
    return i ? String(i) : t;
  }
  return e ? String(e) : t;
}
function V(a) {
  return Array.isArray(a) ? a.filter((t) => t && typeof t == "object") : [];
}
function $(a, t, e) {
  if (a[e] !== void 0 && a[e] !== "") return a[e];
  const i = a[`${t}.${e}`];
  return i !== void 0 ? i : a[e];
}
function C(a) {
  const t = v(a).trim();
  if (!t) return "";
  if (t.startsWith("#")) return t;
  if (t.startsWith("/")) return /^\/[\/\\]/.test(t) ? "" : t;
  try {
    const e = new URL(t);
    return e.protocol === "https:" || e.protocol === "http:" ? e.href : "";
  } catch {
    return "";
  }
}
function U(a, t) {
  let e = a.replace("#", "");
  e.length === 3 && (e = e.split("").map((r) => r + r).join(""));
  const i = Number.parseInt(e, 16);
  return `rgba(${i >> 16 & 255},${i >> 8 & 255},${i & 255},${t})`;
}
function J(a) {
  let t = a.replace("#", "");
  t.length === 3 && (t = t.split("").map((c) => c + c).join(""));
  const e = Number.parseInt(t, 16), [i, r, n] = [e >> 16 & 255, e >> 8 & 255, e & 255].map((c) => {
    const l = c / 255;
    return l <= 0.03928 ? l / 12.92 : ((l + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * i + 0.7152 * r + 0.0722 * n > 0.45 ? "#111827" : "#ffffff";
}
const st = "https://cdn.salla.network/fonts/sallaicons.css?v=2.0.5";
function mt() {
  if (Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(
    (e) => e.href.includes("sallaicons")
  )) return;
  const t = document.createElement("link");
  t.rel = "stylesheet", t.href = st, document.head.appendChild(t);
}
const gt = "https://cdn.salla.network/images/placeholder.png", wt = {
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
function B(a) {
  return O() === "ar" ? a : wt[a] ?? a;
}
const bt = {
  tabby: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%235AFEAE' d='M54.3 35H15.7C11.982 35 9 32.05 9 28.44v-7.88C9 16.92 12.014 14 15.7 14h38.6c3.719 0 6.7 2.95 6.7 6.56v7.88c0 3.61-2.981 6.56-6.7 6.56'/%3E%3Cpath fill='%23292929' d='m51.639 20.749-2.661 9.95v.032h2.084l2.66-9.95H51.64zm-32.893 5.65c-.32.157-.641.22-.994.22-.737 0-1.154-.126-1.218-.722v-5.085l-1.86.22c1.25-.252 1.956-1.193 1.956-2.166v-.597h-2.084v2.794l-.128.031v5.148c.064 1.444 1.058 2.323 2.629 2.323a4.2 4.2 0 0 0 1.667-.345z'/%3E%3Cpath fill='%23292929' d='m19.067 20.372-5.835.88v1.443l5.835-.879zm0 2.135-5.835.879v1.38l5.835-.878zm6.54.659c-.096-1.601-1.122-2.574-2.79-2.574-.961 0-1.763.377-2.308 1.067s-.833 1.695-.833 2.92.288 2.228.833 2.919 1.347 1.036 2.309 1.036c1.667 0 2.693-.942 2.789-2.574v2.417h2.084V20.78l-2.084.314zm.128 1.412c0 1.413-.77 2.355-1.956 2.355-1.218 0-1.955-.88-1.955-2.355s.737-2.354 1.955-2.354c.578 0 1.09.22 1.443.66.32.407.513 1.004.513 1.694m8.015-3.986c-1.667 0-2.693.942-2.79 2.574v-4.614l-2.083.314v9.51h2.084V25.96c.096 1.632 1.122 2.574 2.789 2.574 1.955 0 3.142-1.476 3.142-3.956s-1.187-3.986-3.142-3.986m-.93 6.34c-1.186 0-1.956-.91-1.956-2.354 0-.69.193-1.287.513-1.695q.53-.66 1.443-.659c1.218 0 1.956.88 1.956 2.354 0 1.476-.738 2.355-1.956 2.355m9.714-6.34c-1.667 0-2.693.942-2.79 2.574v-4.614l-2.083.314v9.51h2.084V25.96c.096 1.632 1.122 2.574 2.789 2.574 1.956 0 3.142-1.476 3.142-3.956s-1.186-3.986-3.142-3.986m-.93 6.34c-1.186 0-1.955-.91-1.955-2.354 0-.69.192-1.287.513-1.695q.528-.66 1.442-.659c1.219 0 1.956.88 1.956 2.354 0 1.476-.737 2.355-1.956 2.355m4.072-6.183h2.212l1.795 7.628h-1.987zm9.746.785v-.597h-.257v-.125h.674v.125h-.257v.597zm.449 0v-.754h.256l.128.346c.032.094.064.125.064.156 0-.03.032-.062.065-.156l.128-.346h.256v.754h-.16v-.597l-.224.597h-.16l-.193-.597v.597z'/%3E%3C/svg%3E",
  mada: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cg clip-path='url(%23a)'%3E%3Cpath fill='%2384B740' d='M31.15 26.11H10v8.874h21.15z'/%3E%3Cpath fill='%23259BD6' d='M31.15 14H10v8.883h21.15z'/%3E%3Cpath fill='%2327292D' d='m52.3 33.18-.093.025c-.327.079-.446.11-.685.11-.553 0-1.206-.356-1.206-2.032 0-.863.113-2.01 1.143-2.01h.006c.176.016.377.04.754.182l.082.032zm.17-8.36-.17.04v3.1l-.15-.055-.044-.016c-.17-.063-.559-.205-.936-.205-2.06 0-2.493 1.961-2.493 3.606 0 2.255 1.005 3.552 2.757 3.552.741 0 1.288-.095 1.84-.325.509-.205.69-.498.69-1.123v-8.898c-.489.11-.998.222-1.494.324m5.954 8.416-.088.032-.314.103c-.295.095-.56.15-.76.15-.484 0-.773-.3-.773-.815 0-.332.12-.894.911-.894h1.024zm-.723-5.592c-.634 0-1.287.143-2.097.459l-.528.198.176 1.502.515-.213c.54-.222 1.212-.364 1.715-.364.226 0 .916 0 .916.941v.412h-.96c-1.752 0-2.562.703-2.562 2.214 0 1.29.747 2.065 2.003 2.065.39 0 .93-.095 1.394-.238l.025-.008.025.008.157.032c.49.11.999.221 1.495.34v-4.935c0-1.598-.766-2.413-2.274-2.413m-11.479 5.592-.088.032-.314.103c-.295.095-.553.15-.76.15-.483 0-.772-.3-.772-.815 0-.332.12-.894.904-.894h1.024zm-.716-5.592c-.64 0-1.287.143-2.097.459l-.528.198.176 1.502.515-.213c.54-.222 1.212-.364 1.714-.364.226 0 .917 0 .917.941v.412h-.96c-1.753 0-2.57.703-2.57 2.214 0 1.29.748 2.065 2.01 2.065.39 0 .93-.095 1.395-.238l.025-.008.025.008.15.032c.497.11.999.221 1.495.348v-4.936c.006-1.613-.76-2.42-2.267-2.42m-5.896.016c-.798 0-1.458.332-1.703.474l-.062.04-.057-.055c-.339-.309-.835-.467-1.526-.467-.61 0-1.18.11-1.802.34-.534.206-.741.53-.741 1.14v5.639h1.67v-5.213l.082-.031c.339-.143.54-.167.735-.167.483 0 .728.325.728.957v4.462h1.645V30.23c0-.268-.044-.427-.05-.458l-.056-.135.113-.063a1.64 1.64 0 0 1 .816-.214c.333 0 .728.167.728.957v4.462h1.64v-4.667c0-1.653-.704-2.452-2.16-2.452m17.583-7.87a4.6 4.6 0 0 1-.974-.11l-.094-.025V16.61c0-.253-.037-.411-.044-.435l-.05-.126.107-.056c.025-.016.05-.024.081-.04l.02-.015.112-.048c.02-.008.032-.015.044-.015.37-.127.71-.111.86-.127h.007c1.024 0 1.143 1.147 1.143 2.01-.006 1.676-.666 2.032-1.212 2.032M57.187 14h-.044c-.961 0-1.947.332-2.299.98-.188.317-.295.713-.301 1.18v3.14c0 .268-.044.371-.05.395l-.057.134h-3.033v-2.183h-.006c-.038-2.301-1.118-3.567-2.682-3.567H47.19c-.063.562-.113.957-.176 1.519h1.52c.797 0 1.218.854 1.218 2.167v2.199l-.106-.071a.9.9 0 0 0-.358-.064h-2.625c-.05.42-.113.965-.182 1.511h8.07c.275-.071.596-.134.872-.19.408.253 1.168.388 1.69.388 1.751 0 2.888-1.48 2.888-3.757-.006-2.254-1.105-3.733-2.813-3.781m-14.15 8.266h.075c1.752 0 2.569-.728 2.569-2.524 0-1.289-.748-2.317-2.003-2.317h-1.614c-.484 0-.773-.348-.773-.934 0-.395.12-.885.91-.885h3.53c.075-.578.113-.942.182-1.519h-3.667c-1.708 0-2.569.902-2.569 2.404 0 1.488.748 2.263 2.004 2.263h1.613c.484 0 .773.482.773.988 0 .333-.12 1.02-.904 1.02h-.27l-5.169-.015h-.942c-.797 0-1.356-.57-1.356-1.89v-.91c0-1.376.433-2.23 1.356-2.23h1.533c.069-.586.113-.958.175-1.511H36.4c-1.563 0-2.644 1.32-2.681 3.622v1.029c.037 2.301 1.118 3.4 2.681 3.4h1.526l2.801.009z'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='a'%3E%3Cpath fill='%23fff' d='M10 14h50v21H10z'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E",
  mastercard: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%23ED0006' fill-rule='evenodd' d='M35.5 34.314a13.5 13.5 0 0 1-8.852 3.298C19.11 37.612 13 31.43 13 23.806S19.11 10 26.648 10c3.378 0 6.469 1.242 8.852 3.298A13.5 13.5 0 0 1 44.353 10C51.89 10 58 16.181 58 23.806s-6.11 13.806-13.647 13.806c-3.379 0-6.47-1.242-8.853-3.298' clip-rule='evenodd'/%3E%3Cpath fill='%23F9A000' fill-rule='evenodd' d='M35.5 34.314a13.84 13.84 0 0 0 4.795-10.508A13.84 13.84 0 0 0 35.5 13.298 13.5 13.5 0 0 1 44.352 10C51.89 10 58 16.181 58 23.806s-6.11 13.806-13.648 13.806a13.5 13.5 0 0 1-8.852-3.298' clip-rule='evenodd'/%3E%3Cpath fill='%23FF5E00' fill-rule='evenodd' d='M35.5 13.298a13.84 13.84 0 0 1 4.795 10.508A13.84 13.84 0 0 1 35.5 34.314a13.84 13.84 0 0 1-4.795-10.508c0-4.208 1.86-7.976 4.795-10.508' clip-rule='evenodd'/%3E%3C/svg%3E",
  applepay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%23000' fill-rule='evenodd' d='M16.692 17.866c.94.08 1.88-.476 2.468-1.18.578-.723.96-1.695.862-2.686-.832.04-1.86.555-2.448 1.279-.539.624-1 1.635-.882 2.587m11.183 12.767V15.18h5.73c2.957 0 5.023 2.061 5.023 5.075 0 3.013-2.106 5.095-5.102 5.095h-3.28v5.283zm-7.863-12.579c-.828-.048-1.584.252-2.194.495-.393.156-.726.288-.979.288-.284 0-.63-.139-1.019-.295-.51-.205-1.092-.44-1.703-.428-1.4.02-2.703.822-3.418 2.101-1.469 2.558-.382 6.344 1.038 8.426.696 1.03 1.528 2.16 2.625 2.121.482-.018.83-.167 1.188-.322.414-.177.844-.362 1.514-.362.648 0 1.059.18 1.453.352.375.165.735.322 1.27.312 1.136-.02 1.85-1.03 2.546-2.061a9.1 9.1 0 0 0 1.13-2.35l.006-.02-.027-.013c-.25-.116-2.168-1.004-2.186-3.387-.019-2 1.52-3.012 1.762-3.172l.03-.02c-.98-1.466-2.507-1.625-3.036-1.665m22.944 12.698c1.488 0 2.87-.763 3.496-1.972h.049v1.853h2.194v-7.692c0-2.23-1.763-3.668-4.476-3.668-2.516 0-4.377 1.458-4.446 3.46h2.135c.176-.952 1.048-1.576 2.243-1.576 1.449 0 2.262.684 2.262 1.943v.852l-2.957.179c-2.752.168-4.24 1.308-4.24 3.29 0 2.003 1.537 3.331 3.74 3.331m.636-1.833c-1.263 0-2.066-.615-2.066-1.557 0-.971.774-1.536 2.252-1.625l2.635-.169v.872c0 1.448-1.215 2.479-2.82 2.479m12.378 2.319c-.95 2.706-2.037 3.598-4.348 3.598-.176 0-.764-.02-.9-.06v-1.853c.146.02.509.04.695.04 1.047 0 1.635-.446 1.997-1.606l.216-.684-4.015-11.25h2.477l2.791 9.129h.05l2.79-9.13h2.41zM30.245 17.202h2.732c2.057 0 3.232 1.11 3.232 3.063s-1.175 3.073-3.242 3.073h-2.722z' clip-rule='evenodd'/%3E%3C/svg%3E",
  googlepay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cpath fill='%233C4043' fill-rule='evenodd' d='M33.06 31.516v-6.042h3.119c1.277 0 2.356-.428 3.235-1.272l.211-.215a4.35 4.35 0 0 0-.21-6.089 4.45 4.45 0 0 0-3.236-1.296h-5.006v14.914zm0-7.873v-5.21h3.166c.68 0 1.325.262 1.806.738 1.02.999 1.043 2.664.059 3.698a2.45 2.45 0 0 1-1.865.774zm15.37-1.535c-.81-.749-1.911-1.13-3.307-1.13-1.793 0-3.141.666-4.032 1.987l1.664 1.058q.915-1.356 2.497-1.356c.669 0 1.313.25 1.817.702a2.25 2.25 0 0 1 .774 1.7v.44c-.727-.404-1.641-.618-2.767-.618-1.312 0-2.368.31-3.153.94s-1.184 1.463-1.184 2.521a3.17 3.17 0 0 0 1.114 2.498c.738.666 1.676 1 2.778 1 1.301 0 2.333-.584 3.118-1.75h.082v1.416h1.806v-6.291c0-1.32-.399-2.367-1.208-3.117m-5.123 7.529a1.55 1.55 0 0 1-.622-1.249c0-.559.258-1.023.762-1.391.516-.37 1.161-.56 1.923-.56 1.056-.011 1.876.227 2.463.702 0 .81-.317 1.51-.938 2.105a2.98 2.98 0 0 1-2.123.893 2.3 2.3 0 0 1-1.465-.5M53.693 36 60 21.311h-2.05l-2.92 7.327h-.035l-2.99-7.327h-2.05l4.138 9.551L51.747 36z' clip-rule='evenodd'/%3E%3Cpath fill='%234285F4' d='M26.544 24.166c0-.583-.047-1.166-.14-1.736h-7.96v3.294h4.56a3.97 3.97 0 0 1-1.688 2.605v2.14h2.72c1.594-1.486 2.508-3.687 2.508-6.303'/%3E%3Cpath fill='%2334A853' d='M18.444 32.539c2.274 0 4.197-.761 5.592-2.07l-2.72-2.14c-.762.523-1.735.82-2.872.82-2.204 0-4.068-1.51-4.736-3.532h-2.802v2.212c1.43 2.89 4.35 4.71 7.538 4.71'/%3E%3Cpath fill='%23FBBC04' d='M13.708 25.617a5.24 5.24 0 0 1 0-3.283v-2.2h-2.802a8.6 8.6 0 0 0 0 7.683z'/%3E%3Cpath fill='%23EA4335' d='M18.444 18.802a4.5 4.5 0 0 1 3.236 1.284l2.414-2.45a8.08 8.08 0 0 0-5.65-2.224c-3.189 0-6.108 1.832-7.538 4.722l2.802 2.212c.668-2.034 2.532-3.544 4.736-3.544'/%3E%3C/svg%3E",
  stcpay: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='70' height='48' fill='none'%3E%3Crect width='69' height='47' x='.5' y='.5' fill='%23fff' stroke='%23D9D9D9' rx='5.5'/%3E%3Cg clip-path='url(%23a)'%3E%3Cpath fill='%234F008C' d='M14.065 34.992c1.373.069 2.713-.59 3.74-1.837a5.1 5.1 0 0 0 .774-1.572c.177-.59.265-1.222.258-1.86a6 6 0 0 0-.242-1.733 4.9 4.9 0 0 0-.715-1.472c-.728-.935-1.646-1.548-2.633-1.756l-1.848-.49c-.748-.205-1.197-.725-1.197-1.44 0-.95.673-1.603 1.75-1.603.602-.032 1.188.262 1.631.817.25.37.406.838.45 1.337l2.662-.817c-.085-1.035-.434-1.997-.987-2.715-1.016-1.281-2.358-1.97-3.74-1.92-1.289-.055-2.546.55-3.524 1.695a5 5 0 0 0-.834 1.605 6.3 6.3 0 0 0-.288 1.928 5.4 5.4 0 0 0 .204 1.621c.148.516.37.986.656 1.38.701.887 1.569 1.491 2.506 1.746l1.818.593c.913.286 1.317.745 1.317 1.562 0 1.02-.666 1.603-1.766 1.603a1.9 1.9 0 0 1-.996-.214 2.5 2.5 0 0 1-.852-.736c-.291-.4-.462-.936-.478-1.5L9 30.03c.084 1.096.45 2.117 1.032 2.88.537.69 1.17 1.226 1.861 1.576s1.427.51 2.164.466zm20.19-.04a4.34 4.34 0 0 0 2.192-.512c.698-.367 1.337-.918 1.878-1.622.693-.9 1.192-2.04 1.444-3.298l-2.805-1.277a4.15 4.15 0 0 1-.748 1.706c-.527.677-1.229 1.044-1.953 1.02a2.3 2.3 0 0 1-1.152-.296 3.1 3.1 0 0 1-.98-.878c-.59-.921-.897-2.116-.86-3.338-.04-1.238.276-2.448.883-3.37.565-.744 1.323-1.155 2.11-1.143a1.97 1.97 0 0 1 1.023.243c.325.176.621.44.869.778.35.486.607 1.082.748 1.735l2.85-1.306c-.238-1.217-.699-2.33-1.339-3.237-.559-.725-1.218-1.29-1.938-1.666a4.46 4.46 0 0 0-2.259-.52 4.7 4.7 0 0 0-2.34.6c-.743.408-1.42 1.013-1.991 1.78-1.138 1.665-1.767 3.86-1.759 6.138s.654 4.464 1.804 6.114c1.159 1.54 2.714 2.397 4.331 2.39zm-9.665.04c.898.05 1.782-.309 2.514-1.02v-3.493c-.47.44-1.03.67-1.601.654a1 1 0 0 1-.645-.054 1.35 1.35 0 0 1-.551-.46 2.05 2.05 0 0 1-.33-.76 2.5 2.5 0 0 1-.03-.88V14h-3.15v4.421h6.322v4.176h-6.321v7.423c-.044 1.31.292 2.59.935 3.563.386.485.838.859 1.332 1.1a3 3 0 0 0 1.54.31'/%3E%3Cpath fill='%2303BB86' d='M42.846 29.5V18.424h1.363v.876c.216-.36.49-.647.8-.837s.648-.28.987-.26c1.568 0 2.696 1.721 2.696 4.188s-1.091 4.24-2.696 4.24a1.7 1.7 0 0 1-.99-.27 2.46 2.46 0 0 1-.797-.848v4.027zm1.363-8.055v2.014c.128.421.343.782.62 1.036s.6.391.933.393c.908 0 1.51-.936 1.51-2.446s-.602-2.427-1.51-2.427c-.333-.006-.66.126-.937.379s-.492.616-.616 1.04m5.408 2.32c-.021-.604.146-1.194.464-1.642s.763-.718 1.237-.75l2.444-.395v-.394a.8.8 0 0 0-.018-.28.7.7 0 0 0-.112-.241.5.5 0 0 0-.185-.154.4.4 0 0 0-.219-.034h-3.093V18.2h3.093c1.237 0 1.926.768 1.926 2.147v5.623h-1.392v-.985a2.6 2.6 0 0 1-.893.912 1.93 1.93 0 0 1-1.125.27c-.269.036-.54 0-.797-.107a1.9 1.9 0 0 1-.694-.511c-.2-.23-.36-.512-.47-.826a3 3 0 0 1-.166-.998zm2.482.955c.346.01.687-.108.982-.338s.53-.564.68-.962v-.984l-1.863.334c-.518.09-.773.434-.773.985 0 .552.363.985 1.005.985m4.182 3.054h.912c.141.021.283-.04.396-.172.113-.133.19-.326.215-.541l.167-.714-1.925-8.156h1.301l1.194 5.675L59.72 18.2H61l-2.112 9.366c-.289 1.292-.671 1.974-1.597 1.974h-.98z'/%3E%3C/g%3E%3Cdefs%3E%3CclipPath id='a'%3E%3Cpath fill='%23fff' d='M9 14h52v21H9z'/%3E%3C/clipPath%3E%3C/defs%3E%3C/svg%3E",
  tamara: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPYAAABQCAMAAAAdiXgJAAABgFBMVEWfZpafZbWtkrX/nm6aXLmk2fXgZbjia8f+n3cdHCCvhXuiye+mzPHUZLv+oHiOdnGWW7eutPinqsT/AADSZb3TZbz/nnRELDhWUVp0dIT/AP/1eOr/qqp/P79VVaqoy+7dacDQnZn///88Qkt/f39/f/9/v795ipx/v/9///+/P7+cYsT/VVX//wABAAHt2e765LT02M/24cuvZrruyNH1x7PQ5fv417XPd7rutrLMabvT2Pax1vj5p47pqbHpt8/q4vvTl8S3dbyxyezPhbvQusvOyufcpMjHicL7tZfxzOMAAADQw9nll7e55Prkq8sXFBfYlbniiLj9nXmbXbn+ons4MjTasrujXrmdYblkVVlqWGO9gsDZqLL9noO6vNeriY9vR2NLREm5wN0uKCy4fcDol8VcWWTYZ8JSOUaUk6jlisQ5PEVsanXie73iccL9wJ2iY8Ozd5PUfsQqHCNEODpIQT6BYViQaHWtVq2IWHCYipaxlZL/f3p/cmmdpsGv/sLkAAAAgHRSTlP3Gf8YmBgV8I///1acWtL/VAf/AZ3WS////wEVAwQDzXr/Af8CAgT/BAIEDQMB///8///+//7//f7+/v/+/v7//////v/+/////P8A//3/////+/39/f/++v3////+/f3////+//////v///////b/+P//////////A////wT//zWSKQsAAAlNSURBVHja1dyJV9s4AgZwAwXK9L6P6e4ce8/hjMlF4hzGBCcbJ5NkCJmGAIE0G6CUTum2u0Ch86+vfMiWbcmWHJN2v/favvBKnF8+SZad98KpRu5dqOrMw6tXb67njfwTzZs3SStpV366jDgPYR88Y6dgpQ7zi53Xr18vwWSz2Qf3b3w5p6rf3TO5nPGPhrbJeSf5DYH80yUnSO51u+BafoPJzn8N4F+i7Bn14up6fl0Pnp6caN2kspO+ZSPoJUeyeuZ/2/96Sp2z2RfqzM31dR91MvkpB3kyyd41hp3N7s/Pz6lTkH2hPlxfX1tzqD9TNm3bJSwbNL5/Q3cD9jNEjWcn/dif4yAvkdjZfeA+1dg/qDMA7S4bZWf+39glMhu458C6xv14Aeb1WOz058Yu+bGz+w/mTp9yz9SrunrNqUbYGSd7Au40y4rGys7O31Cfcfdm1tYgO49jZybOTo/HLgWwwTC/x8Gy18hl+7EFPYtGPgm7jrBLVnzY2fn7KgfLXiOXTWYLMIt2olbjp7bFboBYZY+0BA1yMLtPuYdYdR5VZ0hrmiDg3OPqqco22Y3WycbGSUmHt+q/cAePDnaXDgPY2f0bnD3GcewMhp30onHusPo0C/ukyWvpaerR23f6A/7sMIh9n7sJ2XkMO0NmC54skjOG2m9qFzd4MwejVn0JPuB3D5eC2HBq55nYAi6LAYmaXXxrQfmzUX1oP+IO/dkPTPZ2HsfOkAa5IIRyU+DTaYYVDYEujJD3gD8IYGcN9jaW7eZaIWnp3H72dJplaiNQvnSGPHhXomFvE8r+5r9GbjnVCZf6/OOtjx/Bn/NFgR6OtafZ2DtNW/p2F2E3lyjY21g26PoL81mGDnTCzYZjrbMosLnd9DQju9h6Z7MZ2s4C9vY2lq09N2S/d6rd7I753/6zKLC7EXqQGrNbqT+C0hbD3AZsH7XVdseBDmCHcBv0dAh2oTCAZzDHSl4JxTbXbw87QcMOCRcE1jFu7NN6+mQu1esy9XnbZLvVBQI7gWULHnYYuPF7zGUX6o0TbS6PWvYubTdol2awPWrI3oHsBIr2uDFsZrj9i6zsVuPtWQuoW6VR6exg+GhXdqux7DypbBc7EcyWhLBu1/jBqkmfDbTAJVhLS6k0Gh0eHlZKVGxP11h2gpXNAsfs+OjZhlln4y+3adgFPDuRILsheyAJodyEra5AHuOueysh2GQ1yk6EYgvjoEHAgSjUgWUHso2nomCj9hiZLYylFvSjmGh9vBXtNBoN510lH3kA26nOJEjsGIgEEswOggtCIFuXg78yW0haSHBWWZZp2QWXmsw+6oEc9Y4SFGwhArWQON/oNHm2cP+mYVuzJZAt1OAz12JudgxNEFwQ6NjCTodnD5kdz8Y5FxpRk9lNOraVUGi77AHPR8eOgxjsQgGrpmPHKNj6SsCIttiZIT8m24U22AWSmoqtmWx2jBzJCK3ZUidDqnHseNxiF8Zix6jZnhlPxxbe81Gx40g4orpYvBw2rdw41hd8ROx4nMR2oourBHbMzT6AN2Fo2TRy82DNiNhxItuJdrJrPmwJrrSdGFNoyv5gKQbnW1vfbNg3CXtIdnGR0YU8TmK7qwZB2Xr0l1LzsB/DO42x6NzumX2i7UwT1ivi+S1jg2pmZGZ5uQKDqOOecFum+lcrqzAethZFcbFF6Yh3Dvoo4K4xviHoA9BeZXmuEbxFNRKPY9naHheDRtlVG41hWyNxWopFBTfK3rK6ta5C4PmsV9xqlMvLWHeJgv0rAY1hKwqOHZuGL67HzibAzTF+DqePpU6cwLlusJeD6pZlAhtvxrAVL1vUXri1R28qsYjccDMOzxH2JecteCu8uFXW2Mvh2CSzxv6AsBUrIsoWtbqtK4XHYerGwclt9+y2DTaE49myLxuDrq1WLbaCqF1sEOmJtb4eSVIUbrgx8p/bkL1MZstE9irODNS1VYWSHevbm4TBqsQqJ1x46XdT4JEOEq6pDVZyS63DS4S7DVi1xiaoAfslZIuKH1uU0EvDwYdVeN0RLsjbYT/xhvYmJBKcdZiWg72MZctkNlENpnMgWzTZd537woXO4z1Hephs0MS+vzDkWq2dA/vDvWLZwV7GsGVGNjxJ07JFaY+fcHYaZLZDTc+uBbAVD1sUh5NVG2Wj7IqbLfuwn3NEdK0m4tgilh2rLUxS3dRntpNdcbBlPzWGbW9DsWzNiGtbUjoTZE8bZTvZlfBsdO+teNkG0WIrNluMiUeTm9imuuxQo2yZiY2ivWwo7Ft7URGN1N9rTgL9vlUsY8a47Q5iP3eynWiEPRQRtZKCP14QnZEkZXpw2fIhVwRqPLsC2f5la+z+at/IixdONHDefWXkCBnkir1qvxI9kSSx//LJ3mA4XGhGn3fvezvGzYWyL1v2LxuE61tqkBUQx7kKNmwP55Q4sDfgooiT61st10/x+9IqDP6zxaIzZfiZH5FdcZct49WQbaFhFMXFV+7+rmX6iX2GvpsSiYnFAjefPiG+AY0GBVumYb/AoF12zbHimWUdHzW54IDgmnd27suu0LPxZCtwIfN8EjUdxJYcn4fQXpgFuBE1gS37snV1m+uv+KJXciDAkLOWdZg9f3UqlQozvLF9B7MrrOxgtAkXndvPV/5kPRGxGcY4cE8HjvE2YNOg9aQcu7A/+WjthGRXx2BPB5bdbj/nuK8o1TkRuYfCH6VSflyCm1btcnvY5THYbZD4Fe46HVqr27rYGPRTweKQ7nHZm77stp7jK9w1WnUu9bIzHA5f7f3thVl1iiIh2dWw7M1NP3XXYLdvc3co0Zo7ZVJzlGaP+xOzobo9xanXc5RqZJpTo0Ozqz7nr3JIdrcLx7jKqbPM6tzPqdSlub3sIgN7c3PzXyR21y5b5e546g5EawnppmdXo2Z3kbJPub/8Y5ap65/NhHNHySaoCeyuxea+//NTTv1WvZZjRjPBmeqOkh3HsqfUP2pfSTGLuqnRId307CqJHTDGEbdLbbBvG19Joap/B+4cu/pS3NVx2JtENlR3gfoP8Otm7kA3m5oeHopdjZ59zE3pavPLhf6qzl4HsBVWdfTuy2Hr6u5x+8qUNsLtr5K6oxpwVjWtOyq27/lrk8TuduPHx8ddgAarGcpWv50F8GvXv2JVs7vp2VUsuxyG3eWu3Abo06cm938Wk18zXm8wMQAAAABJRU5ErkJggg=="
};
function K(a, t) {
  const e = `lp-star-${t.replace("#", "")}`;
  return s`<span class="stars" aria-hidden="true">
    ${[0, 1, 2, 3, 4].map((i) => {
    const r = Math.round(Math.max(0, Math.min(1, a - i)) * 100);
    return s`<svg viewBox="0 0 20 20">
        <defs>
          <linearGradient id="${e}-${r}">
            <stop offset="${r}%" stop-color="${t}"></stop>
            <stop offset="${r}%" stop-color="#d1d5db"></stop>
          </linearGradient>
        </defs>
        <path
          fill="url(#${e}-${r})"
          d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"
        ></path>
      </svg>`;
  })}
  </span>`;
}
function yt() {
  return Array.from(document.querySelectorAll("body *")).find((a) => /^SALLA-HERO(-|$)/.test(a.tagName));
}
function Z(a, t = "start") {
  var i;
  const e = (i = window.matchMedia) == null ? void 0 : i.call(window, "(prefers-reduced-motion: reduce)").matches;
  a.scrollIntoView({ behavior: e ? "auto" : "smooth", block: t });
}
function ct() {
  const a = document.querySelector("section.s-block--fast-checkout");
  if (a) return a;
  const t = document.querySelector("salla-mini-checkout-widget");
  return (t == null ? void 0 : t.closest("section")) ?? t;
}
function lt() {
  for (const a of Array.from(document.querySelectorAll("salla-quick-buy"))) {
    const t = a.closest("div.fixed");
    if (!t || t.offsetWidth === 0 || getComputedStyle(t).display === "none") continue;
    const e = Array.from(t.querySelectorAll("button")).find(
      (i) => !i.closest("salla-quick-buy") && i.offsetWidth > 0
    );
    if (e) return e;
  }
  return null;
}
function tt() {
  return !!(ct() || lt());
}
function et(a, t) {
  if (!(t > 1)) return;
  const e = a.querySelector("salla-quantity-input");
  if (typeof (e == null ? void 0 : e.setValue) == "function") {
    e.setValue(t);
    return;
  }
  const i = a.querySelector('input[name="quantity"]');
  i && (i.value = String(t), i.dispatchEvent(new Event("input", { bubbles: !0 })), i.dispatchEvent(new Event("change", { bubbles: !0 })));
}
function I() {
  const a = document.getElementById("bundle-pro-widget");
  return a && a.childElementCount > 0 && a.offsetHeight > 0 ? a : null;
}
function vt() {
  const a = document.getElementById("bundle-pro-widget");
  if (!a) return 0;
  const t = a.querySelector('input[type="radio"]:checked') ?? a.querySelector('[aria-checked="true"],[aria-selected="true"]');
  if (!t) return 0;
  const e = t.closest("label") ?? t.parentElement ?? t, i = (r) => r.replace(/[\u0660-\u0669]/g, (n) => String(n.charCodeAt(0) - 1632));
  for (const r of Array.from(e.querySelectorAll("*"))) {
    if (r.children.length) continue;
    const n = i(r.textContent || "").match(/^\s*(?:[×x]\s*(\d{1,2})|(\d{1,2})\s*[×x])\s*$/i);
    if (n) return Number(n[1] || n[2]);
  }
  return 1;
}
const it = "wahaj-bundles-mode";
function xt() {
  const a = !!I(), t = document.getElementById(it);
  if (a && !t) {
    const e = document.createElement("style");
    e.id = it, e.textContent = "section.s-block--fast-checkout{display:none!important}div.fixed salla-quick-buy{display:none!important}", document.head.appendChild(e);
  } else !a && t && t.remove();
}
function at(a) {
  const t = yt(), e = t == null ? void 0 : t.dataset.wahajLink;
  if ((t == null ? void 0 : t.dataset.wahajAction) === "link" && e) {
    window.location.href = e;
    return;
  }
  const i = I();
  if (i) {
    Z(i, "center");
    return;
  }
  const r = ct();
  if (r) {
    et(r, a ?? Number((t == null ? void 0 : t.dataset.wahajQty) || 1)), Z(r);
    return;
  }
  const n = lt();
  if (n) {
    n.click();
    const o = a ?? Number((t == null ? void 0 : t.dataset.wahajQty) || 1);
    if (o > 1) {
      let c = 0;
      const l = window.setInterval(() => {
        var p;
        const d = (p = document.querySelector("salla-mini-checkout-widget")) == null ? void 0 : p.closest("div.fixed");
        d != null && d.querySelector("salla-quantity-input") ? (window.clearInterval(l), et(d, o)) : ++c > 30 && window.clearInterval(l);
      }, 100);
    }
    return;
  }
  t ? Z(t) : window.scrollTo({ top: 0, behavior: "smooth" });
}
const rt = s`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`, ot = s`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`, P = {
  شحن: () => s`<svg viewBox="0 0 24 24" fill="none"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" stroke="currentColor" stroke-width="1.6"/><circle cx="7" cy="18" r="1.8" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="18" r="1.8" stroke="currentColor" stroke-width="1.6"/></svg>`,
  توصيل: () => P.شحن(),
  استرجاع: () => s`<svg viewBox="0 0 24 24" fill="none"><path d="M4 12a8 8 0 1 1 2.3 5.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><path d="M4 18v-4h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ضمان: () => s`<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M9 12l2 2 4-4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  امان: () => s`<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="10" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.6"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" stroke-width="1.6"/></svg>`,
  دعم: () => s`<svg viewBox="0 0 24 24" fill="none"><path d="M5 13v-1a7 7 0 0 1 14 0v1" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="13" width="3.5" height="6" rx="1.5" stroke="currentColor" stroke-width="1.6"/><rect x="17" y="13" width="3.5" height="6" rx="1.5" stroke="currentColor" stroke-width="1.6"/></svg>`,
  هدية: () => s`<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="8" width="17" height="12.5" rx="1.5" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 12h17M12 8v12.5M12 8c-1.8-3.2-5.5-3.4-5.5-1 0 1.6 3 1 5.5 1zm0 0c1.8-3.2 5.5-3.4 5.5-1 0 1.6-3 1-5.5 1z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  وقت: () => s`<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.6"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>`,
  تقييم: () => s`<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l2.6 5.6 6 .6-4.5 4 1.3 6-5.4-3.2L6.6 19l1.3-6-4.5-4 6-.6z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>`
}, kt = () => s`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8.5" r="4"/><path d="M4 20c0-4.2 3.6-6.5 8-6.5s8 2.3 8 6.5z"/></svg>`, At = [
  ["mada", "mada"],
  ["applepay", "Apple Pay"],
  ["stcpay", "STC Pay"],
  ["tabby", "Tabby"],
  ["tamara", "Tamara"],
  ["mastercard", "Mastercard"],
  ["googlepay", "Google Pay"]
], $t = `
.wahaj-buy .wahaj-form fieldset{border:0;margin:0;padding:0;min-width:0}
.wahaj-buy{display:flex;flex-direction:column;gap:14px;font-family:inherit}
.wahaj-buy .wahaj-label{font-weight:700;font-size:15px;color:#111827;margin:0}
.wahaj-buy .wahaj-tiers{display:flex;flex-direction:column;gap:12px;margin:0;padding:0;border:0}
.wahaj-buy .wahaj-tier{position:relative;display:flex;align-items:center;gap:10px;width:100%;min-height:68px;padding:12px 14px;border:1.5px solid #e5e7eb;border-radius:14px;background:#fff;cursor:pointer;text-align:start;font:inherit;color:#111827;transition:border-color .15s,background .15s}
.wahaj-buy .wahaj-tier:hover{border-color:#d1d5db}
.wahaj-buy .wahaj-tier[aria-checked="true"]{border:2px solid var(--wahaj-accent);background:var(--wahaj-accent-soft)}
.wahaj-buy .wahaj-tier:focus-visible{outline:3px solid var(--wahaj-accent);outline-offset:2px}
.wahaj-buy .wahaj-tier-radio{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #c4c8cf;background:#fff}
.wahaj-buy .wahaj-tier[aria-checked="true"] .wahaj-tier-radio{border-color:var(--wahaj-accent);background:var(--wahaj-accent);box-shadow:inset 0 0 0 4px #fff}
.wahaj-buy .wahaj-tier-img{position:relative;flex:none;width:48px;height:48px}
.wahaj-buy .wahaj-tier-img img{width:100%;height:100%;object-fit:cover;border-radius:8px;display:block}
.wahaj-buy .wahaj-tier-img b{position:absolute;bottom:-6px;inset-inline-start:-6px;background:var(--wahaj-accent);color:#fff;font-size:11px;font-weight:700;line-height:1;padding:3px 6px;border-radius:999px;direction:ltr}
.wahaj-buy .wahaj-tier-name{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
.wahaj-buy .wahaj-tier-name strong{font-size:16px;font-weight:700;line-height:1.35}
.wahaj-buy .wahaj-tier-name small{font-size:12px;color:#6b7280}
.wahaj-buy .wahaj-tier-save{display:inline-block;font-style:normal;font-size:11px;font-weight:700;color:#fff;background:var(--wahaj-accent);padding:2px 8px;border-radius:999px;margin-inline-start:4px;vertical-align:middle;white-space:nowrap}
.wahaj-buy .wahaj-tier-price{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:1px;text-align:end;white-space:nowrap}
.wahaj-buy .wahaj-tier-now{font-weight:700;font-size:16px}
.wahaj-buy .wahaj-tier-price s{color:#9ca3af;font-size:12px;font-weight:500}
.wahaj-buy .wahaj-tier-price small{color:#6b7280;font-size:11px}
.wahaj-buy .wahaj-badge{position:absolute;top:-11px;inset-inline-start:14px;background:var(--wahaj-accent);color:#fff;font-size:11px;font-weight:700;padding:2px 10px;border-radius:999px;white-space:nowrap}
.wahaj-buy .wahaj-row{display:flex;gap:12px;align-items:stretch}
.wahaj-buy .wahaj-qty{flex:0 0 96px;min-height:54px;border:0;border-radius:10px;background:#f3f4f6;padding:0 12px;font:inherit;font-size:16px;color:#111827;cursor:pointer}
.wahaj-buy .wahaj-cta{flex:1 1 auto;min-height:54px;border:0;border-radius:10px;font:inherit;font-size:18px;font-weight:700;cursor:pointer;transition:filter .15s,transform .15s}
.wahaj-buy .wahaj-cta:hover{filter:brightness(.94)}
.wahaj-buy .wahaj-cta:active{transform:translateY(1px)}
.wahaj-buy .wahaj-cta:focus-visible{outline:3px solid currentColor;outline-offset:3px}
.wahaj-buy .wahaj-cta[disabled]{opacity:.6;cursor:not-allowed}
.wahaj-buy salla-product-options,.wahaj-buy salla-quick-order,.wahaj-buy salla-offer{display:block}
.wahaj-buy #bundle-pro-widget:empty{display:none}
.wahaj-buy .money{display:inline-flex;align-items:baseline;gap:.2em;direction:ltr;unicode-bidi:isolate;white-space:nowrap}
.wahaj-buy .sar{font-style:normal;font-size:.85em}
.wahaj-buy .sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}
@media (max-width:820px){.wahaj-buy .wahaj-cta{font-size:17px}}
@media (prefers-reduced-motion:reduce){.wahaj-buy .wahaj-cta,.wahaj-buy .wahaj-tier{transition:none}}
`;
function Ct() {
  if (document.getElementById("wahaj-hero-light")) return;
  const a = document.createElement("style");
  a.id = "wahaj-hero-light", a.textContent = $t, document.head.appendChild(a);
}
function L() {
  var t;
  const a = window;
  return !!(a.__BUNDLE_PRO_LOADER_SRC__ || a.__BUNDLE_PRO__ || a.__BUNDLE_PRO_INITIALIZED__ || typeof ((t = a.BundlePro) == null ? void 0 : t.mount) == "function" || document.querySelector('script[src*="/widget/storefront"]'));
}
function M(a) {
  a && typeof a == "object" && (a = a.amount ?? a.value);
  const t = Number.parseFloat(String(a ?? ""));
  return Number.isFinite(t) ? t : 0;
}
function T(a) {
  const e = a.replace(/[\u0660-\u0669]/g, (i) => String(i.charCodeAt(0) - 1632)).replace(/[\u06F0-\u06F9]/g, (i) => String(i.charCodeAt(0) - 1776)).replace(/[,\u066C]/g, "").replace(/\u066B/g, ".").match(/\d+(?:\.\d+)?/);
  return e ? Number(e[0]) : null;
}
function jt(a) {
  return Number.isInteger(a) ? String(a) : a.toFixed(2);
}
const N = class N extends dt {
  constructor() {
    super(), this.loadedId = "", this.lightRoot = null, this.topTimer = 0, this.topPaused = !1, this.topStopped = !1, this.uid = `wahaj-${Math.random().toString(36).slice(2, 8)}`, this.appTimer = 0, this.modeTimer = 0, this.cssLater = 0, this.sdkTries = 0, this.bundleWatch = 0, this.bundleArmedAt = 0, this.onSallaBar = (t) => {
      var o, c, l, d;
      const e = (c = (o = t.target) == null ? void 0 : o.closest) == null ? void 0 : c.call(o, "button, a, [role='button']");
      if (!e || e.closest("salla-quick-buy")) return;
      const i = (l = e.closest("div.fixed")) == null ? void 0 : l.querySelector("salla-quick-buy"), r = e.closest(".bp-sticky-atc");
      if (!i && !r) return;
      const n = (d = this.lightRoot) == null ? void 0 : d.querySelector(".wahaj-buy .wahaj-cta");
      !n || !I() || this.c.ctaAction !== "buy_now" || (t.preventDefault(), t.stopImmediatePropagation(), this.armCheckout(), n.click());
    }, this.activeImage = 0, this.activeTab = 0, this.activeTier = -1, this.topIndex = 0, this.product = null;
  }
  connectedCallback() {
    super.connectedCallback(), mt(), this.topTimer = window.setInterval(() => {
      var i, r, n;
      const e = V((i = this.config) == null ? void 0 : i.top_bar).length;
      this.topPaused || (r = window.matchMedia) != null && r.call(window, "(prefers-reduced-motion: reduce)").matches || e > 1 && ((n = window.matchMedia) != null && n.call(window, "(max-width: 820px)").matches) && (this.topIndex = (this.topIndex + 1) % e);
    }, 4e3), document.addEventListener("click", this.onSallaBar, !0);
    let t = 0;
    if (this.modeTimer = window.setInterval(() => {
      xt(), ++t > 120 && window.clearInterval(this.modeTimer);
    }, 500), !L()) {
      let e = 0;
      this.appTimer = window.setInterval(() => {
        L() ? (window.clearInterval(this.appTimer), this.requestUpdate()) : ++e > 50 && window.clearInterval(this.appTimer);
      }, 300);
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback(), window.clearInterval(this.topTimer), window.clearInterval(this.appTimer), window.clearInterval(this.modeTimer), document.removeEventListener("click", this.onSallaBar, !0);
  }
  /* ----------------------------------------------------------------- data */
  get c() {
    const t = this.config || {}, e = (o, c) => o == null ? c : v(o).trim(), i = (o, c, l) => V(o).map((d) => Object.fromEntries(l.map((p) => [p, p === "icon" ? $(d, c, p) : v($(d, c, p))]))), r = q(t.product, "").trim(), n = V(t.tiers).map((o) => ({
      title: v($(o, "tiers", "title")).trim(),
      subtitle: v($(o, "tiers", "subtitle")).trim(),
      qty: Math.max(1, Math.round(R($(o, "tiers", "qty"), 1, 1, 99))),
      price: v($(o, "tiers", "price")).trim(),
      compare: v($(o, "tiers", "compare")).trim(),
      badge: v($(o, "tiers", "badge")).trim()
    })).filter((o) => o.title);
    return {
      productId: /^\d+$/.test(r) ? r : "",
      bg: _(t.bg_color, "#ffffff"),
      accent: Q(t.accent_color),
      showTopBar: k(t.show_top_bar, !0),
      topBar: i(t.top_bar, "top_bar", ["icon", "text"]).filter((o) => o.text),
      gallery: i(t.gallery, "gallery", ["image"]).map((o) => C(o.image)).filter(Boolean),
      ratingValue: R(t.rating_value, 4.8, 0, 5),
      ratingCount: e(t.rating_count, "5000"),
      starsColor: _(t.stars_color, "#f5a623"),
      title: e(t.headline ?? t.title, B("عطر فاخر يدوم طويلاً — رائحة تبقى معك طوال اليوم")),
      subtitle: e(t.subheadline ?? t.subtitle, ""),
      priceFrom: k(t.price_from, !1),
      priceAfter: e(t.price_after, "149"),
      priceBefore: e(t.price_before, "249"),
      savings: e(t.savings_label, ""),
      stock: e(t.stock_label, B("الكمية محدودة")),
      points: i(t.points, "points", ["text"]).map((o) => o.text).filter(Boolean),
      offersMode: q(t.offers_mode, "auto"),
      offersTitle: e(t.offers_title, B("اختر العرض المناسب")),
      tiers: n,
      defaultTier: Math.max(0, Math.round(R(t.default_tier, 2, 1, 6)) - 1),
      showQty: k(t.show_qty, !0),
      ctaText: e(t.cta_text, B("اشترِ الآن")),
      ctaColor: Q(t.cta_color),
      ctaAction: q(t.cta_action, "buy_now"),
      ctaLink: C(t.cta_link),
      showQuickOrder: k(t.show_quick_order, !0),
      showSallaOffers: k(t.show_salla_offers, !0),
      secureLabel: e(t.secure_label, y("secureCheckout")),
      payments: At.filter(([o]) => k(t[`pay_${o}`], ["mada", "applepay", "stcpay", "tabby", "mastercard"].includes(o))),
      showTrust: k(t.show_trust, !0),
      trust: i(t.trust, "trust", ["icon", "text"]).filter((o) => o.text),
      showReview: k(t.show_review, !0),
      review: i(t.reviews, "reviews", ["avatar", "name", "text"]).find((o) => o.text),
      showTabs: k(t.show_tabs, !0),
      tabs: i(t.tabs, "tabs", ["title", "content"]).filter((o) => o.title && o.content),
      showLogos: k(t.show_logos, !0),
      logosTitle: e(t.logos_title, y("recommendedBy")),
      logos: i(t.logos, "logos", ["name", "image"]).filter((o) => o.name || o.image),
      customCss: v(t.custom_css ?? "").trim()
    };
  }
  /** Arrow keys move between radio cards / tabs (focus follows the selection). */
  arrowKeys(t, e, i, r) {
    const n = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    if (!(t.key in n) || e < 2) return;
    t.preventDefault();
    const o = W() === "rtl" && t.key.startsWith("Arrow") && (t.key === "ArrowRight" || t.key === "ArrowLeft") ? -n[t.key] : n[t.key], c = (Math.max(r, 0) + o + e) % e;
    i(c);
    const l = t.currentTarget;
    requestAnimationFrame(() => {
      var d;
      return (d = l.querySelectorAll('[role="radio"],[role="tab"]')[c]) == null ? void 0 : d.focus();
    });
  }
  async loadProduct(t) {
    var i, r, n, o, c;
    const e = window.salla;
    if (!((i = e == null ? void 0 : e.product) != null && i.getDetails)) {
      this.sdkTries++ < 20 && window.setTimeout(() => this.loadProduct(t), 500);
      return;
    }
    this.loadedId = t;
    try {
      await ((r = e.onReady) == null ? void 0 : r.call(e));
      const l = await e.product.getDetails(t, ["images", "options"]), d = (l == null ? void 0 : l.data) ?? l;
      if (!d || this.loadedId !== t) return;
      const p = M(d.sale_price) || M(d.price), m = M(d.regular_price) || M(d.price), b = (Array.isArray(d.images) ? d.images : []).map((u) => {
        var f;
        return C((u == null ? void 0 : u.url) ?? ((f = u == null ? void 0 : u.image) == null ? void 0 : f.url) ?? u);
      }).filter(Boolean), w = C(((n = d.image) == null ? void 0 : n.url) ?? d.thumbnail);
      this.product = {
        id: t,
        name: v(d.name),
        price: p,
        regular: m > p ? m : 0,
        images: b.length ? b : w ? [w] : [],
        available: d.is_available !== !1 && d.status !== "out" && d.status !== "out-and-notify",
        hasOptions: Array.isArray(d.options) && d.options.length > 0,
        options: d.options,
        // Amounts come back in the visitor's selected currency.
        currency: v(((c = (o = e.config) == null ? void 0 : o.get) == null ? void 0 : c.call(o, "user.currency_code")) || d.currency || "SAR")
      };
    } catch {
      this.product = null;
    }
  }
  willUpdate() {
    const t = this.c.productId;
    t && t !== this.loadedId && this.loadProduct(t), !t && this.loadedId && (this.loadedId = "", this.product = null);
  }
  /* -------------------------------------------------------------- actions */
  /** Where the bundles app's offers go: a linked product, offers from the app (or auto), no tiers in use. */
  bundlesSpot() {
    const t = this.c;
    return !!t.productId && (t.offersMode === "app" || t.offersMode === "auto") && !this.useTiers();
  }
  /** Quantity tiers are skipped when the bundles app renders its own offers. */
  useTiers() {
    const t = this.c;
    return t.offersMode === "none" || t.offersMode === "app" || t.offersMode === "auto" && t.productId && L() ? !1 : t.tiers.length > 0;
  }
  tierIndex() {
    const t = this.c;
    return this.useTiers() ? this.activeTier >= 0 ? Math.min(this.activeTier, t.tiers.length - 1) : Math.min(t.defaultTier, t.tiers.length - 1) : -1;
  }
  selectedQuantity(t) {
    const e = this.tierIndex();
    if (e >= 0) return this.c.tiers[e].qty;
    const i = t.querySelector(".wahaj-qty");
    return i && Number(i.value) || 1;
  }
  /**
   * "Buy now" goes straight to Salla's checkout with the chosen quantity and options, the same
   * request Salla's own quick-buy button sends (checkout/mini). If the store cannot do that, the
   * product is added to the cart and the customer is taken to the cart instead.
   */
  async submit(t) {
    var l, d, p, m;
    t.preventDefault();
    const e = this.c, i = window.salla, r = t.target;
    if (!e.productId || !((l = i == null ? void 0 : i.cart) != null && l.addItem)) {
      e.ctaLink && (window.location.href = e.ctaLink);
      return;
    }
    const n = {};
    new FormData(r).forEach((b, w) => {
      const u = w.match(/^options\[(\d+)\]$/);
      u && typeof b == "string" && b && (n[u[1]] = b);
    });
    const o = this.selectedQuantity(r);
    if (e.ctaAction === "buy_now" && !I() && tt() && !((d = this.product) != null && d.hasOptions)) {
      at(o);
      return;
    }
    const c = r.querySelector(".wahaj-cta");
    c == null || c.setAttribute("disabled", ""), c == null || c.setAttribute("aria-busy", "true");
    try {
      if (e.ctaAction === "buy_now" && await this.quickCheckout(r, o)) return;
      await i.cart.addItem({ id: e.productId, quantity: o, options: n }), e.ctaAction === "buy_now" ? window.location.href = ((m = (p = i.url) == null ? void 0 : p.get) == null ? void 0 : m.call(p, "cart")) || "/cart" : e.ctaAction === "link" && e.ctaLink && (window.location.href = e.ctaLink);
    } catch {
    } finally {
      c == null || c.removeAttribute("disabled"), c == null || c.removeAttribute("aria-busy");
    }
  }
  /** Returns true when the customer is on the way to checkout (or the login window opened). */
  async quickCheckout(t, e) {
    var l, d, p, m, b, w, u, f, x, A;
    const i = window.salla, r = (l = i == null ? void 0 : i.api) == null ? void 0 : l.request;
    if (typeof r != "function") return !1;
    const n = t.querySelector("salla-product-options");
    if (n && typeof n.reportValidity == "function" && !await n.reportValidity() || !t.reportValidity()) return !0;
    const o = new FormData(t);
    o.set("id", this.c.productId), o.set("quantity", String(e)), o.set("source", "buy_now");
    const c = (g) => {
      var S, F, Y, z, G;
      const j = ((S = g == null ? void 0 : g.data) == null ? void 0 : S.url) || ((F = g == null ? void 0 : g.data) == null ? void 0 : F.redirect);
      return j ? (window.location.href = j, !0) : ((Y = g == null ? void 0 : g.data) == null ? void 0 : Y.to) === "login" ? ((G = (z = i.event) == null ? void 0 : z.dispatch) == null || G.call(z, "login::open"), !0) : !1;
    };
    try {
      return c(await r.call(i.api, "checkout/mini", o, "post"));
    } catch (g) {
      if (((m = (p = (d = g == null ? void 0 : g.response) == null ? void 0 : d.data) == null ? void 0 : p.error) == null ? void 0 : m.code) === "token_not_provided")
        try {
          return c(await r.call(i.api, `checkout/quick-purchase/${this.c.productId}`, o, "post"));
        } catch {
          return !1;
        }
      const S = (u = (w = (b = g == null ? void 0 : g.response) == null ? void 0 : b.data) == null ? void 0 : w.error) == null ? void 0 : u.message;
      return S && ((f = g == null ? void 0 : g.response) == null ? void 0 : f.status) === 422 ? ((A = (x = i.notify) == null ? void 0 : x.error) == null || A.call(x, S), !0) : !1;
    }
  }
  /** Manual mode button: use the page's own purchase control, else follow the merchant link. */
  manualCta() {
    const t = this.c;
    if (t.ctaAction === "link" && t.ctaLink) {
      window.location.href = t.ctaLink;
      return;
    }
    if (tt()) {
      const i = this.tierIndex();
      at(i >= 0 ? t.tiers[i].qty : 1);
      return;
    }
    const e = ["salla-quick-buy button", "[data-buy-now]", "salla-add-product-button button", ".btn-add-to-cart"].map((i) => document.querySelector(i)).find(Boolean);
    e ? e.click() : t.ctaLink && (window.location.href = t.ctaLink);
  }
  /* ------------------------------------------------------- light DOM part */
  /**
   * The merchant's own CSS (hero setting "CSS مخصص للصفحة"). Each section draws inside its own
   * shadow root, which page CSS cannot reach, so the same rules go into the page and into every
   * section of this bundle. @import and closing tags are dropped.
   */
  applyCustomCss(t) {
    const e = t.replace(/<\/?style[^>]*>/gi, "").replace(/@import[^;]*;?/gi, ""), i = (r, n) => {
      let o = r.querySelector("style[data-wahaj-custom]");
      if (!e) return o == null ? void 0 : o.remove();
      o || (o = document.createElement("style"), o.dataset.wahajCustom = "", n.appendChild(o)), o.textContent !== e && (o.textContent = e);
    };
    i(document, document.head);
    for (const r of Array.from(document.querySelectorAll("body *")))
      /^SALLA-(HERO|LP-|STORE-FEATURES)/.test(r.tagName) && r.shadowRoot && i(r.shadowRoot, r.shadowRoot);
  }
  updated() {
    var i;
    const t = this.c;
    this.applyCustomCss(t.customCss), t.customCss && !this.cssLater && (this.cssLater = window.setTimeout(() => this.applyCustomCss(this.c.customCss), 2500)), this.dataset.wahajAction = t.ctaAction, t.ctaLink ? this.dataset.wahajLink = t.ctaLink : delete this.dataset.wahajLink;
    const e = this.tierIndex();
    if (this.dataset.wahajQty = String(e >= 0 ? t.tiers[e].qty : 1), !t.productId) {
      (i = this.lightRoot) == null || i.remove(), this.lightRoot = null;
      return;
    }
    Ct(), this.lightRoot || (this.lightRoot = document.createElement("div"), this.lightRoot.slot = "buy", this.appendChild(this.lightRoot)), ut(this.lightTemplate(), this.lightRoot), this.mountBundlesApp();
  }
  /**
   * Hands the product to the bundles app ("عروض المنتجات والباقات").
   * The app reads window.__BUNDLE_PRO_PRODUCT_ID__ and mounts into #bundle-pro-widget. When its script
   * already ran, it can re-mount through window.BundlePro.mount (if exposed) or the "wahaj:product" event.
   */
  mountBundlesApp() {
    var r, n;
    const t = this.c;
    if (!this.bundlesSpot()) return;
    const e = (r = this.lightRoot) == null ? void 0 : r.querySelector("#bundle-pro-widget");
    if (!e || e.dataset.wahajMounted === t.productId) return;
    e.dataset.wahajMounted = t.productId;
    const i = window;
    i.__BUNDLE_PRO_PRODUCT_ID__ = t.productId, typeof ((n = i.BundlePro) == null ? void 0 : n.mount) == "function" && i.BundlePro.mount(e, t.productId), document.dispatchEvent(new CustomEvent("wahaj:product", { detail: { productId: t.productId, element: e } }));
  }
  /**
   * With the bundles app's offers in the Hero, the app adds the chosen bundle to the cart itself
   * when the Hero button is pressed. For "buy now", the customer then goes straight on to checkout.
   */
  watchBundleAdd(t) {
    var e, i;
    (i = (e = t.target) == null ? void 0 : e.closest) != null && i.call(e, ".wahaj-cta") && this.armCheckout();
  }
  /**
   * The app could not add the offer (a product already in the cart is refused by Salla with
   * "Invalid cart request"): put exactly the chosen quantity in the cart, then go on to checkout.
   * Never adds on top of what is there, so pressing again never changes the order.
   */
  async recoverBundle(t) {
    var n, o, c, l, d, p, m, b, w, u;
    const e = window.salla, i = vt() || 1, r = String(this.c.productId);
    await new Promise((f) => window.setTimeout(f, 900));
    try {
      const f = await ((o = (n = e == null ? void 0 : e.cart) == null ? void 0 : n.details) == null ? void 0 : o.call(n)), A = (((l = (c = f == null ? void 0 : f.data) == null ? void 0 : c.cart) == null ? void 0 : l.items) ?? ((d = f == null ? void 0 : f.data) == null ? void 0 : d.items) ?? ((p = f == null ? void 0 : f.cart) == null ? void 0 : p.items) ?? []).filter((g) => {
        var j;
        return String(g.product_id ?? ((j = g.product) == null ? void 0 : j.id)) === r;
      });
      if (A.length && typeof e.cart.updateItem == "function") {
        for (const g of A.slice(1)) await ((b = (m = e.cart).deleteItem) == null ? void 0 : b.call(m, g.id));
        Number(A[0].quantity) !== i && await e.cart.updateItem({ id: A[0].id, quantity: i });
      } else A.length || await ((u = (w = e == null ? void 0 : e.cart) == null ? void 0 : w.addItem) == null ? void 0 : u.call(w, { id: r, quantity: i }));
    } catch {
    }
    t();
  }
  armCheckout() {
    var w;
    if (this.c.ctaAction !== "buy_now" || !I()) return;
    const e = window.salla;
    if (Date.now() - this.bundleArmedAt < 1500) return;
    this.bundleArmedAt = Date.now();
    const i = ++this.bundleWatch, r = (w = e == null ? void 0 : e.cart) == null ? void 0 : w.event;
    let n = 0, o = !1;
    const c = () => {
      var u, f, x;
      m(), typeof ((u = e == null ? void 0 : e.cart) == null ? void 0 : u.submit) == "function" ? e.cart.submit() : window.location.href = ((x = (f = e == null ? void 0 : e.url) == null ? void 0 : f.get) == null ? void 0 : x.call(f, "cart")) || "/cart";
    }, l = () => {
      if (i !== this.bundleWatch) return m();
      o = !0, c();
    }, d = () => {
      if (i !== this.bundleWatch) return m();
      o = !0, m(), this.recoverBundle(() => {
        var u, f, x;
        typeof ((u = e == null ? void 0 : e.cart) == null ? void 0 : u.submit) == "function" ? e.cart.submit() : window.location.href = ((x = (f = e == null ? void 0 : e.url) == null ? void 0 : f.get) == null ? void 0 : x.call(f, "cart")) || "/cart";
      });
    }, p = () => {
      if (i !== this.bundleWatch) return m();
      o || (window.clearTimeout(n), n = window.setTimeout(() => !o && c(), 2500));
    }, m = () => {
      var u;
      document.removeEventListener("bundlepro:added", l), document.removeEventListener("bundlepro:failed", d), (u = r == null ? void 0 : r.offItemAdded) == null || u.call(r, p), window.clearTimeout(n), window.clearTimeout(b);
    }, b = window.setTimeout(m, 2e4);
    document.addEventListener("bundlepro:added", l), document.addEventListener("bundlepro:failed", d), typeof (r == null ? void 0 : r.onItemAdded) == "function" && r.onItemAdded(p);
  }
  lightTemplate() {
    const t = this.c, e = this.product;
    e ? e.regular && (t.savings || s`${y("save")} ${this.money(Math.round((e.regular - e.price) * 100) / 100)}`) : t.savings;
    const i = e ? !e.available : !1, r = this.tierIndex(), n = r >= 0 ? t.tiers : [], o = this.bundlesSpot(), c = o && L();
    return s`
      <div
        class="wahaj-buy"
        @pointerdown=${{ handleEvent: (l) => this.watchBundleAdd(l), capture: !0 }}
        @keydown=${{ handleEvent: (l) => (l.key === "Enter" || l.key === " ") && this.watchBundleAdd(l), capture: !0 }}
        @click=${{ handleEvent: (l) => this.watchBundleAdd(l), capture: !0 }}
        dir="${W()}"
        style="--wahaj-accent:${t.accent};--wahaj-accent-soft:${U(t.accent, 0.1)};--wahaj-cols:${Math.min(Math.max(n.length, 1), 3)}"
      >
        ${o ? s`<div id="bundle-pro-widget" class="bp-widget-mount" style="--color-primary:${t.ctaColor};--wahaj-accent:${t.ctaColor}"></div>` : h}
        ${n.length ? s`<p class="wahaj-label" id="${this.uid}-tiers">${t.offersTitle}</p>
              <div class="wahaj-tiers" role="radiogroup" aria-labelledby="${this.uid}-tiers" @keydown=${(l) => this.arrowKeys(l, n.length, (d) => this.activeTier = d, this.tierIndex())}>
                ${n.map((l, d) => this.tierCard(l, d, d === r, "wahaj-"))}
              </div>` : h}
        <form class="wahaj-form product-form" @submit=${(l) => this.submit(l)}>
          <input type="hidden" name="id" .value=${t.productId} />
          ${e != null && e.hasOptions ? s`<salla-product-options product-id="${t.productId}" options="${JSON.stringify(e.options)}"></salla-product-options>` : h}
          <div class="wahaj-row">
            ${t.showQty && !n.length && !c ? s`<select class="wahaj-qty" name="quantity" aria-label="${y("quantity")}">
                  ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((l) => s`<option value="${l}">${l}</option>`)}
                </select>` : h}
            <button class="wahaj-cta" type="submit" style="background:${t.ctaColor};color:${J(t.ctaColor)}" ?disabled=${i}>
              ${i ? y("outOfStock") : t.ctaText}
            </button>
          </div>
        </form>
        ${t.showQuickOrder && !i ? s`<salla-quick-order product-id="${t.productId}"></salla-quick-order>` : h}
        ${t.showSallaOffers ? s`<salla-offer product-id="${t.productId}"></salla-offer>` : h}
      </div>
    `;
  }
  /* ------------------------------------------------------------ rendering */
  icon(t) {
    const e = q(t, "").trim();
    return P[e] ? P[e]() : P.ضمان();
  }
  /** Price with the riyal symbol on its left (SAMA guidance), in both languages. */
  money(t) {
    var n;
    const e = ((n = this.product) == null ? void 0 : n.currency) || "SAR", i = typeof t == "number" ? t : T(t), r = i !== null ? jt(i) : t;
    return e.toUpperCase() === "SAR" ? s`<span class="money" dir="ltr"><i class="sar sicon-sar" aria-hidden="true"></i>${r}<span class="sr-only"> SAR</span></span>` : s`<span class="money" dir="ltr">${r} ${e}</span>`;
  }
  /**
   * Price line of a quantity card. The merchant types plain numbers; with a linked product an
   * empty price is worked out as quantity × the product's price, and the struck price as
   * quantity × its price before discount.
   */
  tierPrice(t) {
    const e = this.product;
    let i = T(t.price), r = T(t.compare);
    if (e && e.price && (i === null && (i = Math.round(e.price * t.qty * 100) / 100), r === null)) {
      const l = Math.round((e.regular || e.price) * t.qty * 100) / 100;
      l > i && (r = l);
    }
    const n = (l, d) => d !== null ? this.money(d) : l, o = n(t.price, i);
    if (!o) return h;
    const c = r !== null && i !== null && r <= i ? "" : n(t.compare, r);
    return s`${o}${c ? s`<s>${c}</s>` : h}`;
  }
  /** Numbers behind a quantity card (merchant values, or worked out from the linked product). */
  tierNums(t) {
    const e = this.product;
    let i = T(t.price), r = T(t.compare);
    if (e && e.price && (i === null && (i = Math.round(e.price * t.qty * 100) / 100), r === null)) {
      const n = Math.round((t.qty > 1 ? e.price : e.regular || e.price) * t.qty * 100) / 100;
      n > i && (r = n);
    }
    return r !== null && i !== null && r <= i && (r = null), { price: i, compare: r };
  }
  /**
   * One quantity card, drawn like the bundles app's offers (radio, picture with ×qty, name with
   * the saving, price with the struck price and the price per piece), so a page looks the same
   * with or without the app. `p` is the class prefix: "wahaj-" in the page DOM, "" in the shadow.
   */
  tierCard(t, e, i, r) {
    var b, w;
    const { price: n, compare: o } = this.tierNums(t), c = n !== null && o ? Math.round((1 - n / o) * 100) : 0, l = ((w = (b = this.product) == null ? void 0 : b.images) == null ? void 0 : w[0]) || this.c.gallery[0] || "", d = n !== null ? this.money(n) : t.price, p = o !== null ? this.money(o) : n === null ? t.compare : "", m = n !== null && t.qty > 1 ? Math.round(n / t.qty * 100) / 100 : 0;
    return s`<button type="button" class="${r}tier" role="radio" aria-checked="${i}" tabindex="${i ? 0 : -1}" @click=${() => this.activeTier = e}>
      ${t.badge ? s`<span class="${r}badge">${t.badge}</span>` : h}
      <span class="${r}tier-radio" aria-hidden="true"></span>
      ${l ? s`<span class="${r}tier-img" aria-hidden="true"><img src="${E(l, 120)}" alt="" loading="lazy" decoding="async" />${t.qty > 1 ? s`<b>×${t.qty}</b>` : h}</span>` : h}
      <span class="${r}tier-name">
        <strong>${t.title}${c > 0 ? s` <em class="${r}tier-save">${y("save")} ${c}%</em>` : h}</strong>
        ${t.subtitle ? s`<small>${t.subtitle}</small>` : h}
      </span>
      ${d ? s`<span class="${r}tier-price">
            <span class="${r}tier-now">${d}</span>
            ${p ? s`<s>${p}</s>` : h}
            ${m ? s`<small>${this.money(m)} / ${y("each")}</small>` : h}
          </span>` : h}
    </button>`;
  }
  renderTopBar(t, e) {
    if (!t.showTopBar || !t.topBar.length) return h;
    const i = t.topBar.length, r = this.topIndex % i, n = (c) => {
      this.topStopped = !0, this.topPaused = !0, this.topIndex = (r + c + i) % i;
    }, o = (c) => () => {
      this.topStopped || (this.topPaused = c);
    };
    return s`<div class="top" @mouseenter=${o(!0)} @mouseleave=${o(!1)} @focusin=${o(!0)} @focusout=${o(!1)}>
      <div class="container top-bar-inner">
        <button class="top-nav" type="button" aria-label="${y("previous")}" @click=${() => n(-1)}>${e ? ot : rt}</button>
        <ul class="top-list">
          ${t.topBar.map(
      (c, l) => s`<li class="top-item ${l === r ? "on" : ""}"><span class="ic" aria-hidden="true">${this.icon(c.icon)}</span>${c.text}</li>`
    )}
        </ul>
        <button class="top-nav" type="button" aria-label="${y("next")}" @click=${() => n(1)}>${e ? rt : ot}</button>
      </div>
    </div>`;
  }
  renderManualBuy(t) {
    const e = this.tierIndex(), i = e >= 0 ? t.tiers : [];
    return s`
      ${i.length ? s`<p class="label" id="tiers-label">${t.offersTitle}</p>
            <div class="tiers" role="radiogroup" aria-labelledby="tiers-label" @keydown=${(r) => this.arrowKeys(r, i.length, (n) => this.activeTier = n, e)}>
              ${i.map((r, n) => this.tierCard(r, n, n === e, ""))}
            </div>` : h}
      <div class="buy-row">
        <button class="cta" type="button" style="background:${t.ctaColor};color:${J(t.ctaColor)}" @click=${() => this.manualCta()}>${t.ctaText}</button>
      </div>
    `;
  }
  renderTabs(t) {
    var i;
    if (!t.showTabs || !t.tabs.length) return h;
    const e = Math.min(Math.max(this.activeTab, 0), t.tabs.length - 1);
    return s`<div class="tabs">
        <div class="tabs-head" role="tablist" @keydown=${(r) => this.arrowKeys(r, t.tabs.length, (n) => this.activeTab = n, e)}>
          ${t.tabs.map(
      (r, n) => s`<button
              class="tab"
              role="tab"
              type="button"
              id="tab-${n}"
              aria-controls="${n === e ? "panel" : h}"
              aria-selected="${n === e}"
              tabindex="${n === e ? 0 : -1}"
              @click=${() => this.activeTab = n}
            >${r.title}</button>`
    )}
        </div>
        <div class="tab-panel" role="tabpanel" id="panel" aria-labelledby="tab-${e}">${(i = t.tabs[e]) == null ? void 0 : i.content}</div>
      </div>
      <div class="acc">
        ${t.tabs.map(
      (r, n) => s`<div class="acc-item">
            <button class="acc-q" type="button" aria-expanded="${n === this.activeTab}" @click=${() => this.activeTab = this.activeTab === n ? -1 : n}>
              <span>${r.title}</span><span aria-hidden="true">${n === this.activeTab ? "−" : "+"}</span>
            </button>
            ${n === this.activeTab ? s`<div class="acc-a">${r.content}</div>` : h}
          </div>`
    )}
      </div>`;
  }
  render() {
    const t = this.c, e = this.product, i = W(), r = i === "rtl", n = (e == null ? void 0 : e.images) ?? [], o = [...n, ...t.gallery.filter((u) => !n.includes(u))], c = o.length ? o : [gt], l = Math.min(this.activeImage, c.length - 1), d = e && e.price ? this.money(e.price) : t.priceAfter ? this.money(t.priceAfter) : null, p = e ? e.regular ? this.money(e.regular) : null : t.priceBefore ? this.money(t.priceBefore) : null, m = e ? e.regular ? t.savings || s`${y("save")} ${this.money(Math.round((e.regular - e.price) * 100) / 100)}` : "" : t.savings, b = e ? !e.available : !1, w = t.review ? C(t.review.avatar) : "";
    return s`
      <link rel="stylesheet" href="${st}" />
      <section dir="${i}" style="background:${t.bg};--accent:${t.accent};--accent-soft:${U(t.accent, 0.1)}" aria-label="${t.title}">
        ${this.renderTopBar(t, r)}
        <div class="container">
          <div class="wrap">
            <div class="gallery">
              <img class="main-img" src="${E(c[l], 1e3)}" srcset="${pt(c[l], [480, 720, 900, 1e3]) ?? h}" sizes="(max-width: 820px) 75vw, 600px" width="1000" height="1000" alt="${t.title}" fetchpriority="${l === 0 ? "high" : "auto"}" decoding="async" />
              ${c.length > 1 ? s`<div class="thumbs">
                    ${c.slice(0, 6).map(
      (u, f) => s`<button class="thumb-btn" type="button" aria-label="${y("image", { n: f + 1 })}" aria-pressed="${f === l}" @click=${() => this.activeImage = f}>
                        <img src="${E(u, 200)}" alt="" width="200" height="200" loading="lazy" decoding="async" />
                      </button>`
    )}
                  </div>` : h}
            </div>

            <div class="info">
              <div class="rating">
                ${K(t.ratingValue, t.starsColor)}
                <span class="sr-only">${y("rating", { value: t.ratingValue })}</span>
                <strong aria-hidden="true">${t.ratingValue}/5</strong>
                ${t.ratingCount ? s`<span>· ${y("ratedBy", { count: t.ratingCount })}</span>` : h}
              </div>

              <h1 class="title">${t.title}</h1>
              ${t.subtitle ? s`<p class="subtitle">${t.subtitle}</p>` : h}

              <div class="price-row">
                ${d ? s`<span class="price">${t.priceFrom ? s`<span class="from">${y("startingFrom")}</span>` : h}${d}</span>` : h}
                ${p ? s`<span class="price-before">${p}</span>` : h}
                ${m ? s`<span class="savings">${m}</span>` : h}
                ${b ? s`<span class="stock out"><span class="dot"></span>${y("outOfStock")}</span>` : t.stock ? s`<span class="stock"><span class="dot"></span>${t.stock}</span>` : h}
              </div>

              ${t.points.length ? s`<ul class="points">${t.points.map((u) => s`<li><span class="tick" aria-hidden="true">✓</span><span>${u}</span></li>`)}</ul>` : h}

              ${t.productId ? s`<slot name="buy"></slot>` : this.renderManualBuy(t)}

              ${t.payments.length ? s`<div class="pay">
                    <ul aria-label="${y("securePayment")}">
                      ${t.payments.map(([u, f]) => s`<li><img src="${bt[u]}" alt="${f}" loading="lazy" decoding="async" /></li>`)}
                    </ul>
                    ${t.secureLabel ? s`<span class="secure">${t.secureLabel}</span>` : h}
                  </div>` : h}

              ${t.showTrust && t.trust.length ? s`<div class="trust-card">
                    ${t.trust.map((u) => s`<div class="trust-row"><span class="ic" aria-hidden="true">${this.icon(u.icon)}</span><span>${u.text}</span></div>`)}
                  </div>` : h}

              ${t.showReview && t.review ? s`<div class="review">
                    ${w ? s`<img class="avatar" src="${E(w, 160)}" alt="${t.review.name}" loading="lazy" decoding="async" />` : s`<span class="avatar" aria-hidden="true">${kt()}</span>`}
                    <div>
                      <p class="rtext">${t.review.text}</p>
                      ${t.review.name ? s`<div class="rname">${t.review.name}</div>` : h}
                      ${K(5, t.starsColor)}
                    </div>
                  </div>` : h}

              ${this.renderTabs(t)}
            </div>
          </div>
        </div>

        ${t.showLogos && t.logos.length ? s`<div class="logos">
              <div class="container logos-inner">
                ${t.logosTitle ? s`<span class="logos-title">${t.logosTitle}</span>` : h}
                ${t.logos.map(
      (u) => C(u.image) ? s`<span class="logo"><img src="${E(C(u.image), 320)}" alt="${u.name || ""}" loading="lazy" decoding="async" /></span>` : s`<span class="logo">${u.name}</span>`
    )}
              </div>
            </div>` : h}
      </section>
    `;
  }
};
N.properties = {
  config: { type: Object },
  activeImage: { state: !0 },
  activeTab: { state: !0 },
  activeTier: { state: !0 },
  topIndex: { state: !0 },
  product: { state: !0 }
}, N.styles = ht`
    :host { display: block; font-family: inherit; color: #1f2937; }
    * { box-sizing: border-box; }
    img { display: block; max-width: 100%; }
    .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; }
    .container { max-width: 1240px; margin-inline: auto; padding-inline: 1rem; }

    /* Top bar */
    .top { border-bottom: 1px solid #eceef1; background: #fff; }
    .top-bar-inner { display: block; }
    .top-list { display: flex; justify-content: space-between; gap: 1rem; margin: 0; padding: 0.9rem 0; list-style: none; }
    .top-item { display: flex; align-items: center; gap: 0.55rem; font-size: 0.92rem; font-weight: 600; color: #111827; }
    .top-item .ic { width: 22px; height: 22px; flex: 0 0 auto; color: #111827; }
    .top-item .ic svg { width: 100%; height: 100%; }
    .top-nav { display: none; }

    /* Product area */
    .wrap { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 3rem; padding-block: 1.75rem 2.25rem; align-items: start; }
    .gallery { position: sticky; top: 1rem; }
    .main-img { width: 100%; aspect-ratio: 1 / 1; object-fit: cover; background: #f3f4f6; border-radius: 4px; }
    .thumbs { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 0.9rem; margin-top: 1.25rem; }
    .thumb-btn { padding: 0; border: 2px solid transparent; background: #f3f4f6; border-radius: 6px; cursor: pointer; overflow: hidden; aspect-ratio: 1.15 / 1; }
    .thumb-btn[aria-pressed="true"] { border-color: #111827; }
    .thumb-btn:focus-visible { outline: 2px solid #111827; outline-offset: 2px; }
    .thumb-btn img { width: 100%; height: 100%; object-fit: cover; }

    .info { min-width: 0; display: flex; flex-direction: column; gap: 1.15rem; }
    .rating { display: flex; align-items: center; flex-wrap: wrap; gap: 0.45rem; font-size: 0.92rem; color: #4b5563; }
    .stars { display: inline-flex; gap: 2px; }
    .stars svg { width: 18px; height: 18px; display: block; }
    .rating strong { color: #111827; }
    h1.title { margin: 0; font-size: 2.35rem; line-height: 1.25; font-weight: 700; color: #111827; letter-spacing: -0.01em; }
    .subtitle { margin: -0.4rem 0 0; color: #4b5563; font-size: 1.02rem; line-height: 1.7; }

    .price-row { display: flex; align-items: center; flex-wrap: wrap; gap: 0.6rem 1rem; }
    .price { font-size: 1.45rem; font-weight: 700; color: #111827; }
    .price .from { font-weight: 500; color: #4b5563; font-size: 1.05rem; margin-inline-end: 0.35rem; }
    .price-before { color: #9ca3af; text-decoration: line-through; font-size: 1.05rem; }
    .savings { background: var(--accent-soft); color: var(--accent); font-size: 0.85rem; font-weight: 700; padding: 0.2rem 0.6rem; border-radius: 6px; }
    .stock { display: inline-flex; align-items: center; gap: 0.5rem; font-size: 0.88rem; color: #4b5563; }
    .stock .dot { width: 12px; height: 12px; border-radius: 50%; background: #f59e0b; box-shadow: 0 0 0 4px rgba(245, 158, 11, 0.18); }
    .stock.out .dot { background: #dc2626; box-shadow: 0 0 0 4px rgba(220, 38, 38, 0.15); }
    .money { display: inline-flex; align-items: baseline; gap: 0.2em; direction: ltr; unicode-bidi: isolate; white-space: nowrap; }
    .sar { font-style: normal; font-size: 0.85em; }

    .points { list-style: none; margin: 0; padding: 0; display: grid; gap: 0.7rem; }
    .points li { display: flex; align-items: flex-start; gap: 0.7rem; line-height: 1.55; color: #374151; }
    .points .tick { width: 22px; height: 22px; flex: 0 0 auto; border-radius: 50%; background: #6b7280; color: #fff; display: grid; place-items: center; font-size: 0.72rem; margin-top: 1px; }

    /* Offers + button (manual mode) */
    .label { font-weight: 700; color: #111827; margin: 0.2rem 0 -0.4rem; }
    .tiers{display:flex;flex-direction:column;gap:12px;margin:0;padding:0;border:0}
    .tier{position:relative;display:flex;align-items:center;gap:10px;width:100%;min-height:68px;padding:12px 14px;border:1.5px solid #e5e7eb;border-radius:14px;background:#fff;cursor:pointer;text-align:start;font:inherit;color:#111827;transition:border-color .15s,background .15s}
    .tier:hover{border-color:#d1d5db}
    .tier[aria-checked="true"]{border:2px solid var(--accent);background:var(--accent-soft)}
    .tier:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
    .tier-radio{flex:none;width:20px;height:20px;border-radius:50%;border:2px solid #c4c8cf;background:#fff}
    .tier[aria-checked="true"] .tier-radio{border-color:var(--accent);background:var(--accent);box-shadow:inset 0 0 0 4px #fff}
    .tier-img{position:relative;flex:none;width:48px;height:48px}
    .tier-img img{width:100%;height:100%;object-fit:cover;border-radius:8px;display:block}
    .tier-img b{position:absolute;bottom:-6px;inset-inline-start:-6px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;line-height:1;padding:3px 6px;border-radius:999px;direction:ltr}
    .tier-name{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
    .tier-name strong{font-size:16px;font-weight:700;line-height:1.35}
    .tier-name small{font-size:12px;color:#6b7280}
    .tier-save{display:inline-block;font-style:normal;font-size:11px;font-weight:700;color:#fff;background:var(--accent);padding:2px 8px;border-radius:999px;margin-inline-start:4px;vertical-align:middle;white-space:nowrap}
    .tier-price{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:1px;text-align:end;white-space:nowrap}
    .tier-now{font-weight:700;font-size:16px}
    .tier-price s{color:#9ca3af;font-size:12px;font-weight:500}
    .tier-price small{color:#6b7280;font-size:11px}
    .badge{position:absolute;top:-11px;inset-inline-start:14px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;padding:2px 10px;border-radius:999px;white-space:nowrap}

    .buy-row { display: flex; gap: 0.75rem; }
    .qty { flex: 0 0 96px; min-height: 54px; border: 0; border-radius: 10px; background: #f3f4f6; padding: 0 0.75rem; font: inherit; font-size: 1rem; }
    .cta { flex: 1 1 auto; min-height: 54px; border: 0; border-radius: 10px; font: inherit; font-size: 1.15rem; font-weight: 700; cursor: pointer; transition: filter 0.15s; }
    .cta:hover { filter: brightness(0.94); }
    .cta:focus-visible { outline: 3px solid currentColor; outline-offset: 3px; }

    .pay { display: flex; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
    .pay ul { display: flex; flex-wrap: wrap; gap: 0.4rem; margin: 0; padding: 0; list-style: none; }
    .pay img { height: 28px; width: auto; }
    .pay .secure { color: #4b5563; font-size: 0.92rem; margin-inline-start: 0.5rem; }

    .trust-card { background: #ececec; border-radius: 6px; padding: 1.25rem 1.4rem; display: grid; gap: 1rem; }
    .trust-row { display: flex; align-items: center; gap: 0.8rem; color: #374151; font-size: 0.98rem; }
    .trust-row .ic { width: 22px; height: 22px; flex: 0 0 auto; color: #6b7280; }
    .trust-row .ic svg { width: 100%; height: 100%; }

    .review { display: flex; gap: 1.25rem; align-items: center; }
    .review .avatar { width: 92px; height: 92px; border-radius: 50%; object-fit: cover; flex: 0 0 auto; background: #bcb6b6; color: #fff; display: grid; place-items: center; overflow: hidden; }
    .review .avatar svg { width: 55%; height: 55%; }
    .review .rtext { margin: 0 0 0.5rem; color: #374151; line-height: 1.65; }
    .review .rname { font-weight: 700; margin-bottom: 0.25rem; }

    .tabs-head { display: flex; border-bottom: 2px solid #e5e7eb; overflow-x: auto; scrollbar-width: none; }
    .tab { padding: 0.7rem 1.2rem; border: 0; background: none; font: inherit; font-weight: 600; color: #6b7280; cursor: pointer; white-space: nowrap; margin-bottom: -2px; border-bottom: 2px solid transparent; }
    .tab[aria-selected="true"] { color: #111827; background: #e5e7eb; border-bottom-color: #111827; }
    .tab:focus-visible { outline: 2px solid #111827; outline-offset: -2px; }
    .tab-panel { padding: 1rem 0.2rem 0; color: #4b5563; line-height: 1.85; white-space: pre-line; }
    .acc { display: none; }
    .acc-item + .acc-item { margin-top: 0.6rem; }
    .acc-q { width: 100%; display: flex; justify-content: space-between; align-items: center; gap: 0.75rem; padding: 0.8rem 1rem; background: #e5e7eb; border: 0; border-radius: 4px; font: inherit; font-weight: 600; color: #111827; text-align: start; cursor: pointer; }
    .acc-a { padding: 0.8rem 0.25rem 0.2rem; color: #4b5563; line-height: 1.8; white-space: pre-line; }

    /* Logos strip */
    .logos { background: #f2f2f2; }
    .logos-inner { display: flex; align-items: center; justify-content: space-between; gap: 1.5rem 2.5rem; flex-wrap: wrap; padding-block: 1.6rem; }
    .logos-title { color: #4b5563; font-size: 0.92rem; }
    .logo { color: #6b7280; font-size: 1.15rem; font-weight: 600; }
    .logo img { max-height: 34px; width: auto; filter: grayscale(1); opacity: 0.75; }

    @media (max-width: 1024px) {
      .wrap { gap: 2.5rem; }
      h1.title { font-size: 2rem; }
    }
    @media (max-width: 820px) {
      .top-bar-inner { display: flex; align-items: center; justify-content: space-between; }
      .top-list { justify-content: center; padding: 0.7rem 0; }
      .top-list .top-item { display: none; }
      .top-list .top-item.on { display: flex; }
      .top-nav { display: grid; place-items: center; width: 32px; height: 32px; border: 0; background: none; cursor: pointer; color: #111827; }
      .top-nav svg { width: 18px; height: 18px; }
      .wrap { grid-template-columns: 1fr; gap: 1.1rem; padding-block: 0.75rem 1.25rem; }
      .info { gap: 0.9rem; }
      .gallery { position: static; }
      .thumbs { gap: 0.55rem; }
      h1.title { font-size: 1.7rem; }
      .review .avatar { width: 52px; height: 52px; }
      .tabs { display: none; }
      .acc { display: block; }
      .logos-inner { justify-content: center; text-align: center; }
      .logos-title { width: 100%; }
    }
  `;
let D = N;
typeof D < "u" && D.registerSallaComponent("salla-hero");
export {
  D as default
};
