import { Suspense, lazy, useEffect, useMemo, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { useNavigate } from "@tanstack/react-router";
import {
  X,
  Mail,
  MapPin,
  LocateFixed,
  Check,
  Loader2,
  Phone,
  FileDown,
  ChevronDown,
  Plus,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { categories } from "@/data/products";
import { site, salesTeam } from "@/data/site";
import { track } from "@/lib/analytics";
import { downloadQuotationPdf, quotationFileName } from "@/lib/quote-pdf";
import { submitQuoteRequest } from "@/lib/quotes.functions";
import { getReatechFormToken } from "@/lib/reatech/contact.functions";
import { captureFirstTouch, getAttribution } from "@/lib/attribution";
import {
  quoteSchema,
  timeframes,
  quantityUnits,
  mapsLinkFor,
  siteAccessOptions,
  offloadingOptions,
  TOKEN_MAX_AGE_MS,
  quoteReceiptMessage,
  MAX_QUOTE_ITEMS,
  addToItems,
  defaultUnitFor,
  emptyItem,
  itemsFromDraft,
  itemsToFields,
} from "@/lib/quote-shared";
import type { ContactMethod, QuoteInput, QuoteItem } from "@/lib/quote-shared";
import { WhatsAppIcon } from "./SocialIcons";
import type { QuotePrefill } from "./QuoteProvider";

const DRAFT_KEY = "midrift:quote-draft";

const LocationPicker = lazy(() => import("./LocationPicker"));

type Errors = Partial<Record<keyof QuoteInput, string | undefined>>;

/** Fields that live under "Add more details (optional)". */
const OPTIONAL_FIELDS = [
  "email",
  "company",
  "siteAccess",
  "offloading",
  "timeframe",
  "notes",
] as const satisfies readonly (keyof QuoteInput)[];

const field =
  "block w-full min-h-12 rounded-lg border border-input bg-background px-3.5 text-base text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground focus-visible:ring-2 focus-visible:ring-foreground/20 disabled:opacity-60";
const errCls = "border-destructive";
const labelCls = "mb-1.5 block text-[15px] font-semibold text-foreground";
const hintCls = "mt-1.5 text-[13px] text-muted-foreground";
const errTextCls = "mt-1.5 text-[13px] font-medium text-destructive";
const secondaryBtn =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-input bg-card px-5 text-[15px] font-semibold text-foreground transition-colors hover:bg-concrete";

const READY_MIX = "Ready-mix concrete";
const knownProducts = new Set([
  ...categories.flatMap((c) => [c.name, ...c.products.map((p) => p.name)]),
  READY_MIX,
  "Other",
]);

const validQuantity = (q: string) => /^[0-9.,]{0,20}$/.test(q.trim());

type FormState = {
  fullName: string;
  company: string;
  phone: string;
  email: string;
  preferredContact: ContactMethod;
  items: QuoteItem[];
  deliveryMode: "delivery" | "collection";
  siteAccess: string;
  offloading: string;
  locationText: string;
  timeframe: string;
  notes: string;
  website: string;
};

const emptyForm: FormState = {
  fullName: "",
  company: "",
  phone: "",
  email: "",
  preferredContact: "whatsapp",
  items: [emptyItem()],
  deliveryMode: "delivery",
  siteAccess: "",
  offloading: "",
  locationText: "",
  timeframe: "",
  notes: "",
  website: "",
};

function hasOptionalValues(f: FormState) {
  return (
    !!(
      f.email ||
      f.company ||
      f.siteAccess ||
      f.offloading ||
      f.timeframe ||
      f.notes
    ) ||
    f.deliveryMode === "collection" ||
    f.preferredContact !== "whatsapp"
  );
}

export function QuoteDialog({
  open,
  product,
  sourcePage,
  prefill,
  onClose,
}: {
  open: boolean;
  product?: string | undefined;
  sourcePage?: string | undefined;
  prefill?: QuotePrefill | undefined;
  onClose: () => void;
}) {
  const submit = useServerFn(submitQuoteRequest);
  const fetchToken = useServerFn(getReatechFormToken);
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const idemKeyRef = useRef<string | null>(null);
  const tokenRef = useRef<{ token: string; issuedAt: number } | null>(null);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [showDetails, setShowDetails] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [showPeople, setShowPeople] = useState(false);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | undefined>(undefined);
  const [pdfSaved, setPdfSaved] = useState(false);
  const [openedWhatsApp, setOpenedWhatsApp] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    reference: string;
    syncStatus: string;
    whatsappMessage: string;
    emailSubject: string;
    emailBody: string;
  } | null>(null);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [consentContact, setConsentContact] = useState(false);
  const [consentMarketing, setConsentMarketing] = useState(false);

  useEffect(() => {
    captureFirstTouch();
  }, []);

  useEffect(() => {
    if (open) {
      returnFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      // Restore an unsent draft (survives refresh / lost connection), then apply any prefill.
      let draft: Record<string, unknown> = {};
      try {
        draft = JSON.parse(localStorage.getItem(DRAFT_KEY) ?? "{}") ?? {};
      } catch {
        /* ignore */
      }
      const { idem, items: _i, product: _p, quantity: _q, unit: _u, ...draftFields } = draft;
      idemKeyRef.current = typeof idem === "string" ? idem : crypto.randomUUID();
      const { quantity, unit, ...otherPrefill } = prefill ?? {};
      const definedPrefill = Object.fromEntries(
        Object.entries(otherPrefill).filter(([, v]) => typeof v === "string" && v.trim() !== ""),
      ) as Partial<FormState>;
      const next: FormState = {
        ...form,
        ...(draftFields as Partial<FormState>),
        ...definedPrefill,
        items: addToItems(itemsFromDraft(draft), { product, quantity, unit }),
        website: "",
      };
      setForm(next);
      // Show the optional section straight away if it already holds answers.
      setShowDetails(hasOptionalValues(next));
      setSubmitError(null);
      setShowPeople(false);
      tokenRef.current = null;
      void fetchToken()
        .then((t) => {
          if (t.status === "ok") tokenRef.current = { token: t.token, issuedAt: t.issuedAt };
        })
        .catch(() => {
          /* token is optional — the lead is still saved */
        });
      track("quote_form_opened", {
        source_page: sourcePage ?? "unknown",
        product: product ?? "none",
      });
      setTimeout(
        () => dialogRef.current?.querySelector<HTMLElement>("input,select,button")?.focus(),
        60,
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, product, sourcePage, prefill]);

  useEffect(() => {
    if (!open || result) return;
    try {
      const { website: _w, ...rest } = form;
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...rest, idem: idemKeyRef.current }));
    } catch {
      /* ignore */
    }
  }, [form, open, result]);

  // Escape closes, Tab stays inside the dialog, page scroll is locked and the
  // mobile action bar is hidden (html[data-quote-open], styles.css).
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.setAttribute("data-quote-open", "");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const box = dialogRef.current;
      if (!box) return;
      const focusables = Array.from(
        box.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]):not([tabindex="-1"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement;
      if (e.shiftKey && (active === first || !box.contains(active))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !box.contains(active))) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      root.removeAttribute("data-quote-open");
      returnFocusRef.current?.focus?.();
    };
  }, [open, onClose]);

  // Close from anywhere (Escape, backdrop, Close button): a finished request is cleared.
  const closeRef = useRef<() => void>(onClose);
  closeRef.current = () => {
    if (sending) return;
    if (result) {
      resetReceipt();
    }
    onClose();
  };

  const startedRef = useRef(false);
  const markStarted = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    track("quote_form_started", { source_page: sourcePage ?? "unknown" });
  };
  const changeItems = (change: (items: QuoteItem[]) => QuoteItem[]) => {
    markStarted();
    setForm((f) => ({ ...f, items: change(f.items) }));
    setErrors((p) => ({ ...p, product: undefined, quantity: undefined }));
  };
  const setItem = (index: number, patch: Partial<QuoteItem>) =>
    changeItems((items) => items.map((it, i) => (i === index ? { ...it, ...patch } : it)));
  const focusProduct = (index: number) =>
    setTimeout(
      () =>
        dialogRef.current
          ?.querySelector<HTMLElement>(index === 0 ? "#qd-product" : `#qd-product-${index}`)
          ?.focus(),
      30,
    );
  const addItem = () => {
    focusProduct(form.items.length);
    changeItems((items) => [...items, emptyItem()]);
  };
  const removeItem = (index: number) => {
    focusProduct(Math.max(0, index - 1));
    changeItems((items) => items.filter((_, i) => i !== index));
  };
  const badQuantity = (index: number) =>
    !!errors.quantity && !validQuantity(form.items[index]?.quantity ?? "");

  const set = (k: Exclude<keyof FormState, "items">) => (e: { target: { value: string } }) => {
    markStarted();
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const mapsLink = useMemo(
    () => mapsLinkFor(coords?.lat, coords?.lng, form.locationText),
    [coords, form.locationText],
  );

  function useMyLocation() {
    if (!("geolocation" in navigator)) {
      toast.error("Location isn't available on this device. Please type it instead.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setShowMap(true);
        track("location_selected", { method: "device" });
        toast.success("Location selected");
      },
      () => toast.error("We couldn't get your location. Please type it instead."),
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (sending) return;

    const wanted = itemsToFields(form.items);
    const tok = tokenRef.current;
    const tokenFresh = tok && Date.now() - tok.issuedAt < TOKEN_MAX_AGE_MS;
    const payload: QuoteInput = {
      ...(idemKeyRef.current ? { idempotencyKey: idemKeyRef.current } : {}),
      fullName: form.fullName,
      company: form.company,
      phone: form.phone,
      email: form.email,
      preferredContact: form.preferredContact,
      ...wanted,
      deliveryMode: form.deliveryMode,
      siteAccess: form.siteAccess as QuoteInput["siteAccess"],
      offloading: form.offloading as QuoteInput["offloading"],
      locationText: form.locationText,
      ...(coords ? { lat: coords.lat, lng: coords.lng } : {}),
      timeframe: form.timeframe,
      notes: form.notes,
      sourcePage: sourcePage ?? "unknown",
      attribution: getAttribution({
        page: sourcePage ?? window.location.pathname,
        // Attribution keeps a short label; the full list is in the request itself.
        product: wanted.product.slice(0, 120),
        cta: "quote_dialog",
      }),
      consentContact: consentContact as true,
      consentMarketing,
      ...(tok && tokenFresh ? { formToken: tok.token, tokenIssuedAt: tok.issuedAt } : {}),
      website: form.website,
    };

    const parsed = quoteSchema.safeParse(payload);
    const quantitiesOk = form.items.every((i) => validQuantity(i.quantity));
    if (!parsed.success || !quantitiesOk) {
      const next: Errors = quantitiesOk ? {} : { quantity: "Use numbers only, for example 500" };
      for (const issue of parsed.error?.issues ?? []) {
        const key = issue.path[0] as keyof QuoteInput;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      const optionalError = OPTIONAL_FIELDS.some((k) => next[k]);
      if (optionalError) setShowDetails(true);
      // Move focus to the first field with a problem.
      setTimeout(() => {
        dialogRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
      }, 30);
      toast.error("Please check the highlighted fields.");
      return;
    }

    setSending(true);
    setSubmitError(null);
    try {
      const res = await submit({ data: payload });
      if (!res.ok) {
        setSubmitError(`${res.message} Support reference: ${res.diagnosticId}`);
        toast.error(res.message);
        return;
      }
      toast.dismiss();
      setResult(res);
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* ignore */
      }
      // Optional analytics must not put a saved quote into the failure path.
      try {
        track("quote_form_submitted", {
          source_page: sourcePage ?? "unknown",
          product: wanted.product.slice(0, 120),
          product_count: form.items.filter((i) => i.product).length,
          contact_method: form.preferredContact,
          has_coordinates: !!coords,
          delivery_mode: form.deliveryMode,
          timeframe: form.timeframe || "unspecified",
        });
      } catch {
        /* receipt remains successful if an analytics provider fails */
      }
      setTimeout(
        () => dialogRef.current?.querySelector<HTMLElement>("#quote-dialog-title")?.focus(),
        30,
      );
    } catch {
      // Draft + idempotency key are kept, so retrying never creates a duplicate.
      setSubmitError(
        "We couldn't send your request. Your details are saved on this screen. Tap \u201cSave and continue\u201d to try again, or message us on WhatsApp.",
      );
      toast.error("We couldn't send your request right now. Please try again.");
    } finally {
      setSending(false);
    }
  }

  /** Builds and downloads the quotation PDF for a saved reference. */
  async function savePdf(reference: string) {
    try {
      const wanted = itemsToFields(form.items);
      const link = mapsLinkFor(coords?.lat ?? null, coords?.lng ?? null, form.locationText);
      await downloadQuotationPdf({
        reference,
        fullName: form.fullName,
        phone: form.phone,
        ...(form.email ? { email: form.email } : {}),
        product: wanted.product,
        ...(wanted.quantity ? { quantityLabel: `${wanted.quantity} ${wanted.unit}` } : {}),
        locationText: form.locationText,
        ...(link ? { mapsLink: link } : {}),
        ...(form.timeframe ? { timeframe: form.timeframe } : {}),
        ...(form.notes ? { notes: form.notes } : {}),
      });
      setPdfSaved(true);
      toast.success("PDF copy of your request downloaded");
    } catch {
      toast.error("Couldn't create the PDF. You can still send your request.");
    }
  }

  /** Clears a finished request, so the next one starts with an empty list. */
  function resetReceipt() {
    setResult(null);
    setPdfSaved(false);
    setOpenedWhatsApp(false);
    setForm((f) => ({ ...f, items: [emptyItem()], notes: "" }));
  }

  /** Closes the success screen (the visitor stays on the page they were on). */
  function finish() {
    resetReceipt();
    onClose();
  }

  /** Closes the dialog and returns the visitor to the home page. */
  function finishHome() {
    finish();
    void navigate({ to: "/" });
  }

  if (!open) return null;

  const pdfNote = result && pdfSaved
    ? `\n\nA PDF copy of this request (${quotationFileName(result.reference)}) has been downloaded on my device. I will attach it here.`
    : "";
  const waHrefFor = (number: string) =>
    result
      ? `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(result.whatsappMessage + pdfNote)}`
      : "#";
  const mailHref = result
    ? `mailto:${site.email}?subject=${encodeURIComponent(result.emailSubject)}&body=${encodeURIComponent(
        (result.emailBody + pdfNote).replace(/\r?\n/g, "\r\n"),
      )}`
    : "#";

  const describedBy = (id: string, hasError: boolean, hint?: string) =>
    [hint, hasError ? `${id}-err` : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 p-0 sm:items-center sm:p-6 print:hidden"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeRef.current();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-dialog-title"
        aria-describedby="quote-dialog-intro"
        data-cta-zone="quote-dialog"
        className="raised relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-2xl border border-hairline bg-card p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-card-foreground sm:max-h-[88dvh] sm:rounded-2xl sm:p-7 md:p-8"
      >
        <div className="flex items-start justify-between gap-4">
          {result ? (
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-success text-white">
                <Check className="size-5" aria-hidden="true" />
              </span>
              <h2 id="quote-dialog-title" tabIndex={-1} className="display-3 outline-none">
                {openedWhatsApp ? "Did it send?" : "Saved. Now send it to sales"}
              </h2>
            </div>
          ) : (
            <h2 id="quote-dialog-title" tabIndex={-1} className="display-3 pt-2 outline-none">
              Get a written quote
            </h2>
          )}
          <button
            type="button"
            onClick={() => closeRef.current()}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-input px-4 text-[15px] font-semibold transition-colors hover:bg-concrete"
          >
            <X className="size-5" aria-hidden="true" />
            Close
          </button>
        </div>

        {result ? (
          <div>
            <p
              id="quote-dialog-intro"
              className="mt-4 text-[15px] text-muted-foreground"
              role="status"
            >
              {openedWhatsApp
                ? "We opened WhatsApp with your request filled in. Press send there and our sales team will reply. If it didn't open, call us or send it by email."
                : quoteReceiptMessage(result.syncStatus)}
            </p>
            <p className="mt-4 rounded-lg border border-hairline bg-background px-4 py-3 text-[15px]">
              Reference: <strong className="font-mono tnum">{result.reference}</strong>
            </p>
            <p className="mt-2 text-[13px] text-muted-foreground">
              We confirm price, availability and delivery in writing.
            </p>

            <a
              href={waHrefFor(site.whatsapp)}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                track("whatsapp_sales_clicked", { stage: "success", rep: "Sales line" });
                setOpenedWhatsApp(true);
              }}
              className="wa-btn mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-5 text-[16px] font-semibold"
            >
              <WhatsAppIcon />
              {openedWhatsApp ? "Open WhatsApp again" : "Send to sales on WhatsApp"}
            </a>
            <p className="mt-2 text-center text-[13px] text-muted-foreground tnum">
              Opens WhatsApp to {site.whatsappDisplay} with your request filled in. You press send.
            </p>

            <button
              type="button"
              onClick={() => result && void savePdf(result.reference)}
              className={`${secondaryBtn} mt-4 w-full`}
            >
              <FileDown className="size-5" aria-hidden="true" />
              {pdfSaved ? "Download the PDF copy again" : "Download a PDF copy"}
            </button>
            <p className="mt-2 text-[13px] text-muted-foreground">
              Optional. Your WhatsApp message already has every detail.
            </p>

            <div className="mt-6 border-t border-hairline pt-4">
              <button
                type="button"
                aria-expanded={showPeople}
                aria-controls="quote-people"
                onClick={() => setShowPeople((v) => !v)}
                className="flex min-h-12 w-full items-center justify-between gap-3 text-left text-[15px] font-semibold"
              >
                Choose a different person
                <ChevronDown
                  className={`size-5 transition-transform duration-150 ${showPeople ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
              <ul id="quote-people" hidden={!showPeople} className="mt-2 grid gap-2">
                {salesTeam.map((rep) => (
                  <li key={rep.whatsapp}>
                    <a
                      href={waHrefFor(rep.whatsapp)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        track("whatsapp_sales_clicked", { stage: "success", rep: rep.name });
                        setOpenedWhatsApp(true);
                      }}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-input bg-background px-4 py-2 text-[15px] transition-colors hover:bg-concrete"
                    >
                      <span className="flex items-center gap-2">
                        <WhatsAppIcon className="size-5 text-whatsapp" />
                        <span className="font-semibold">{rep.name}</span>
                        <span className="text-[13px] text-muted-foreground">{rep.role}</span>
                      </span>
                      <span className="text-[13px] font-medium text-muted-foreground tnum">
                        {rep.phone}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <a
                href={mailHref}
                onClick={() => {
                  track("email_sales_clicked", { stage: "success" });
                }}
                className={secondaryBtn}
              >
                <Mail className="size-5" aria-hidden="true" />
                Send by email instead
              </a>
              <a href={site.phoneHref} className={`${secondaryBtn} tnum`}>
                <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
              </a>
            </div>
            <button
              type="button"
              onClick={finishHome}
              className="mt-3 inline-flex min-h-11 items-center text-[15px] font-semibold text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
            >
              Return to home page
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate>
            <p id="quote-dialog-intro" className="mt-2 text-[15px] text-muted-foreground">
              Tell us what you need. We reply with price, lead time and delivery cost.
            </p>
            <p className="mt-1 text-[13px] text-muted-foreground">
              Fields marked <span aria-hidden="true">*</span>
              <span className="sr-only">with an asterisk</span> are required.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <fieldset className="sm:col-span-2">
                <legend className={labelCls}>
                  What do you need? <span aria-hidden="true">*</span>
                </legend>
                <ul className="grid gap-3">
                  {form.items.map((item, i) => (
                    <li key={i} className="rounded-xl border border-hairline p-3">
                      <div className="flex gap-2">
                        <select
                          id={i === 0 ? "qd-product" : `qd-product-${i}`}
                          aria-label={`Product ${i + 1}`}
                          required={i === 0}
                          className={`${field} min-w-0 flex-1 ${i === 0 && errors.product ? errCls : ""}`}
                          value={item.product}
                          onChange={(e) => {
                            const chosen = e.target.value;
                            setItem(i, { product: chosen, unit: defaultUnitFor(chosen), picked: true });
                          }}
                          aria-invalid={i === 0 && !!errors.product}
                          aria-describedby={i === 0 ? describedBy("qd-product", !!errors.product) : undefined}
                        >
                          <option value="">Choose a product</option>
                          {item.product && !knownProducts.has(item.product) && (
                            <option value={item.product}>{item.product}</option>
                          )}
                          {categories.map((c) => (
                            <optgroup key={c.slug} label={c.name}>
                              <option value={c.name}>{c.products.length ? `${c.name} (any)` : c.name}</option>
                              {c.products
                                .filter((p) => p.name !== c.name)
                                .map((p) => (
                                  <option key={p.slug} value={p.name}>
                                    {p.name}
                                  </option>
                                ))}
                            </optgroup>
                          ))}
                          <option value={READY_MIX}>{READY_MIX}</option>
                          <option value="Other">Other</option>
                        </select>
                        {form.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeItem(i)}
                            aria-label={`Remove ${item.product || `product ${i + 1}`}`}
                            className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-input transition-colors hover:bg-concrete"
                          >
                            <Trash2 className="size-5" aria-hidden="true" />
                          </button>
                        )}
                      </div>
                      <div className="mt-2 grid grid-cols-[minmax(0,1fr)_10.5rem] gap-2">
                        <input
                          id={i === 0 ? "qd-qty" : `qd-qty-${i}`}
                          aria-label={`Quantity of ${item.product || `product ${i + 1}`}`}
                          inputMode="decimal"
                          autoComplete="off"
                          placeholder="Quantity"
                          className={`${field} tnum ${badQuantity(i) ? errCls : ""}`}
                          value={item.quantity}
                          onChange={(e) => setItem(i, { quantity: e.target.value })}
                          aria-invalid={badQuantity(i)}
                          aria-describedby={describedBy("qd-qty", badQuantity(i), "qd-qty-hint")}
                        />
                        <select
                          aria-label={`Unit for ${item.product || `product ${i + 1}`}`}
                          className={field}
                          value={item.unit}
                          onChange={(e) => setItem(i, { unit: e.target.value })}
                        >
                          {quantityUnits.map((u) => (
                            <option key={u} value={u}>
                              {u}
                            </option>
                          ))}
                        </select>
                      </div>
                    </li>
                  ))}
                </ul>
                {errors.product && (
                  <p id="qd-product-err" className={errTextCls}>
                    {errors.product}
                  </p>
                )}
                {errors.quantity && (
                  <p id="qd-qty-err" className={errTextCls}>
                    {errors.quantity}
                  </p>
                )}
                <p id="qd-qty-hint" className={hintCls}>
                  Not sure of the quantity? Leave it blank and we'll help you work it out.
                </p>
                {form.items.length < MAX_QUOTE_ITEMS && (
                  <button type="button" onClick={addItem} className={`${secondaryBtn} mt-3 w-full sm:w-auto`}>
                    <Plus className="size-5" aria-hidden="true" /> Add another product
                  </button>
                )}
              </fieldset>

              <div>
                <label className={labelCls} htmlFor="qd-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="qd-name"
                  required
                  className={`${field} ${errors.fullName ? errCls : ""}`}
                  value={form.fullName}
                  onChange={set("fullName")}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={describedBy("qd-name", !!errors.fullName)}
                  autoComplete="name"
                />
                {errors.fullName && (
                  <p id="qd-name-err" className={errTextCls}>
                    {errors.fullName}
                  </p>
                )}
              </div>
              <div>
                <label className={labelCls} htmlFor="qd-phone">
                  Phone number <span aria-hidden="true">*</span>
                </label>
                <input
                  id="qd-phone"
                  required
                  type="tel"
                  inputMode="tel"
                  className={`${field} tnum ${errors.phone ? errCls : ""}`}
                  value={form.phone}
                  onChange={set("phone")}
                  aria-invalid={!!errors.phone}
                  aria-describedby={describedBy("qd-phone", !!errors.phone, "qd-phone-hint")}
                  autoComplete="tel"
                />
                <p id="qd-phone-hint" className={hintCls}>
                  Format: 07XX XXX XXX
                </p>
                {errors.phone && (
                  <p id="qd-phone-err" className={errTextCls}>
                    {errors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className={labelCls} htmlFor="qd-loc">
                  Site location <span aria-hidden="true">*</span>
                </label>
                <input
                  id="qd-loc"
                  required
                  className={`${field} ${errors.locationText ? errCls : ""}`}
                  value={form.locationText}
                  onChange={set("locationText")}
                  aria-invalid={!!errors.locationText}
                  aria-describedby={describedBy("qd-loc", !!errors.locationText, "qd-loc-hint")}
                  autoComplete="address-level2"
                />
                <p id="qd-loc-hint" className={hintCls}>
                  Town, estate or site name. If you will collect from our yard, tell us where your
                  project is.
                </p>
                {errors.locationText && (
                  <p id="qd-loc-err" className={errTextCls}>
                    {errors.locationText}
                  </p>
                )}
              </div>
            </div>

            {/* Optional details */}
            <div className="mt-6 border-y border-hairline">
              <button
                type="button"
                aria-expanded={showDetails}
                aria-controls="qd-details"
                onClick={() => setShowDetails((v) => !v)}
                className="flex min-h-12 w-full items-center justify-between gap-3 py-2 text-left text-[15px] font-semibold"
              >
                Add more details (optional)
                <ChevronDown
                  className={`size-5 transition-transform duration-150 ${showDetails ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              <div
                id="qd-details"
                hidden={!showDetails}
                className="grid gap-5 pb-6 pt-2 sm:grid-cols-2"
              >
                <fieldset className="sm:col-span-2">
                  <legend className={labelCls}>Delivery or collection</legend>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {(["delivery", "collection"] as const).map((m) => (
                      <label
                        key={m}
                        className={`flex min-h-12 cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 text-[15px] ${
                          form.deliveryMode === m ? "border-foreground bg-concrete" : "border-input"
                        }`}
                      >
                        <input
                          type="radio"
                          name="qd-mode"
                          value={m}
                          checked={form.deliveryMode === m}
                          onChange={set("deliveryMode")}
                          className="size-5 accent-[var(--ink)]"
                        />
                        {m === "delivery" ? "Deliver to my site" : "I'll collect from the yard"}
                      </label>
                    ))}
                  </div>
                </fieldset>

                {form.deliveryMode === "delivery" && (
                  <>
                    <div>
                      <label className={labelCls} htmlFor="qd-access">
                        Vehicle access to site
                      </label>
                      <select
                        id="qd-access"
                        className={field}
                        value={form.siteAccess}
                        onChange={set("siteAccess")}
                      >
                        <option value="">Choose</option>
                        {siteAccessOptions.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelCls} htmlFor="qd-offload">
                        Offloading help needed?
                      </label>
                      <select
                        id="qd-offload"
                        className={field}
                        value={form.offloading}
                        onChange={set("offloading")}
                      >
                        <option value="">Choose</option>
                        {offloadingOptions.map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                )}

                <div className="sm:col-span-2">
                  <p className={labelCls}>Pin your site on a map</p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      aria-expanded={showMap}
                      onClick={() => {
                        setShowMap((s) => !s);
                        track("quote_cta_clicked", { action: "open_map" });
                      }}
                      className={secondaryBtn}
                    >
                      <MapPin className="size-4" aria-hidden="true" />{" "}
                      {showMap ? "Hide map" : "Choose on map"}
                    </button>
                    <button type="button" onClick={useMyLocation} className={secondaryBtn}>
                      <LocateFixed className="size-4" aria-hidden="true" /> Use my current location
                    </button>
                  </div>
                  {showMap && (
                    <div className="mt-3">
                      <Suspense fallback={<div className="h-64 rounded-lg bg-concrete" />}>
                        <LocationPicker
                          value={coords}
                          onPick={(c) => {
                            setCoords(c);
                            track("location_selected", { method: "map" });
                          }}
                        />
                      </Suspense>
                    </div>
                  )}
                  {coords && (
                    <p className="mt-2 text-[13px] font-medium text-success">
                      Location selected.{" "}
                      <a
                        href={mapsLink}
                        target="_blank"
                        rel="noreferrer"
                        className="underline underline-offset-4"
                      >
                        View on Google Maps
                      </a>
                    </p>
                  )}
                  <p className={hintCls}>
                    We use your location only to plan delivery. Typing the town or estate is enough.
                  </p>
                </div>

                <div>
                  <label className={labelCls} htmlFor="qd-when">
                    When do you need it?
                  </label>
                  <select
                    id="qd-when"
                    className={field}
                    value={form.timeframe}
                    onChange={set("timeframe")}
                  >
                    <option value="">Choose</option>
                    {timeframes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelCls} htmlFor="qd-contact">
                    How should we reply?
                  </label>
                  <select
                    id="qd-contact"
                    className={field}
                    value={form.preferredContact}
                    onChange={set("preferredContact")}
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="phone">Phone call</option>
                    <option value="email">Email</option>
                  </select>
                </div>

                <div>
                  <label className={labelCls} htmlFor="qd-email">
                    Email
                  </label>
                  <input
                    id="qd-email"
                    type="email"
                    className={`${field} ${errors.email ? errCls : ""}`}
                    value={form.email}
                    onChange={set("email")}
                    aria-invalid={!!errors.email}
                    aria-describedby={describedBy("qd-email", !!errors.email)}
                    autoComplete="email"
                  />
                  {errors.email && (
                    <p id="qd-email-err" className={errTextCls}>
                      {errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className={labelCls} htmlFor="qd-company">
                    Company
                  </label>
                  <input
                    id="qd-company"
                    className={field}
                    value={form.company}
                    onChange={set("company")}
                    autoComplete="organization"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className={labelCls} htmlFor="qd-notes">
                    Anything else we should know?
                  </label>
                  <textarea
                    id="qd-notes"
                    rows={3}
                    className={`${field} py-3 ${errors.notes ? errCls : ""}`}
                    placeholder="Sizes, colours, your plan or measurements, questions."
                    value={form.notes}
                    onChange={set("notes")}
                    aria-invalid={!!errors.notes}
                    aria-describedby={describedBy("qd-notes", !!errors.notes)}
                  />
                  {errors.notes && (
                    <p id="qd-notes-err" className={errTextCls}>
                      {errors.notes}
                    </p>
                  )}
                </div>

                <label className="flex items-start gap-3 text-[15px] text-muted-foreground sm:col-span-2">
                  <input
                    type="checkbox"
                    className="mt-0.5 size-5 shrink-0 accent-[var(--ink)]"
                    checked={consentMarketing}
                    onChange={(e) => setConsentMarketing(e.target.checked)}
                  />
                  <span>Send me occasional product updates and offers.</span>
                </label>
              </div>
            </div>

            <div className="mt-5">
              <label className="flex items-start gap-3 text-[15px]">
                <input
                  type="checkbox"
                  className="mt-0.5 size-5 shrink-0 accent-[var(--ink)]"
                  checked={consentContact}
                  onChange={(e) => {
                    setConsentContact(e.target.checked);
                    setErrors((p) => ({ ...p, consentContact: undefined }));
                  }}
                  aria-invalid={!!errors.consentContact}
                  aria-describedby={errors.consentContact ? "qd-consent-err" : undefined}
                />
                <span>
                  I agree that Midrift Concrete Works may store these details and contact me about
                  this request. <span aria-hidden="true">*</span>
                </span>
              </label>
              {errors.consentContact && (
                <p id="qd-consent-err" className={errTextCls}>
                  {errors.consentContact}
                </p>
              )}
            </div>

            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
              value={form.website}
              onChange={set("website")}
            />

            {submitError && (
              <p
                role="alert"
                className="mt-5 rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-[15px] text-destructive"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={sending}
              className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-[16px] font-semibold text-accent-foreground transition-[filter,transform] duration-150 hover:brightness-105 active:scale-[0.98] disabled:opacity-60"
            >
              {sending && <Loader2 className="size-5 animate-spin" aria-hidden="true" />}
              {sending ? "Saving…" : "Save and continue"}
            </button>
            <p className="mt-3 text-center text-[13px] text-muted-foreground">
              You get a reference number, then send the request to sales on WhatsApp or by email.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
