import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronDown, Clock, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { emailLink, mainNav, site } from "@/data/site";
import { categories } from "@/data/products";
import { cn } from "@/lib/utils";
import { track } from "@/lib/analytics";
import { useQuote } from "./QuoteProvider";
import { Wordmark } from "./Wordmark";
import { SocialIcons, WhatsAppIcon } from "./SocialIcons";
import { pageSubject, pageWhatsAppLink } from "./MobileActionBar";

const MENU_ID = "site-menu-sheet";
const ABOUT_ID = "site-about-menu";

type NavLeaf = { label: string; to: string; desc?: string };

/** Menu sheet groups for phone and tablet (inspiration.md 3.5). */
const sheetGroups: { title: string; links: NavLeaf[] }[] = [
  {
    title: "Ready-mix & services",
    links: [
      { label: "Ready-Mix Concrete", to: "/ready-mix" },
      { label: "Services", to: "/services" },
      { label: "Delivery", to: "/delivery" },
      { label: "Bulk & wholesale", to: "/bulk-wholesale" },
    ],
  },
  {
    title: "Projects & customers",
    links: [
      { label: "Projects", to: "/projects" },
      { label: "Who We Serve", to: "/solutions" },
      { label: "Testimonials", to: "/testimonials" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Midrift", to: "/about" },
      { label: "Quality", to: "/quality" },
      { label: "Team", to: "/team" },
      { label: "Resources", to: "/resources" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

/** Short links shown in the tablet header bar. */
const tabletLinks: NavLeaf[] = [
  { label: "Products", to: "/products" },
  { label: "Ready-mix", to: "/ready-mix" },
  { label: "Delivery", to: "/delivery" },
  { label: "Projects", to: "/projects" },
];

const aboutItem = mainNav.find((i) => "children" in i);
const aboutChildren: readonly NavLeaf[] =
  aboutItem && "children" in aboutItem ? aboutItem.children : [];

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteHeader() {
  const { openQuote } = useQuote();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const panelRef = useRef<HTMLElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);
  const aboutBtnRef = useRef<HTMLButtonElement | null>(null);
  const aboutWrapRef = useRef<HTMLDivElement | null>(null);
  const aboutLabelId = useId();

  const closeMenu = useCallback((focusToggle = true) => {
    setOpen(false);
    if (focusToggle) toggleRef.current?.focus();
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setOpen(false);
    setAboutOpen(false);
  }, [pathname]);

  // Menu sheet: lock scroll, flag <html> (hides the bottom bar), trap focus, Escape closes.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.setAttribute("data-menu-open", "");
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeMenu();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      const toggle = toggleRef.current;
      if (!panel || !toggle) return;
      const focusables = [
        toggle,
        ...Array.from(
          panel.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        ),
      ].filter((el) => el.offsetParent !== null || el === toggle);
      if (!focusables.length) return;
      const first = focusables[0]!;
      const last = focusables[focusables.length - 1]!;
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    const t = window.setTimeout(() => {
      panelRef.current?.querySelector<HTMLElement>("a[href], button")?.focus();
    }, 30);
    return () => {
      root.removeAttribute("data-menu-open");
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t);
    };
  }, [open, closeMenu]);

  // About dropdown: Escape and outside click close it.
  useEffect(() => {
    if (!aboutOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAboutOpen(false);
        aboutBtnRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!aboutWrapRef.current?.contains(e.target as Node)) setAboutOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [aboutOpen]);

  // Phone/tablet: hide the header on scroll down, show it again on scroll up.
  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        if (window.innerWidth >= 1024 || y < 120) setHidden(false);
        else if (y > lastY + 6) setHidden(true);
        else if (y < lastY - 6) setHidden(false);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const quoteProduct = pageSubject(pathname).product;
  const startQuote = () => {
    setOpen(false);
    openQuote(quoteProduct ? { product: quoteProduct } : {});
  };
  const waHref = pageWhatsAppLink(pathname);
  const aboutActive = aboutChildren.some((c) => isActive(pathname, c.to));

  const navLink =
    "relative inline-flex h-11 items-center px-2.5 text-[15px] font-semibold text-foreground/80 transition-colors hover:text-foreground xl:px-3";
  const activeBar =
    "text-foreground after:absolute after:inset-x-2.5 after:bottom-0 after:h-[3px] after:rounded-full after:bg-accent xl:after:inset-x-3";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b border-hairline bg-background [padding-top:env(safe-area-inset-top)] transition-transform duration-200 ease-out",
        hidden && !open && "-translate-y-full lg:translate-y-0",
      )}
    >
      <div className="mx-auto flex h-14 max-w-[80rem] items-center gap-2 px-4 sm:h-16 sm:gap-3 sm:px-6 lg:h-20 lg:px-8">
        <Link
          to="/"
          className="flex min-w-0 shrink items-center py-2"
          aria-label="Midrift Concrete Works, home"
        >
          <Wordmark size="sm" />
        </Link>

        {/* Tablet: 4 short links */}
        <nav
          aria-label="Quick links"
          className="ml-auto hidden items-center min-[860px]:flex lg:hidden"
        >
          {tabletLinks.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className={cn(navLink, isActive(pathname, l.to) && activeBar)}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* Desktop: 6 grouped items */}
        <nav aria-label="Main" className="ml-auto hidden items-center lg:flex">
          {mainNav.map((item) =>
            "children" in item ? (
              <div
                key={item.label}
                ref={aboutWrapRef}
                className="relative"
                onMouseEnter={() => {
                  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches)
                    setAboutOpen(true);
                }}
                onMouseLeave={() => setAboutOpen(false)}
              >
                <button
                  ref={aboutBtnRef}
                  type="button"
                  id={aboutLabelId}
                  aria-expanded={aboutOpen}
                  aria-controls={ABOUT_ID}
                  onClick={() => setAboutOpen((v) => !v)}
                  className={cn(navLink, "gap-1", aboutActive && activeBar)}
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "size-4 transition-transform duration-150",
                      aboutOpen && "rotate-180",
                    )}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={ABOUT_ID}
                  hidden={!aboutOpen}
                  className="absolute left-1/2 top-full z-50 w-[22rem] -translate-x-1/2 pt-2 animate-in fade-in-0 duration-150"
                >
                  <ul
                    aria-labelledby={aboutLabelId}
                    className="raised grid gap-0.5 rounded-xl border border-hairline bg-card p-2"
                  >
                    {item.children.map((c) => (
                      <li key={c.to}>
                        <Link
                          to={c.to}
                          onClick={() => setAboutOpen(false)}
                          aria-current={isActive(pathname, c.to) ? "page" : undefined}
                          className="flex flex-col rounded-md px-4 py-3 transition-colors hover:bg-concrete aria-[current=page]:bg-concrete"
                        >
                          <span className="text-[15px] font-semibold">{c.label}</span>
                          <span className="text-[13px] text-muted-foreground">{c.desc}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.to}
                to={item.to}
                className={cn(navLink, isActive(pathname, item.to) && activeBar)}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Desktop contact + CTA */}
        <div className="hidden items-center gap-2 lg:ml-3 lg:flex xl:ml-5">
          <a
            href={site.phoneHref}
            onClick={() => track("call_clicked", { placement: "header", source_page: pathname })}
            aria-label={`Call sales on ${site.phone}`}
            className="inline-flex h-11 items-center gap-2 rounded-full px-3 text-[15px] font-semibold tnum transition-colors hover:bg-concrete"
          >
            <Phone className="size-[18px]" aria-hidden="true" />
            <span className="hidden xl:inline">{site.phone}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            onClick={() =>
              track("whatsapp_sales_clicked", { placement: "header", source_page: pathname })
            }
            aria-label="WhatsApp sales (opens WhatsApp)"
            title="WhatsApp sales"
            className="inline-flex size-11 items-center justify-center rounded-full text-whatsapp transition-colors hover:bg-concrete"
          >
            <WhatsAppIcon className="size-[22px]" />
          </a>
          <button
            type="button"
            onClick={startQuote}
            className="ios-cta inline-flex h-12 items-center rounded-full bg-accent px-5 text-[15px] font-bold text-accent-foreground"
          >
            Get a quote
          </button>
        </div>

        {/* Tablet: Get quote + Menu. On phones the bottom bar already has Get a quote. */}
        <div className="ml-auto flex shrink-0 items-center gap-2 min-[860px]:ml-2 lg:hidden">
          <button
            type="button"
            onClick={startQuote}
            className="ios-cta hidden h-11 items-center sm:inline-flex rounded-full bg-accent px-5 text-[15px] font-bold text-accent-foreground"
          >
            Get quote
          </button>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls={MENU_ID}
            onClick={() => (open ? closeMenu(false) : setOpen(true))}
            className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-full border border-input px-4 text-[15px] font-semibold"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
            <span className="max-[359px]:sr-only">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Full-screen menu sheet (phone + tablet) */}
      <nav
        id={MENU_ID}
        ref={panelRef}
        aria-label="Site menu"
        hidden={!open}
        className="ios-sheet fixed inset-x-0 bottom-0 top-[calc(3.5rem+env(safe-area-inset-top))] z-40 overflow-y-auto overscroll-contain border-t border-hairline bg-background sm:top-[calc(4rem+env(safe-area-inset-top))] lg:hidden"
      >
        <div className="mx-auto max-w-3xl px-4 pb-[calc(2rem+env(safe-area-inset-bottom))] pt-4 sm:px-6">
          {/* Contact block first: the three actions buyers want */}
          <div className="grid grid-cols-2 gap-2">
            <a
              href={site.phoneHref}
              onClick={() => track("call_clicked", { placement: "menu", source_page: pathname })}
              className="flex h-14 items-center justify-center gap-2 rounded-full border border-input bg-card text-[15px] font-semibold"
            >
              <Phone className="size-5" aria-hidden="true" /> Call {site.phone}
            </a>
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                track("whatsapp_sales_clicked", { placement: "menu", source_page: pathname })
              }
              className="wa-btn flex h-14 items-center justify-center gap-2 rounded-full text-[15px] font-semibold"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
            <button
              type="button"
              onClick={startQuote}
              className="col-span-2 flex h-14 items-center justify-center rounded-full bg-accent text-[16px] font-bold text-accent-foreground"
            >
              Get a quote
            </button>
          </div>

          <div className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            <section aria-labelledby="sheet-products" className="sm:col-span-2">
              <div className="flex items-baseline justify-between gap-3 border-b border-hairline pb-2">
                <h2 id="sheet-products" className="eyebrow font-sans text-muted-foreground">
                  Products
                </h2>
                <Link
                  to="/products"
                  className="py-2 text-[15px] font-semibold text-accent-ink underline-offset-4 hover:underline"
                >
                  All products
                </Link>
              </div>
              <ul className="grid sm:grid-cols-2 sm:gap-x-8">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to="/products/$category"
                      params={{ category: c.slug }}
                      className="flex min-h-12 items-center border-b border-hairline text-[17px] font-semibold"
                      activeProps={{ className: "text-accent-ink" }}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
                <li>
                  <a
                    href={site.whatsappCatalog}
                    target="_blank"
                    rel="noreferrer"
                    className="flex min-h-12 items-center gap-2 border-b border-hairline text-[17px] font-semibold"
                  >
                    WhatsApp catalogue
                    <span className="text-[13px] font-normal text-muted-foreground">
                      (opens WhatsApp)
                    </span>
                  </a>
                </li>
              </ul>
            </section>

            {sheetGroups.map((g) => (
              <section key={g.title} aria-labelledby={`sheet-${g.title}`}>
                <h2
                  id={`sheet-${g.title}`}
                  className="eyebrow border-b border-hairline pb-2 font-sans text-muted-foreground"
                >
                  {g.title}
                </h2>
                <ul>
                  {g.links.map((l) => (
                    <li key={l.to}>
                      <Link
                        to={l.to}
                        className="flex min-h-12 items-center border-b border-hairline text-[17px] font-semibold"
                        activeProps={{ className: "text-accent-ink" }}
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-hairline bg-card p-5 text-[15px]">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{site.location}</span>
            </p>
            <p className="mt-2 flex gap-2 text-muted-foreground">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{site.hours}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4"
              >
                <MapPin className="size-4" aria-hidden="true" /> Get directions
              </a>
              <a
                href={emailLink()}
                className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline underline-offset-4"
              >
                <Mail className="size-4" aria-hidden="true" /> {site.email}
              </a>
            </div>
          </div>

          <SocialIcons className="mt-4" />
        </div>
      </nav>
    </header>
  );
}
