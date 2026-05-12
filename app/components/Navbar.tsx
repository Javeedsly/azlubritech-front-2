"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState, type Dispatch, type SetStateAction } from "react";

import { HiBars3, HiChevronDown, HiMagnifyingGlass, HiXMark } from "react-icons/hi2";

import { NAV_ITEMS, type NavChild } from "@/lib/site-nav";

function isLinkActive(pathname: string, href: string, hash: string) {
  const [path, frag] = href.split("#");
  if (frag) {
    return pathname === path && hash === `#${frag}`;
  }
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

function isSubmenuActive(pathname: string, hash: string, items: readonly NavChild[]) {
  const hasActive = (entry: NavChild): boolean =>
    isLinkActive(pathname, entry.href, hash) ||
    Boolean(entry.items?.some((child) => hasActive(child)));
  return items.some((item) => hasActive(item));
}

const LANGUAGES = [
  { code: "az", label: "AZ" },
  { code: "ru", label: "RU" },
  { code: "en", label: "EN" },
] as const;

const APP_LANG_KEY = "app-language";
const BRANDS_API_URL = process.env.NEXT_PUBLIC_BRANDS_API_URL;

type LanguageCode = (typeof LANGUAGES)[number]["code"];

const NAV_I18N = {
  az: {
    homeAriaLabel: "AzLubriTech əsas səhifə",
    searchPlaceholder: "Axtarış...",
    searchAriaLabel: "Axtarış",
    closeSearchAriaLabel: "Axtarışı bağla",
    openSearchAriaLabel: "Axtarış",
    languageSelectAriaLabel: "Dil seçimi",
    openMenuAriaLabel: "Menunu aç",
    closeMenuAriaLabel: "Menunu bağla",
    submenuAriaSuffix: "alt menyusu",
  },
  ru: {
    homeAriaLabel: "Главная страница AzLubriTech",
    searchPlaceholder: "Поиск...",
    searchAriaLabel: "Поиск",
    closeSearchAriaLabel: "Закрыть поиск",
    openSearchAriaLabel: "Поиск",
    languageSelectAriaLabel: "Выбор языка",
    openMenuAriaLabel: "Открыть меню",
    closeMenuAriaLabel: "Закрыть меню",
    submenuAriaSuffix: "подменю",
  },
  en: {
    homeAriaLabel: "AzLubriTech home page",
    searchPlaceholder: "Search...",
    searchAriaLabel: "Search",
    closeSearchAriaLabel: "Close search",
    openSearchAriaLabel: "Search",
    languageSelectAriaLabel: "Language selection",
    openMenuAriaLabel: "Open menu",
    closeMenuAriaLabel: "Close menu",
    submenuAriaSuffix: "submenu",
  },
} as const;

const NAV_LABELS = {
  az: {
    home: "Əsas səhifə",
    about: "Şirkət haqqımızda",
    products: "Məhsullar",
    brands: "Brendlər",
    catalogs: "Kataloqlar",
    gallery: "Qalereya",
    news: "Xəbərlər",
    contact: "Əlaqə",
  },
  ru: {
    home: "Главная",
    about: "О компании",
    products: "Продукты",
    brands: "Бренды",
    catalogs: "Каталоги",
    gallery: "Галерея",
    news: "Новости",
    contact: "Контакты",
  },
  en: {
    home: "Home",
    about: "About us",
    products: "Products",
    brands: "Brands",
    catalogs: "Catalogs",
    gallery: "Gallery",
    news: "News",
    contact: "Contact",
  },
} as const;

type BrandApiItem = {
  id: string;
  translations?: Partial<
    Record<
      LanguageCode,
      {
        name?: string | null;
      }
    >
  >;
};

/** Isolated so `useSearchParams` sits inside `<Suspense>` (Next.js layout requirement). */
function NavSearchParamsSync({
  setSearchQuery,
}: {
  setSearchQuery: Dispatch<SetStateAction<string>>;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => {
    if (pathname !== "/mehsullar") return;
    setSearchQuery(searchParams.get("search") ?? "");
  }, [pathname, searchParams, setSearchQuery]);
  return null;
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState<(typeof LANGUAGES)[number]["code"]>("az");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const [mobileOpenSubmenu, setMobileOpenSubmenu] = useState<string | null>(null);
  const [navHash, setNavHash] = useState("");
  const [brandMenuItems, setBrandMenuItems] = useState<readonly NavChild[]>([]);

  const t = NAV_I18N[currentLang] ?? NAV_I18N.az;
  const navLabels = NAV_LABELS[currentLang] ?? NAV_LABELS.az;

  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedLang = window.localStorage.getItem(APP_LANG_KEY);
    if (savedLang && LANGUAGES.some((lang) => lang.code === savedLang)) {
      setCurrentLang(savedLang as (typeof LANGUAGES)[number]["code"]);
    }
  }, []);

  useEffect(() => {
    const sync = () => setNavHash(typeof window !== "undefined" ? window.location.hash : "");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [pathname]);

  useEffect(() => {
    setOpenSubmenu(null);
    setMobileOpenSubmenu(null);
  }, [pathname]);

  useEffect(() => {
    if (!BRANDS_API_URL) return;

    let mounted = true;
    const controller = new AbortController();

    const fetchBrands = async () => {
      try {
        const response = await fetch(BRANDS_API_URL, {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;

        const data = (await response.json()) as BrandApiItem[];
        const items: NavChild[] = (Array.isArray(data) ? data : [])
          .map((brand) => {
            const translatedName = brand.translations?.[currentLang]?.name?.trim();
            const fallbackName = brand.translations?.az?.name?.trim();
            const label = translatedName || fallbackName;
            if (!label) return null;
            return {
              href: `/brendler/${brand.id}`,
              label,
            };
          })
          .filter((item): item is NavChild => Boolean(item));

        if (!mounted) return;
        setBrandMenuItems(items);
      } catch {
        if (mounted) setBrandMenuItems([]);
      }
    };

    fetchBrands();

    return () => {
      mounted = false;
      controller.abort();
    };
  }, [currentLang]);

  const submitNavSearch = () => {
    const q = searchQuery.trim();
    if (!q) return;
    router.push(`/mehsullar?search=${encodeURIComponent(q)}`);
    setSearchOpen(false);
  };

  const handleLanguageChange = (code: (typeof LANGUAGES)[number]["code"]) => {
    setCurrentLang(code);
    setLangOpen(false);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(APP_LANG_KEY, code);
      window.dispatchEvent(new CustomEvent("app-language-change", { detail: code }));
    }
  };

  const navItems = NAV_ITEMS.map((entry) => {
    if (entry.kind === "link") {
      if (entry.href === "/") return { ...entry, label: navLabels.home };
      if (entry.href === "/haqqimizda") return { ...entry, label: navLabels.about };
      if (entry.href === "/mehsullar") return { ...entry, label: navLabels.products };
      if (entry.href === "/kataloqlar") return { ...entry, label: navLabels.catalogs };
      if (entry.href === "/qalereya") return { ...entry, label: navLabels.gallery };
      if (entry.href === "/xeberler") return { ...entry, label: navLabels.news };
      if (entry.href === "/elaqe") return { ...entry, label: navLabels.contact };
      return entry;
    }

    const isBrandsMenu = entry.label === "Brendlər";
    if (isBrandsMenu) {
      return {
        ...entry,
        label: navLabels.brands,
        items: brandMenuItems.length ? brandMenuItems : entry.items,
      };
    }
    return entry;
  });

  return (
    <header className="absolute top-0 z-50 flex w-full flex-col    text-white ">
      <Suspense fallback={null}>
        <NavSearchParamsSync setSearchQuery={setSearchQuery} />
      </Suspense>
      <nav className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 md:px-6">
        {/* Sol: logo + sosial ikonlar */}
        <div className="flex items-center gap-5 md:gap-6">
          <Link
            href="/"
            aria-label={t.homeAriaLabel}
            className="flex cursor-pointer items-center gap-2 py-2  font-semibold tracking-wide"
          >
            <Image
              src="/logowhite.avif"
              alt="AzLubriTech"
              width={200}
              height={28}
              className="h-20 object-contain  "
              priority
            />
          </Link>
          
        </div>

        {/* Sağ: nav linklər + search (desktop) */}
        <div className="hidden items-center gap-8 text-sm font-medium md:flex">
          <ul className="flex items-center gap-6 lg:gap-8">
            {navItems.map((entry) => {
              if (entry.kind === "link") {
                const { href, label } = entry;
                const isActive =
                  pathname === href || (href !== "/" && pathname.startsWith(href));
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      className={`group relative cursor-pointer whitespace-nowrap transition-colors ${
                        isActive ? "text-orange-400" : "text-white/80 hover:text-white"
                      }`}
                    >
                      {label}
                      <span
                        className={`absolute -bottom-0.5 left-0 right-0 h-px origin-center transition-transform duration-300 ${
                          isActive
                            ? "scale-x-100 bg-orange-400"
                            : "scale-x-0 bg-white group-hover:scale-x-100"
                        }`}
                      />
                    </Link>
                  </li>
                );
              }

              const { label, items } = entry;
              const submenuOpen = openSubmenu === label;
              const submenuActive = isSubmenuActive(pathname, navHash, items);
              const toggleDesktopSubmenu = () =>
                setOpenSubmenu((cur) => (cur === label ? null : label));

              return (
                <li key={label}>
                  <div
                    className="inline-flex items-center gap-0.5"
                    onBlur={(e) => {
                      const next = e.relatedTarget as Node | null;
                      if (!e.currentTarget.contains(next)) {
                        setTimeout(() => setOpenSubmenu(null), 150);
                      }
                    }}
                  >
                    <div className="relative inline-block">
                      <button
                        type="button"
                        onClick={toggleDesktopSubmenu}
                        aria-expanded={submenuOpen}
                        aria-haspopup="true"
                        className={`group relative cursor-pointer whitespace-nowrap transition-colors ${
                          submenuActive ? "text-orange-400" : "text-white/80 hover:text-white"
                        }`}
                      >
                        {label}
                        <span
                          className={`absolute -bottom-0.5 left-0 right-0 h-px origin-center transition-transform duration-300 ${
                            submenuActive
                              ? "scale-x-100 bg-orange-400"
                              : "scale-x-0 bg-white group-hover:scale-x-100"
                          }`}
                        />
                      </button>
                      {submenuOpen && (
                        <div className="absolute left-1/2 top-full z-20 mt-2 -translate-x-1/2">
                          <ul
                            role="menu"
                            className="lang-dropdown min-w-[200px] overflow-hidden rounded-xl border border-white/20 bg-slate-900/95 py-1.5 shadow-xl shadow-black/30 backdrop-blur-md"
                          >
                            {items.map((item) => {
                              const childActive = isLinkActive(pathname, item.href, navHash);
                              return (
                                <li key={item.href} role="none">
                                  <Link
                                    href={item.href}
                                    role="menuitem"
                                    onClick={() => setOpenSubmenu(null)}
                                    className={`mx-1 block rounded-lg px-3 py-2.5 text-left text-sm transition-colors hover:bg-white/10 ${
                                      childActive ? "text-white" : "text-white/90"
                                    }`}
                                  >
                                    {item.label}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={toggleDesktopSubmenu}
                      aria-expanded={submenuOpen}
                      aria-label={`${label} ${t.submenuAriaSuffix}`}
                      className={`cursor-pointer transition-colors hover:text-white ${
                        submenuActive ? "text-orange-400" : "text-white/80"
                      }`}
                    >
                      <HiChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          submenuOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
         
          <div className="flex items-center gap-2">
              {/* Axtarış: klikdə input açılır, sağdan 100px animasiya */}
          <div className="flex items-center overflow-hidden">
            <div
              className={`grid min-w-0 overflow-hidden transition-[width] duration-300 ease-out ${
                searchOpen ? "w-[180px]" : "w-0"
              }`}
            >
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                  if (e.key === "Enter") {
                    e.preventDefault();
                    submitNavSearch();
                  }
                }}
                placeholder={t.searchPlaceholder}
                className="w-full min-w-0 rounded-l border border-white/30 bg-white/10 px-3 py-1.5 text-sm text-white placeholder:text-white/50 outline-none transition-colors focus:border-white/50 focus:bg-white/15"
                aria-label={t.searchAriaLabel}
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                if (!searchOpen) setTimeout(() => searchInputRef.current?.focus(), 50);
              }}
              aria-label={searchOpen ? t.closeSearchAriaLabel : t.openSearchAriaLabel}
              className={`cursor-pointer border border-white/30 bg-white/5 p-1.5 text-white/80 transition-colors hover:bg-white/10 hover:text-white ${
                searchOpen ? "rounded-r border-l-0" : "rounded"
              }`}
            >
              {searchOpen ? (
                <HiXMark className="h-5 w-5" />
              ) : (
                <HiMagnifyingGlass className="h-5 w-5" />
              )}
            </button>
          </div>
          {/* Dil menyusu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              onBlur={() => setTimeout(() => setLangOpen(false), 150)}
              className="flex cursor-pointer items-center gap-1 rounded border border-white/30 bg-white/5 px-2.5 py-1.5 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
              aria-expanded={langOpen}
              aria-haspopup="listbox"
                aria-label={t.languageSelectAriaLabel}
            >
              <span>{currentLang.toUpperCase()}</span>
              <HiChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${langOpen ? "rotate-180" : ""}`}
              />
            </button>
            {langOpen && (
              <ul
                role="listbox"
                className="lang-dropdown absolute left-1/2 top-full z-20 mt-2 w-[60px] -translate-x-1/2 overflow-hidden rounded-sm border border-white/20  py-1.5 shadow-xl  "
              >
                {LANGUAGES.filter((lang) => lang.code !== currentLang).map(({ code, label }) => (
                  <li key={code} role="option" aria-selected={false}>
                    <button
                      type="button"
                      onClick={() => {
                        handleLanguageChange(code);
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 px-4 py-2.5 text-left text-sm text-white/90 transition-colors first:pt-2 last:pb-2 hover:bg-white/10"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          </div>
        
        </div>

        {/* Mobil: search + dil + burger */}
        <div className="flex items-center gap-2 md:hidden">
          <div className="flex items-center overflow-hidden">
            <div
              className={`grid min-w-0 overflow-hidden transition-[width] duration-300 ease-out ${
                searchOpen ? "w-[100px]" : "w-0"
              }`}
            >
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") setSearchOpen(false);
                  if (e.key === "Enter") {
                    e.preventDefault();
                    submitNavSearch();
                  }
                }}
                placeholder={t.searchPlaceholder}
                className="w-full min-w-0 rounded-l border border-white/30 bg-white/10 px-2.5 py-1.5 text-sm text-white placeholder:text-white/50 outline-none"
                aria-label={t.searchAriaLabel}
              />
            </div>
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              aria-label={searchOpen ? t.closeSearchAriaLabel : t.openSearchAriaLabel}
              className={`cursor-pointer border border-white/30 bg-white/5 p-1.5 text-white/80 ${
                searchOpen ? "rounded-r border-l-0" : "rounded"
              }`}
            >
              {searchOpen ? <HiXMark className="h-5 w-5" /> : <HiMagnifyingGlass className="h-5 w-5" />}
            </button>
          </div>
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangOpen((v) => !v)}
              onBlur={() => setTimeout(() => setLangOpen(false), 150)}
              className="flex cursor-pointer items-center gap-0.5 rounded border border-white/30 bg-white/5 px-2 py-1.5 text-xs font-medium text-white/90"
              aria-expanded={langOpen}
              aria-label={t.languageSelectAriaLabel}
            >
              <span>{currentLang.toUpperCase()}</span>
              <HiChevronDown className={`h-3.5 w-3.5 ${langOpen ? "rotate-180" : ""}`} />
            </button>
            {langOpen && (
              <ul
                role="listbox"
                className="lang-dropdown absolute left-1/2 top-full w-[60px] z-20 mt-2 -translate-x-1/2 overflow-hidden rounded-xl border border-white/20 bg-slate-900/95 py-1.5 shadow-xl shadow-black/30 backdrop-blur-md"
              >
                {LANGUAGES.filter((lang) => lang.code !== currentLang).map(({ code, label }) => (
                  <li key={code}>
                    <button
                      type="button"
                      onClick={() => {
                        handleLanguageChange(code);
                      }}
                      className="flex w-full cursor-pointer items-center gap-2 px-3 py-2 text-left text-sm text-white/90 hover:bg-white/10"
                    >
                      {label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? t.closeMenuAriaLabel : t.openMenuAriaLabel}
            aria-expanded={open}
            className="cursor-pointer text-white/90 transition-colors hover:text-white"
          >
            {open ? <HiXMark className="h-6 w-6" /> : <HiBars3 className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobil menyu paneli */}
      <div
        className={`md:hidden bg-black transition-[max-height] duration-300 ease-out ${
          open ? "max-h-80" : "max-h-0 overflow-hidden"
        }`}
      >
        <ul className="space-y-1 border-t border-white/10 px-4 py-3 text-sm font-medium">
          {navItems.map((entry) => {
            if (entry.kind === "link") {
              const { href, label } = entry;
              const isActive =
                pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block cursor-pointer rounded-md px-1.5 py-2 ${
                      isActive
                        ? "bg-white/10 text-orange-400"
                        : "text-white/80 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            }

            const { label, items } = entry;
            const mobileExpanded = mobileOpenSubmenu === label;
            const submenuActive = isSubmenuActive(pathname, navHash, items);
            return (
              <li key={label}>
                <button
                  type="button"
                  onClick={() =>
                    setMobileOpenSubmenu((cur) => (cur === label ? null : label))
                  }
                  className={`flex w-full cursor-pointer items-center justify-between rounded-md px-1.5 py-2 text-left ${
                    submenuActive
                      ? "bg-white/10 text-orange-400"
                      : "text-white/80 hover:bg-white/5 hover:text-white"
                  }`}
                  aria-expanded={mobileExpanded}
                >
                  {label}
                  <HiChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform ${
                      mobileExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileExpanded && (
                  <ul className="ml-2 mt-0.5 space-y-0.5 border-l border-white/15 pl-2">
                    {items.map((item) => {
                      const childActive = isLinkActive(pathname, item.href, navHash);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => {
                              setOpen(false);
                              setMobileOpenSubmenu(null);
                            }}
                            className={`block rounded-md px-1.5 py-1.5 text-sm ${
                              childActive
                                ? "bg-white/10 text-orange-400"
                                : "text-white/75 hover:bg-white/5 hover:text-white"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </header>
  );
}

