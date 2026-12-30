import { html, nothing } from "lit";
import { PAYMENTS } from "./payments";
import { color, contrastText, isOn, number, option, safeUrl, t, textOr } from "./utils";

type Dict = Record<string, unknown>;

const PAYMENT_LABELS: [string, string][] = [
  ["mada", "mada"],
  ["applepay", "Apple Pay"],
  ["stcpay", "STC Pay"],
  ["tabby", "Tabby"],
  ["tamara", "Tamara"],
  ["mastercard", "Mastercard"],
  ["googlepay", "Google Pay"],
];

/** Logos shown when the merchant has not changed the switches yet. */
const DEFAULT_PAYMENTS = ["mada", "applepay", "stcpay", "tabby", "mastercard"];

/** Five stars, partially filled to match `value` (0–5). */
export function stars(value: number, fill: string) {
  // Deterministic gradient ids: identical stars share an identical definition.
  const id = `lp-star-${fill.replace("#", "")}`;
  return html`<span class="stars" aria-hidden="true">
    ${[0, 1, 2, 3, 4].map((i) => {
      const pct = Math.round(Math.max(0, Math.min(1, value - i)) * 100);
      return html`<svg viewBox="0 0 20 20">
        <defs>
          <linearGradient id="${id}-${pct}">
            <stop offset="${pct}%" stop-color="${fill}"></stop>
            <stop offset="${pct}%" stop-color="#d1d5db"></stop>
          </linearGradient>
        </defs>
        <path
          fill="url(#${id}-${pct})"
          d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z"
        ></path>
      </svg>`;
    })}
  </span>`;
}

function findHero(): HTMLElement | undefined {
  return Array.from(document.querySelectorAll("body *")).find((el) => /^SALLA-HERO(-|$)/.test(el.tagName)) as
    | HTMLElement
    | undefined;
}

function scrollTo(el: HTMLElement, block: ScrollLogicalPosition = "start") {
  const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block });
}

/** Salla's own quick-buy section (added by Salla at the end of a product landing page). */
export function quickBuySection(): HTMLElement | null {
  const section = document.querySelector<HTMLElement>("section.s-block--fast-checkout");
  if (section) return section;
  const widget = document.querySelector<HTMLElement>("salla-mini-checkout-widget");
  return (widget?.closest("section") as HTMLElement | null) ?? widget;
}

/**
 * On phones Salla shows no quick-buy section: it has a sticky bar at the bottom whose buy button
 * opens a bottom sheet with the quantity, login and payment. This finds that button.
 */
export function quickBuyMobileButton(): HTMLElement | null {
  for (const qb of Array.from(document.querySelectorAll("salla-quick-buy"))) {
    const bar = qb.closest<HTMLElement>("div.fixed");
    if (!bar || bar.offsetWidth === 0 || getComputedStyle(bar).display === "none") continue;
    const btn = Array.from(bar.querySelectorAll<HTMLElement>("button")).find(
      (b) => !b.closest("salla-quick-buy") && b.offsetWidth > 0
    );
    if (btn) return btn;
  }
  return null;
}

/** Salla's quick buy is on this page: the section (desktop) or the sticky bar (phones). */
export function hasQuickBuy(): boolean {
  return !!(quickBuySection() || quickBuyMobileButton());
}

/** Writes the quantity into Salla's quantity control. Returns false when it already shows it, or is not there yet. */
function writeQuantity(root: HTMLElement, qty: number): boolean {
  const input = root.querySelector<HTMLElement & { setValue?: (n: number) => unknown }>("salla-quantity-input");
  const field = root.querySelector<HTMLInputElement>('input[name="quantity"]');
  if (field && Number(field.value) === qty) return false;
  if (typeof input?.setValue === "function") {
    input.setValue(qty);
    return true;
  }
  if (!field) return false;
  field.value = String(qty);
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

let quantityTimer = 0;

/**
 * Puts the chosen quantity into Salla's quick buy. The widget draws its quantity control late and can
 * draw it again at 1, so the quantity is checked for a few seconds, until the customer touches the widget.
 */
function setQuickBuyQuantity(find: () => HTMLElement | null | undefined, qty: number) {
  window.clearInterval(quantityTimer);
  let touched: HTMLElement | null = null;
  let tries = 0;
  const stop = () => {
    window.clearInterval(quantityTimer);
    touched?.removeEventListener("pointerdown", stop, true);
    touched?.removeEventListener("keydown", stop, true);
  };
  const apply = () => {
    const root = find();
    if (root && root !== touched) {
      touched?.removeEventListener("pointerdown", stop, true);
      touched?.removeEventListener("keydown", stop, true);
      touched = root;
      root.addEventListener("pointerdown", stop, true);
      root.addEventListener("keydown", stop, true);
    }
    if (root) writeQuantity(root, qty);
    if (++tries > 20) stop();
  };
  quantityTimer = window.setInterval(apply, 200);
  apply();
}

/**
 * Salla's quick-buy section stores the visitor's cart in the SDK without its { cart } wrapper. Every
 * cart.addItem() after that fails ("Cannot read properties of undefined (reading 'id')"), so neither the
 * hero nor the bundles app can add to the cart. This puts the wrapper back; call it before adding.
 */
export function repairSallaCart() {
  const w = window as unknown as { salla?: any; Salla?: any };
  for (const sdk of new Set([w.salla, w.Salla])) {
    const api = sdk?.cart?.api;
    const latest = api?.latestCart;
    if (latest && typeof latest === "object" && !latest.cart) api.latestCart = latest.id ? { cart: latest } : null;
  }
}

/** The bundles app's offers, when they are showing inside the Hero. */
export function bundlesWidget(): HTMLElement | null {
  const w = document.getElementById("bundle-pro-widget");
  return w && w.childElementCount > 0 && w.offsetHeight > 0 ? w : null;
}

/** The app's offers are drawn and can be bought (not its loading placeholder or an error). */
export function bundlesReady(): boolean {
  return !!bundlesWidget()?.querySelector("[data-bp-bar-id]");
}

/**
 * Where every "buy" button on the landing page takes the customer, decided by the Hero's setup:
 * 1. Hero set to open a link → that link.
 * 2. Bundles app offers showing in the Hero → up to those offers (Salla's quick-buy section
 *    sells one product without the bundle discount, so the offer is chosen in the Hero).
 * 3. Salla's quick-buy section on the page → down to it, with the quantity chosen in the Hero.
 * 4. Otherwise → the Hero (or the top of the page).
 */
export function goToPurchase(qty?: number) {
  const hero = findHero();
  const link = hero?.dataset.wahajLink;
  if (hero?.dataset.wahajAction === "link" && link) {
    window.location.href = link;
    return;
  }
  const bundles = bundlesWidget();
  if (bundles) {
    scrollTo(bundles, "center");
    return;
  }
  const section = quickBuySection();
  if (section) {
    const want = qty ?? Number(hero?.dataset.wahajQty || 1);
    if (want > 1) setQuickBuyQuantity(quickBuySection, want);
    scrollTo(section);
    return;
  }
  const mobile = quickBuyMobileButton();
  if (mobile) {
    mobile.click();
    // The sheet builds its quantity control when it opens.
    const want = qty ?? Number(hero?.dataset.wahajQty || 1);
    if (want > 1)
      setQuickBuyQuantity(() => document.querySelector("salla-mini-checkout-widget")?.closest<HTMLElement>("div.fixed"), want);
    return;
  }
  if (hero) scrollTo(hero);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

/** Kept for older callers: same as goToPurchase(). */
export function scrollToPurchase() {
  goToPurchase();
}

/** Normalised call-to-action settings read from a component config. */
export function readCta(cfg: Dict, defaults: { text: string; enabled?: boolean }) {
  const bg = color(cfg.cta_color, "#1a8917");
  // One switch per logo: pay_mada, pay_applepay, ...
  const selected = PAYMENT_LABELS.map(([k]) => k).filter((k) => isOn(cfg[`pay_${k}`], DEFAULT_PAYMENTS.includes(k)));
  return {
    enabled: isOn(cfg.show_cta, defaults.enabled ?? true),
    text: textOr(cfg.cta_text, defaults.text),
    note: textOr(cfg.cta_note, ""),
    bg,
    fg: contrastText(bg),
    action: option(cfg.cta_action, "scroll"),
    link: safeUrl(cfg.cta_link),
    showRating: isOn(cfg.show_rating, true),
    rating: number(cfg.rating_value, 4.8, 0, 5),
    ratingCount: textOr(cfg.rating_count, "5000"),
    starsColor: color(cfg.stars_color, "#f5a623"),
    payments: PAYMENT_LABELS.filter(([key]) => selected.includes(key)),
  };
}

export type Cta = ReturnType<typeof readCta>;

/** Rating row + primary button + payment logos, identical across components. */
export function ctaBlock(cta: Cta, extraClass = "") {
  if (!cta.enabled) return nothing;
  const style = `background:${cta.bg};color:${cta.fg}`;
  const button =
    cta.action === "link" && cta.link
      ? html`<a class="cta-btn" style="${style}" href="${cta.link}">${cta.text}</a>`
      : html`<button class="cta-btn" type="button" style="${style}" @click=${() => goToPurchase()}>${cta.text}</button>`;

  return html`<div class="cta-block ${extraClass}">
    ${cta.showRating
      ? html`<div class="cta-rating">
          ${stars(cta.rating, cta.starsColor)}
          <span class="sr-only">${t("rating", { value: cta.rating })}</span>
          <strong aria-hidden="true">${cta.rating}</strong>
          ${cta.ratingCount ? html`<span>· ${t("reviews", { count: cta.ratingCount })}</span>` : nothing}
        </div>`
      : nothing}
    ${button}
    ${cta.note ? html`<p class="cta-note">${cta.note}</p>` : nothing}
    ${cta.payments.length
      ? html`<ul class="pay" aria-label="${t("securePayment")}">
          ${cta.payments.map(
            ([key, label]) => html`<li><img src="${PAYMENTS[key]}" alt="${label}" loading="lazy" decoding="async" /></li>`
          )}
        </ul>`
      : nothing}
  </div>`;
}

/** Previous / next buttons for a horizontal `.track` scroller. */
export function scrollTrack(host: HTMLElement | ShadowRoot | null, selector: string, dir: 1 | -1, rtl: boolean) {
  const track = host?.querySelector(selector) as HTMLElement | null;
  if (!track) return;
  const step = Math.max(track.clientWidth * 0.8, 240);
  track.scrollBy({ left: step * dir * (rtl ? -1 : 1), behavior: "smooth" });
}

export const chevron = html`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
export const chevronNext = html`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
  <path d="M9 5l7 7-7 7" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
</svg>`;
