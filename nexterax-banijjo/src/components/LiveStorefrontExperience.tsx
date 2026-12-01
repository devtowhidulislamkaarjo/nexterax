"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Search,
  PhoneCall,
  Truck,
  ShieldCheck,
  Award,
  RefreshCw,
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ShoppingCart,
  Zap,
  PackageCheck,
  Plus,
  Minus,
  X,
  CheckCircle2,
  Sparkles,
  Tag,
  MapPin,
  CreditCard,
  Clock,
  Star,
  Flame,
  Quote,
  Copy,
  Menu as MenuIcon,
  Home,
  Check,
  CornerDownRight,
  LayoutGrid,
  Monitor,
  Smartphone,
  Sprout,
  Shirt,
  Cpu,
  ZoomIn,
  MessageCircle,
  BadgeCheck,
  RotateCcw,
  Eye,
  Trash2,
  Percent,
} from "lucide-react";
import {
  LIVE_STORE_PRESETS,
  type PresetCode,
  type ProductCardVariant,
  type LiveProduct,
  type LiveProductVariant,
} from "@/data/live-store-presets";

interface CartItem {
  product: LiveProduct;
  variant: LiveProductVariant;
  quantity: number;
}

interface PlacedOrderInfo {
  orderNumber: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  deliveryZoneName: string;
  paymentMethod: "COD" | "SSLCOMMERZ";
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  grandTotal: number;
  createdAt: string;
}

const DELIVERY_ZONES = [
  {
    id: "inside-dhaka",
    name: {
      bn: "ঢাকা সিটির ভেতরে (২৪-৪৮ ঘণ্টা)",
      en: "Inside Dhaka City (24-48h)",
    },
    fee: 60,
  },
  {
    id: "dhaka-suburb",
    name: {
      bn: "ঢাকা সাব-এরিয়া — গাজীপুর, সাভার, নারায়ণগঞ্জ",
      en: "Dhaka Suburbs (Savar, Gazipur, Narayanganj)",
    },
    fee: 100,
  },
  {
    id: "outside-dhaka",
    name: {
      bn: "ঢাকার বাইরে সারাদেশে (২-৪ দিন)",
      en: "Outside Dhaka Nationwide (2-4 Days)",
    },
    fee: 120,
  },
];

type SmartSourceMode =
  | "ALL"
  | "JUST_FOR_YOU"
  | "BEST_SELLING"
  | "LOCATION_TRENDING";

type StoreSortMode = "featured" | "price-asc" | "price-desc" | "name-asc";

export type StorePageRouteView = "home" | "all-products" | "categories";

export function LiveStorefrontExperience({
  initialPreset = "food",
  initialView = "home",
  initialCategorySlug = "all",
  onBackToMarketing,
}: {
  initialPreset?: PresetCode;
  initialView?: StorePageRouteView;
  initialCategorySlug?: string;
  onBackToMarketing?: () => void;
}) {
  const [presetCode, setPresetCode] = useState<PresetCode>(initialPreset);
  const preset = LIVE_STORE_PRESETS[presetCode];

  const [lang, setLangState] = useState<"bn" | "en">("bn");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("banijjo_site_lang");
      if (saved === "en" || saved === "bn") {
        setLangState(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setLang = (next: "bn" | "en") => {
    setLangState(next);
    try {
      window.localStorage.setItem("banijjo_site_lang", next);
    } catch {
      // ignore storage errors
    }
  };
  const cardVariant: ProductCardVariant = preset.defaultCardVariant;
  const [deviceView, setDeviceView] = useState<"desktop" | "mobile">("desktop");
  const isMobile = deviceView === "mobile";
  const phoneViewportRef = useRef<HTMLDivElement>(null);
  const [copiedShareLink, setCopiedShareLink] = useState<boolean>(false);

  // Mobile Menu Drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [expandedMobileCatId, setExpandedMobileCatId] = useState<string | null>(
    preset.categories[0]?.id || null
  );

  // Storefront navigation & filtering state
  const [viewMode, setViewMode] = useState<
    "home" | "all-products" | "categories" | "product" | "checkout" | "order-success"
  >(initialView);
  const [previousCatalogView, setPreviousCatalogView] =
    useState<StorePageRouteView>(initialView);
  const [selectedCategorySlug, setSelectedCategorySlug] =
    useState<string>(initialCategorySlug);
  const [selectedSubCatKey, setSelectedSubCatKey] = useState<string | null>(
    null
  );
  const [inStockOnly, setInStockOnly] = useState<boolean>(true);
  const [smartSource, setSmartSource] = useState<SmartSourceMode>("ALL");
  const [sortMode, setSortMode] = useState<StoreSortMode>("featured");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [heroSlideIdx, setHeroSlideIdx] = useState<number>(0);

  // Active Product Detail View state
  const [activeProduct, setActiveProduct] = useState<LiveProduct | null>(null);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [selectedVariant, setSelectedVariant] =
    useState<LiveProductVariant | null>(null);
  const [detailQty, setDetailQty] = useState<number>(1);
  const [productTab, setProductTab] = useState<
    "description" | "specs" | "delivery" | "faq"
  >("description");
  const [isZoomingImage, setIsZoomingImage] = useState<boolean>(false);
  const [zoomPos, setZoomPos] = useState<{ x: number; y: number }>({
    x: 50,
    y: 50,
  });
  const [justAddedDetail, setJustAddedDetail] = useState<boolean>(false);

  // Cart & Drawer state
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartDrawerOpen, setCartDrawerOpen] = useState<boolean>(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [copiedCoupon, setCopiedCoupon] = useState<boolean>(false);

  // Checkout state
  const [customerName, setCustomerName] = useState<string>("");
  const [customerPhone, setCustomerPhone] = useState<string>("");
  const [customerArea, setCustomerArea] = useState<string>("");
  const [customerAddress, setCustomerAddress] = useState<string>("");
  const [customerEmail, setCustomerEmail] = useState<string>("");
  const [orderNotes, setOrderNotes] = useState<string>("");
  const [selectedZoneId, setSelectedZoneId] = useState<string>("inside-dhaka");
  const [paymentMethod, setPaymentMethod] = useState<"COD" | "SSLCOMMERZ">(
    "COD"
  );
  const [couponInput, setCouponInput] = useState<string>("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponFeedback, setCouponFeedback] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);
  const [placedOrder, setPlacedOrder] = useState<PlacedOrderInfo | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState<string>("");
  const [newsletterSubscribed, setNewsletterSubscribed] =
    useState<boolean>(false);

  // Sync preset & initial route view + persist cart per store in sessionStorage
  useEffect(() => {
    setPresetCode(initialPreset);
  }, [initialPreset]);

  useEffect(() => {
    setViewMode(initialView);
    setPreviousCatalogView(initialView);
  }, [initialView]);

  useEffect(() => {
    setSelectedCategorySlug(initialCategorySlug);
    setSelectedSubCatKey(null);
  }, [initialCategorySlug]);

  useEffect(() => {
    const nextPreset = LIVE_STORE_PRESETS[presetCode];
    setSmartSource("ALL");
    setHeroSlideIdx(0);
    setActiveProduct(null);
    setMobileMenuOpen(false);
    setExpandedMobileCatId(nextPreset.categories[0]?.id || null);

    try {
      const savedCart = window.sessionStorage.getItem(
        `banijjo_cart_${presetCode}`
      );
      if (savedCart) {
        const parsed = JSON.parse(savedCart) as CartItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCart(parsed);
          return;
        }
      }
    } catch {
      // Ignore sessionStorage errors
    }

    const firstProd = nextPreset.products[0];
    if (firstProd && firstProd.variants[0]) {
      setCart([
        {
          product: firstProd,
          variant: firstProd.variants[0],
          quantity: 1,
        },
      ]);
    }
  }, [presetCode]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        `banijjo_cart_${presetCode}`,
        JSON.stringify(cart)
      );
    } catch {
      // Ignore sessionStorage errors
    }
  }, [cart, presetCode]);

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      const params = new URLSearchParams(window.location.search);
      const cat = params.get("cat") || "all";
      setSelectedCategorySlug(cat);
      if (path.includes("/products")) {
        setViewMode("all-products");
        setPreviousCatalogView("all-products");
      } else if (path.includes("/categories")) {
        setViewMode("categories");
        setPreviousCatalogView("categories");
      } else {
        setViewMode("home");
        setPreviousCatalogView("home");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const scrollStoreToTop = () => {
    if (phoneViewportRef.current) {
      phoneViewportRef.current.scrollTo({ top: 0, behavior: "smooth" });
    }
    if (typeof window !== "undefined" && !isMobile) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSwitchPresetTab = (nextCode: PresetCode) => {
    setPresetCode(nextCode);
    setSelectedCategorySlug("all");
    setSelectedSubCatKey(null);
    setSearchQuery("");
    setViewMode("home");
    setPreviousCatalogView("home");
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", `/live-store/${nextCode}/`);
    }
    if (phoneViewportRef.current) {
      phoneViewportRef.current.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const handleCopyStoreLink = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      const shareUrl = `${window.location.origin}/live-store/${presetCode}/`;
      navigator.clipboard.writeText(shareUrl);
      setCopiedShareLink(true);
      setTimeout(() => setCopiedShareLink(false), 2000);
    }
  };

  const navigateStorePage = (
    targetView: StorePageRouteView,
    catSlug: string = "all",
    anchorId?: string
  ) => {
    setMobileMenuOpen(false);
    setActiveProduct(null);
    setSelectedCategorySlug(catSlug);
    setSelectedSubCatKey(null);
    setViewMode(targetView);
    setPreviousCatalogView(targetView);

    if (typeof window !== "undefined") {
      let nextUrl = `/live-store/${presetCode}/`;
      if (targetView === "all-products") {
        nextUrl =
          catSlug && catSlug !== "all"
            ? `/live-store/${presetCode}/products/?cat=${encodeURIComponent(
                catSlug
              )}`
            : `/live-store/${presetCode}/products/`;
      } else if (targetView === "categories") {
        nextUrl =
          catSlug && catSlug !== "all"
            ? `/live-store/${presetCode}/categories/?cat=${encodeURIComponent(
                catSlug
              )}`
            : `/live-store/${presetCode}/categories/`;
      }
      if (window.location.pathname + window.location.search !== nextUrl) {
        window.history.pushState({}, "", nextUrl);
      }
      if (anchorId) {
        setTimeout(() => {
          document.getElementById(anchorId)?.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }, 80);
      } else {
        scrollStoreToTop();
      }
    }
  };

  // Hero slider auto-advance
  useEffect(() => {
    if (viewMode !== "home") return;
    const timer = setInterval(() => {
      setHeroSlideIdx((prev) => (prev + 1) % preset.heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [viewMode, preset.heroSlides.length]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const sortProductsList = (items: LiveProduct[]): LiveProduct[] => {
    if (sortMode === "price-asc") {
      return [...items].sort((a, b) => a.price - b.price);
    }
    if (sortMode === "price-desc") {
      return [...items].sort((a, b) => b.price - a.price);
    }
    if (sortMode === "name-asc") {
      return [...items].sort((a, b) =>
        a.name[lang].localeCompare(b.name[lang])
      );
    }
    return items;
  };

  const filteredProducts = useMemo(() => {
    const base = preset.products.filter((p) => {
      const matchesCat =
        selectedCategorySlug === "all" ||
        p.categorySlug === selectedCategorySlug;
      const matchesStock =
        viewMode !== "all-products" || !inStockOnly || p.inStock;
      const matchesSmart =
        viewMode !== "home" ||
        smartSource === "ALL" ||
        (Array.isArray(p.sourceTags) && p.sourceTags.includes(smartSource));
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.bn.toLowerCase().includes(q) ||
        p.name.en.toLowerCase().includes(q) ||
        p.categoryName.bn.toLowerCase().includes(q) ||
        p.categoryName.en.toLowerCase().includes(q);
      return matchesCat && matchesStock && matchesSmart && matchesQuery;
    });

    if (viewMode === "all-products" && selectedSubCatKey) {
      const [, subEn = "", subBn = ""] = selectedSubCatKey.split("::");
      const subTokens = `${subEn} ${subBn}`
        .toLowerCase()
        .split(/[\s,&/()-]+/)
        .filter((t) => t.length > 2);
      if (subTokens.length > 0) {
        const subMatches = base.filter((p) => {
          const hay = `${p.name.en} ${p.name.bn} ${p.shortDescription.en} ${p.shortDescription.bn}`.toLowerCase();
          return subTokens.some((tok) => hay.includes(tok));
        });
        if (subMatches.length > 0) {
          return sortProductsList(subMatches);
        }
      }
    }

    return sortProductsList(base);
  }, [
    preset.products,
    selectedCategorySlug,
    selectedSubCatKey,
    inStockOnly,
    viewMode,
    smartSource,
    searchQuery,
    sortMode,
    lang,
  ]);

  const totalCartItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.variant.price * item.quantity, 0),
    [cart]
  );

  const formatTaka = (amount: number): string =>
    `৳ ${amount.toLocaleString("en-BD", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

  const discountAmount = useMemo(() => {
    if (appliedCoupon === "WELCOME10") {
      return Math.round(subtotal * 0.1);
    }
    if (appliedCoupon === "EID50") {
      return Math.min(50, subtotal);
    }
    return 0;
  }, [subtotal, appliedCoupon]);

  const potentialOnlineSavings = useMemo(
    () => Math.round(subtotal * 0.05),
    [subtotal]
  );

  const onlineDiscountAmount = useMemo(
    () => (paymentMethod === "SSLCOMMERZ" ? potentialOnlineSavings : 0),
    [paymentMethod, potentialOnlineSavings]
  );

  const activeZone =
    DELIVERY_ZONES.find((z) => z.id === selectedZoneId) || DELIVERY_ZONES[0];

  const isFreeShipping = subtotal >= preset.freeShippingThreshold;
  const shippingFee =
    cart.length === 0 ? 0 : isFreeShipping ? 0 : activeZone.fee;
  const grandTotal = Math.max(
    0,
    subtotal - discountAmount - onlineDiscountAmount + shippingFee
  );

  const handleAddToCart = (
    product: LiveProduct,
    variant: LiveProductVariant = product.variants[0],
    qty = 1,
    buyNow = false
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.product.id === product.id && i.variant.id === variant.id
      );
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + qty,
        };
        return updated;
      }
      return [...prev, { product, variant, quantity: qty }];
    });

    if (buyNow) {
      setCartDrawerOpen(false);
      setMobileMenuOpen(false);
      setViewMode("checkout");
      scrollStoreToTop();
    } else {
      showToast(
        lang === "bn"
          ? `"${product.name.bn}" কার্টে যুক্ত হয়েছে`
          : `"${product.name.en}" added to cart`
      );
    }
  };

  const handleUpdateCartQty = (
    productId: string,
    variantId: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (
            item.product.id === productId &&
            item.variant.id === variantId
          ) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleOpenProductDetail = (product: LiveProduct) => {
    if (
      viewMode === "home" ||
      viewMode === "all-products" ||
      viewMode === "categories"
    ) {
      setPreviousCatalogView(viewMode);
    }
    setActiveProduct(product);
    setSelectedVariant(product.variants[0]);
    setActiveImageIdx(0);
    setDetailQty(1);
    setProductTab("description");
    setIsZoomingImage(false);
    setJustAddedDetail(false);
    setMobileMenuOpen(false);
    setViewMode("product");
    scrollStoreToTop();
  };

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (code === "WELCOME10") {
      setAppliedCoupon("WELCOME10");
      setCouponFeedback({
        type: "ok",
        text:
          lang === "bn"
            ? "WELCOME10 কুপনে ১০% ছাড় যুক্ত হয়েছে"
            : "10% discount applied with WELCOME10",
      });
    } else if (code === "EID50") {
      setAppliedCoupon("EID50");
      setCouponFeedback({
        type: "ok",
        text:
          lang === "bn"
            ? "EID50 কুপনে ৳৫০ ছাড় যুক্ত হয়েছে"
            : "৳50 discount applied with EID50",
      });
    } else {
      setCouponFeedback({
        type: "err",
        text:
          lang === "bn"
            ? "সঠিক কুপন কোড দিন (যেমন: WELCOME10 বা EID50)"
            : "Invalid code — try WELCOME10 or EID50",
      });
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponFeedback(null);
  };

  const handleCopyCoupon = (code: string) => {
    setAppliedCoupon(code);
    setCouponInput(code);
    setCopiedCoupon(true);
    setCouponFeedback({
      type: "ok",
      text:
        lang === "bn"
          ? `${code} কুপন কোড যুক্ত হয়েছে`
          : `Coupon ${code} applied`,
    });
    showToast(
      lang === "bn"
        ? `কুপন কোড ${code} অ্যাপ্লাই করা হয়েছে (১০% ছাড়)`
        : `Coupon ${code} applied (10% off)`
    );
    setTimeout(() => setCopiedCoupon(false), 2000);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderNum = `BNJ-${Math.floor(100000 + Math.random() * 900000)}`;
    const combinedAddress = [customerAddress.trim(), customerArea.trim()]
      .filter(Boolean)
      .join(", ");

    const newOrder: PlacedOrderInfo = {
      orderNumber: orderNum,
      customerName:
        customerName.trim() || (lang === "bn" ? "তানভীর আহমেদ" : "Tanvir Ahmed"),
      customerPhone: customerPhone.trim() || "01711-000000",
      customerAddress:
        combinedAddress ||
        (lang === "bn"
          ? "বাড়ি ১২, রোড ৫, ধানমন্ডি, ঢাকা"
          : "House 12, Road 5, Dhanmondi, Dhaka"),
      deliveryZoneName: activeZone.name[lang],
      paymentMethod,
      items: [...cart],
      subtotal,
      discount: discountAmount + onlineDiscountAmount,
      shippingFee,
      grandTotal,
      createdAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setPlacedOrder(newOrder);
    setViewMode("order-success");
    scrollStoreToTop();
  };

  const activeSlide =
    preset.heroSlides[heroSlideIdx] || preset.heroSlides[0];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (viewMode !== "home") {
      setViewMode("home");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Unified, unslop-polished product card across all 6 storefronts
  const renderProductCard = (product: LiveProduct) => {
    const primaryImage = product.images[0];
    const discountPct =
      product.compareAtPrice && product.compareAtPrice > product.price
        ? Math.round(
            ((product.compareAtPrice - product.price) /
              product.compareAtPrice) *
              100
          )
        : null;

    return (
      <article
        key={product.id}
        className={`flex h-full flex-col justify-between rounded-[14px] border border-slate-200/80 bg-white transition-colors duration-150 hover:border-slate-300 tabular-nums ${
          isMobile ? "p-2.5" : "p-3.5"
        }`}
      >
        <div>
          <button
            type="button"
            onClick={() => handleOpenProductDetail(product)}
            className="relative block aspect-square w-full overflow-hidden rounded-[10px] bg-slate-50 text-left"
          >
            <img
              src={primaryImage}
              alt={product.name[lang]}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            {discountPct && (
              <span
                className={`pointer-events-none absolute left-2.5 top-2.5 rounded-[6px] ${preset.theme.primaryBg} px-2 py-0.5 text-[11px] font-medium text-white`}
              >
                -{discountPct}%
              </span>
            )}
            {!discountPct && product.badge && (
              <span
                className={`pointer-events-none absolute left-2.5 top-2.5 rounded-[6px] ${preset.theme.primaryBg} px-2 py-0.5 text-[11px] font-medium text-white`}
              >
                {product.badge[lang]}
              </span>
            )}
          </button>

          <div className="pt-3 px-0.5 text-left">
            <div className="flex items-center justify-between gap-2 text-[11px]">
              <span className={`font-medium truncate ${preset.theme.primaryText}`}>
                {product.unitLabel}
              </span>
              <span className="inline-flex items-center gap-1 text-slate-500 shrink-0">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                <span>{lang === "bn" ? "স্টকে আছে" : "In stock"}</span>
              </span>
            </div>

            <button
              type="button"
              onClick={() => handleOpenProductDetail(product)}
              className={`mt-1 line-clamp-2 min-h-[2.25rem] block text-left font-semibold leading-snug text-slate-900 hover:opacity-80 ${
                isMobile ? "text-xs" : "text-xs sm:text-sm"
              }`}
            >
              {product.name[lang]}
            </button>
          </div>
        </div>

        <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2.5 px-0.5 text-left">
          <div className="flex flex-wrap items-baseline gap-1.5">
            <span
              className={`font-semibold ${preset.theme.primaryText} ${
                isMobile ? "text-xs" : "text-sm sm:text-base"
              }`}
            >
              ৳ {product.price.toLocaleString()}
            </span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-[11px] text-slate-400 line-through">
                ৳ {product.compareAtPrice.toLocaleString()}
              </span>
            )}
          </div>

          <div
            className={
              isMobile ? "grid grid-cols-1 gap-1.5" : "grid grid-cols-2 gap-2"
            }
          >
            <button
              type="button"
              onClick={() => handleAddToCart(product)}
              className={`inline-flex items-center justify-center gap-1.5 rounded-[8px] border ${preset.theme.primaryBorder} bg-white hover:${preset.theme.primarySoftBg} px-2.5 py-1.5 text-xs font-medium ${preset.theme.primaryText} transition-colors duration-150`}
            >
              <ShoppingCart className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
              <span className="truncate">
                {lang === "bn" ? "কার্টে যোগ" : "Add to cart"}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                handleAddToCart(product, product.variants[0], 1, true)
              }
              className={`inline-flex items-center justify-center rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-2.5 py-1.5 text-xs font-medium text-white transition-colors duration-150`}
            >
              <span className="truncate">
                {lang === "bn" ? "অর্ডার করুন" : "Order now"}
              </span>
            </button>
          </div>
        </div>
      </article>
    );
  };

  const PRESET_SWITCHER_TABS: Array<{
    code: PresetCode;
    icon: React.ElementType;
    bn: string;
    en: string;
  }> = [
    { code: "food", icon: Sprout, bn: "ফুড স্টোর", en: "Food Store" },
    { code: "fashion", icon: Shirt, bn: "ফ্যাশন স্টোর", en: "Fashion" },
    { code: "cosmetics", icon: Sparkles, bn: "বিউটি স্টোর", en: "Beauty" },
    { code: "tech", icon: Cpu, bn: "আইটি ও গ্যাজেট", en: "Tech & IT" },
    { code: "supershop", icon: ShoppingCart, bn: "সুপার শপ", en: "Super Shop" },
    { code: "electronics", icon: Home, bn: "হোম অ্যাপ্লায়েন্স", en: "Appliances" },
  ];

  return (
    <div
      className={
        isMobile
          ? "h-screen w-full overflow-hidden flex flex-col bg-[#FBF6EC] text-slate-900"
          : "min-h-screen w-full overflow-x-hidden bg-slate-50 text-slate-900 pb-16 lg:pb-0"
      }
    >
      {/* =====================================================================
       * TOP TEMPLATE & DEVICE PREVIEW BAR (DESKTOP VIEWPORT)
       * ===================================================================== */}
      <div className="hidden md:block shrink-0 sticky top-0 z-50 border-b border-[#DAD1C7] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 h-[56px]">
          {/* Left: Back + Brand Symbol */}
          <div className="flex items-center gap-2.5 shrink-0">
            {onBackToMarketing ? (
              <button
                type="button"
                onClick={onBackToMarketing}
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-3 py-1.5 text-xs font-medium text-[#241C21] transition-colors duration-150"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 text-[#650039]"
                  strokeWidth={1.5}
                />
                <span>{lang === "bn" ? "ফিরে যান" : "Back"}</span>
              </button>
            ) : (
              <Link
                href="/live-store/"
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-3 py-1.5 text-xs font-medium text-[#241C21] transition-colors duration-150"
              >
                <ArrowLeft
                  className="h-3.5 w-3.5 text-[#650039]"
                  strokeWidth={1.5}
                />
                <span>{lang === "bn" ? "ফিরে যান" : "Templates"}</span>
              </Link>
            )}
            <Link href="/" className="flex items-center shrink-0">
              <img
                src="/banijjo-logo-symbol.png"
                alt="Banijjo Studio"
                className="h-7 w-7 object-contain"
              />
            </Link>
          </div>

          {/* Center: 6 Storefront Preset Tabs (Nested Radius 10px -> 6px) */}
          <div className="flex items-center gap-1 rounded-[10px] border border-[#DAD1C7] bg-[#FBF6EC] p-1 overflow-x-auto no-scrollbar">
            {PRESET_SWITCHER_TABS.map((tab) => {
              const TabIcon = tab.icon;
              const active = presetCode === tab.code;
              return (
                <button
                  key={tab.code}
                  type="button"
                  onClick={() => handleSwitchPresetTab(tab.code)}
                  className={`inline-flex items-center gap-1.5 rounded-[6px] px-3 py-1 text-xs font-medium whitespace-nowrap transition-colors duration-150 ${
                    active
                      ? "bg-[#650039] text-white font-semibold"
                      : "text-[#665C62] hover:text-[#241C21]"
                  }`}
                >
                  <TabIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
                  <span>{lang === "bn" ? tab.bn : tab.en}</span>
                </button>
              );
            })}
          </div>

          {/* Right: Desktop/Mobile Viewport Switcher + Copy URL + Order CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] p-0.5">
              <button
                type="button"
                onClick={() => setDeviceView("desktop")}
                title={lang === "bn" ? "ডেস্কটপ ভিউ" : "Desktop view"}
                className={`inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                  deviceView === "desktop"
                    ? "bg-[#650039] text-white"
                    : "text-[#665C62] hover:text-[#241C21]"
                }`}
              >
                <Monitor className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => setDeviceView("mobile")}
                title={
                  lang === "bn"
                    ? "মোবাইল স্ক্রিন ভিউ (ভেতরে স্ক্রলযোগ্য)"
                    : "Scrollable mobile screen view"
                }
                className={`inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-xs font-medium transition-colors duration-150 ${
                  deviceView === "mobile"
                    ? "bg-[#650039] text-white"
                    : "text-[#665C62] hover:text-[#241C21]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" strokeWidth={1.5} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleCopyStoreLink}
              title={lang === "bn" ? "ক্লায়েন্ট লিংক কপি করুন" : "Copy client link"}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#DAD1C7] bg-[#FBF6EC] hover:border-[#650039] px-3 py-1.5 text-xs font-medium text-[#241C21] transition-colors duration-150"
            >
              {copiedShareLink ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-emerald-600"
                    strokeWidth={1.5}
                  />
                  <span className="text-emerald-700 font-semibold">
                    {lang === "bn" ? "কপি হয়েছে" : "Copied"}
                  </span>
                </>
              ) : (
                <>
                  <Copy
                    className="h-3.5 w-3.5 text-[#650039]"
                    strokeWidth={1.5}
                  />
                  <span className="hidden xl:inline">
                    {lang === "bn" ? "লিংক কপি" : "Copy link"}
                  </span>
                </>
              )}
            </button>

            <Link
              href="/#order-now"
              className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#650039] hover:bg-[#4D002B] px-3.5 py-1.5 text-xs font-medium text-white transition-colors duration-150"
            >
              <span>
                {lang === "bn" ? "এই থিমে স্টোর নিন" : "Get this store"}
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Toast Notification (Desktop Mode) */}
      {!isMobile && toastMsg && (
        <div
          className={`fixed bottom-20 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-[8px] ${preset.theme.headerBarBg} px-5 py-3 text-xs sm:text-sm font-semibold text-white shadow-xl flex items-center gap-2`}
        >
          <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* =====================================================================
       * OUTER STAGE: FULL DESKTOP OR VIEWPORT-FITTED SCROLLABLE PHONE SCREEN
       * ===================================================================== */}
      <div
        className={
          isMobile
            ? "flex-1 min-h-0 w-full flex items-center justify-center px-3 py-2.5 sm:py-3.5 overflow-hidden"
            : "w-full"
        }
      >
        <div
          className={
            isMobile
              ? "relative flex flex-col w-[390px] max-w-full h-full max-h-[812px] rounded-[44px] border-[10px] border-[#1C1917] bg-white shadow-[0_28px_70px_-15px_rgba(28,25,23,0.45)] ring-1 ring-black/15 overflow-hidden"
              : "w-full bg-slate-50"
          }
        >
          {/* Realistic Smartphone Top Status Bar + Dynamic Island (Mobile Mode Only) */}
          {isMobile && (
            <div className="shrink-0 h-7 bg-white px-6 flex items-center justify-between text-[11px] font-semibold text-slate-900 select-none border-b border-slate-100">
              <span className="tabular-nums">9:41</span>
              <div className="h-4 w-24 rounded-full bg-[#1C1917] flex items-center justify-end pr-2">
                <span className="h-2 w-2 rounded-full bg-[#292524] ring-1 ring-sky-500/30" />
              </div>
              <div className="flex items-center gap-1.5">
                <div className="flex items-end gap-0.5 h-2.5">
                  <span className="w-0.5 h-1 bg-slate-900 rounded-xs" />
                  <span className="w-0.5 h-1.5 bg-slate-900 rounded-xs" />
                  <span className="w-0.5 h-2 bg-slate-900 rounded-xs" />
                  <span className="w-0.5 h-2.5 bg-slate-900 rounded-xs" />
                </div>
                <div className="h-2.5 w-5 rounded-[3px] border border-slate-900 p-0.5 flex items-center">
                  <span className="h-full w-full rounded-[1px] bg-slate-900" />
                </div>
              </div>
            </div>
          )}

          {/* Toast Notification Inside Phone Screen (Mobile Mode Only) */}
          {isMobile && toastMsg && (
            <div
              className={`absolute bottom-16 left-3 right-3 z-50 rounded-[10px] ${preset.theme.headerBarBg} px-3.5 py-2.5 text-xs font-semibold text-white shadow-xl flex items-center gap-2`}
            >
              <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
              <span className="line-clamp-2">{toastMsg}</span>
            </div>
          )}

          {/* SCROLLABLE STOREFRONT SCREEN BODY */}
          <div
            ref={phoneViewportRef}
            className={
              isMobile
                ? "flex-1 min-h-0 overflow-y-auto overflow-x-hidden bg-slate-50 scroll-smooth relative"
                : "w-full bg-slate-50"
            }
          >
        {/* ===================================================================
         * STOREFRONT HEADER (NEXAAMARTBD.COM HEADER + CLEAN TEXT NAVIGATION)
         * =================================================================== */}
        <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white shadow-2xs">
          {/* Row 1: Top Announcement Strip */}
          <div
            className={`${preset.theme.headerBarBg} px-3 sm:px-4 py-1.5 text-center text-[11px] sm:text-xs font-medium text-white tabular-nums`}
          >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
              <p className="mx-auto sm:mx-0 line-clamp-1">
                {preset.announcement[lang]}
              </p>

              <div className="hidden items-center gap-4 sm:flex">
                <button
                  type="button"
                  onClick={() => {
                    if (placedOrder) {
                      setViewMode("order-success");
                      scrollStoreToTop();
                    } else {
                      showToast(
                        lang === "bn"
                          ? "অর্ডার কনফার্ম করার পর এখান থেকে আপনার পার্সেল ট্র্যাক করতে পারবেন"
                          : "Place an order to view live 5-stage parcel tracking"
                      );
                    }
                  }}
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  <Truck className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>
                    {lang === "bn" ? "অর্ডার ট্র্যাক করুন" : "Track Order"}
                  </span>
                </button>

                <div className="inline-flex items-center rounded-[6px] bg-white/15 p-0.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setLang("bn")}
                    className={`rounded-[4px] px-2 py-0.5 transition-colors duration-150 ${
                      lang === "bn"
                        ? "bg-white text-slate-900 font-semibold"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    বাংলা
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang("en")}
                    className={`rounded-[4px] px-2 py-0.5 transition-colors duration-150 ${
                      lang === "en"
                        ? "bg-white text-slate-900 font-semibold"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    EN
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Row 2: Main Brand Header — [Logo + Store Name + Tagline] + [Search Bar + Cart] */}
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 sm:gap-6 px-3 sm:px-4 py-3 sm:py-3.5 bg-white">
            {/* Left: Mobile Menu Trigger + Circular Brand Logo + Store Name & Tagline */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle navigation menu"
                className={`${
                  isMobile ? "inline-flex" : "inline-flex lg:hidden"
                } items-center justify-center rounded-[8px] border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 shrink-0`}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" strokeWidth={1.5} />
                ) : (
                  <MenuIcon className="h-5 w-5" strokeWidth={1.5} />
                )}
              </button>

              <button
                type="button"
                onClick={() => navigateStorePage("home", "all")}
                className="flex items-center gap-2.5 sm:gap-3 text-left focus:outline-none min-w-0"
              >
                <img
                  src="/banijjo-favicon.png"
                  alt={preset.storeName[lang]}
                  className="h-9 w-9 sm:h-11 sm:w-11 rounded-full object-contain border border-slate-200 p-0.5 bg-white shrink-0"
                />
                <div className="min-w-0">
                  <span
                    className={`block font-semibold tracking-tight text-slate-900 truncate ${
                      isMobile ? "text-sm" : "text-base sm:text-lg"
                    }`}
                  >
                    {preset.storeName[lang]}
                  </span>
                  {!isMobile && (
                    <span className="hidden text-xs text-slate-500 sm:block truncate max-w-md">
                      {preset.tagline[lang]}
                    </span>
                  )}
                </div>
              </button>
            </div>

            {/* Right Group: Search Input + Search Button + Cart Pill (Exact Nexa Mart BD Pairing) */}
            <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3 tabular-nums">
              {!isMobile && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    navigateStorePage("all-products", "all");
                  }}
                  className="hidden w-full max-w-lg md:flex"
                >
                  <div className="relative flex w-full">
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        if (viewMode !== "all-products") {
                          navigateStorePage("all-products", "all");
                        }
                      }}
                      placeholder={
                        lang === "bn"
                          ? `${preset.categories
                              .slice(0, 3)
                              .map((c) => c.name.bn)
                              .join(", ")} খুঁজুন...`
                          : `Search ${preset.categories
                              .slice(0, 3)
                              .map((c) => c.name.en.toLowerCase())
                              .join(", ")}...`
                      }
                      aria-label={
                        lang === "bn" ? "পণ্য খুঁজুন" : "Search products"
                      }
                      className="w-full rounded-l-[12px] border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className={`inline-flex items-center gap-1.5 rounded-r-[12px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-5 py-2.5 text-sm font-semibold text-white shrink-0 transition-colors duration-150`}
                    >
                      <Search className="h-4 w-4" strokeWidth={1.75} />
                      <span>{lang === "bn" ? "খুঁজুন" : "Search"}</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Mobile Language Toggle */}
              <div
                className={`${
                  isMobile ? "inline-flex" : "inline-flex sm:hidden"
                } items-center rounded-[8px] border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-medium shrink-0`}
              >
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={`rounded-[6px] px-2 py-1 ${
                    lang === "bn"
                      ? `${preset.theme.primaryBg} text-white`
                      : "text-slate-600"
                  }`}
                >
                  বাংলা
                </button>
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded-[6px] px-2 py-1 ${
                    lang === "en"
                      ? `${preset.theme.primaryBg} text-white`
                      : "text-slate-600"
                  }`}
                >
                  EN
                </button>
              </div>

              {/* Cart Pill Button */}
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className={`relative inline-flex items-center gap-2 rounded-[12px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shrink-0 transition-colors duration-150`}
              >
                <ShoppingBag className="h-4 w-4 text-white" strokeWidth={1.75} />
                {!isMobile && (
                  <span className="hidden sm:inline text-white">
                    {lang === "bn" ? "কার্ট" : "Cart"}
                  </span>
                )}
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-black/20 px-1.5 text-xs font-semibold text-white">
                  {totalCartItems}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Search & Quick Links Strip */}
          <div
            className={`${
              isMobile ? "flex" : "flex lg:hidden"
            } items-center justify-between gap-1.5 border-t border-slate-100 bg-slate-50/80 px-2.5 py-2`}
          >
            <button
              type="button"
              onClick={() => navigateStorePage("categories", "all")}
              className={`inline-flex items-center gap-1 rounded-[8px] ${preset.theme.primaryBg} px-2.5 py-1.5 text-[11px] font-medium text-white shrink-0`}
            >
              <LayoutGrid className="h-3 w-3" strokeWidth={1.5} />
              <span>{lang === "bn" ? "ক্যাটাগরি" : "Categories"}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateStorePage("all-products", "all")}
              className="inline-flex items-center gap-1 rounded-[8px] border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-medium text-slate-800 shrink-0"
            >
              <ShoppingBag className="h-3 w-3" strokeWidth={1.5} />
              <span>{lang === "bn" ? "সব পণ্য" : "Products"}</span>
            </button>

            <div className="relative flex-1 min-w-[110px]">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (viewMode !== "all-products") {
                    navigateStorePage("all-products", "all");
                  }
                }}
                placeholder={lang === "bn" ? "পণ্য খুঁজুন..." : "Search..."}
                className="w-full rounded-[8px] border border-slate-200 bg-white pl-3 pr-7 py-1.5 text-xs text-slate-900 focus:outline-none"
              />
              <Search
                className="h-3.5 w-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.5}
              />
            </div>
          </div>

          {/* Mobile Slide-Down Category & Navigation Drawer */}
          {mobileMenuOpen && (
            <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-xl max-h-[75vh] overflow-y-auto">
              <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold ${preset.theme.primaryText}`}
                >
                  <MenuIcon className="h-3.5 w-3.5" strokeWidth={1.5} />
                  <span>
                    {lang === "bn"
                      ? "মেনু ও সকল ক্যাটাগরি"
                      : "Menu & categories"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center gap-1 rounded-[6px] bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
                >
                  <span>{lang === "bn" ? "বন্ধ করুন" : "Close"}</span>
                  <X className="h-3 w-3" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-col space-y-1.5 text-sm font-medium text-slate-800">
                <button
                  type="button"
                  onClick={() => navigateStorePage("home", "all")}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 text-left text-xs font-medium text-slate-900 hover:bg-slate-50"
                >
                  <span>{lang === "bn" ? "হোম" : "Home"}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={() => navigateStorePage("all-products", "all")}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 text-left text-xs font-medium text-slate-900 hover:bg-slate-50 tabular-nums"
                >
                  <span>
                    {lang === "bn"
                      ? `সকল পণ্য (${preset.products.length})`
                      : `All Products (${preset.products.length})`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={() => navigateStorePage("categories", "all")}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 text-left text-xs font-medium text-slate-900 hover:bg-slate-50 tabular-nums"
                >
                  <span>
                    {lang === "bn"
                      ? `সকল ক্যাটাগরি (${preset.categories.length})`
                      : `Categories (${preset.categories.length})`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" strokeWidth={1.5} />
                </button>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  {preset.categories.map((cat) => {
                    const isExpanded =
                      expandedMobileCatId === cat.id ||
                      expandedMobileCatId === "all";
                    return (
                      <div
                        key={cat.id}
                        className="rounded-[10px] border border-slate-200/80 bg-slate-50/60 p-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              navigateStorePage("all-products", cat.slug)
                            }
                            className="flex items-center gap-2.5 text-left flex-1"
                          >
                            <img
                              src={cat.thumbnailUrl}
                              alt={cat.name[lang]}
                              className="h-7 w-7 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                            <span className="text-xs font-semibold text-slate-900">
                              {cat.name[lang]}
                            </span>
                          </button>

                          {cat.subCategories.length > 0 && (
                            <button
                              type="button"
                              onClick={() =>
                                setExpandedMobileCatId(
                                  expandedMobileCatId === cat.id
                                    ? null
                                    : cat.id
                                )
                              }
                              className="rounded-[6px] bg-white border border-slate-200 p-1 text-slate-600"
                            >
                              <ChevronDown
                                strokeWidth={1.5}
                                className={`h-3.5 w-3.5 transition-transform duration-150 ${
                                  isExpanded ? "rotate-180" : ""
                                }`}
                              />
                            </button>
                          )}
                        </div>

                        {isExpanded && cat.subCategories.length > 0 && (
                          <div className="ml-4 mt-2 space-y-1 border-l border-slate-200 pl-3 text-xs text-slate-600">
                            {cat.subCategories.map((sub, sIdx) => (
                              <button
                                key={sIdx}
                                type="button"
                                onClick={() =>
                                  navigateStorePage("all-products", cat.slug)
                                }
                                className="flex items-center gap-1.5 w-full py-1 text-left hover:text-slate-900"
                              >
                                <CornerDownRight
                                  className="h-3 w-3 text-slate-400 shrink-0"
                                  strokeWidth={1.5}
                                />
                                <span>{sub.name[lang]}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Row 3: Clean Horizontal Text Navigation Bar (Exact Nexa Mart BD Style) */}
          <nav
            aria-label={lang === "bn" ? "প্রধান মেনু" : "Main Navigation"}
            className={`${
              isMobile ? "hidden" : "hidden lg:block"
            } border-t border-slate-100 bg-slate-50/75`}
          >
            <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-1 px-4 py-2 text-[13px] sm:text-sm font-medium text-slate-700">
              {/* Home */}
              <button
                type="button"
                onClick={() => navigateStorePage("home", "all")}
                className={`py-1.5 whitespace-nowrap transition-colors duration-150 ${
                  viewMode === "home"
                    ? `${preset.theme.primaryText} font-semibold`
                    : `text-slate-700 hover:${preset.theme.primaryText}`
                }`}
              >
                {lang === "bn" ? "হোম" : "Home"}
              </button>

              {/* All Products */}
              <button
                type="button"
                onClick={() => navigateStorePage("all-products", "all")}
                className={`py-1.5 whitespace-nowrap transition-colors duration-150 ${
                  viewMode === "all-products" && selectedCategorySlug === "all"
                    ? `${preset.theme.primaryText} font-semibold`
                    : `text-slate-700 hover:${preset.theme.primaryText}`
                }`}
              >
                {lang === "bn" ? "সকল পণ্য" : "All Products"}
              </button>

              {/* Categories Directory */}
              <button
                type="button"
                onClick={() => navigateStorePage("categories", "all")}
                className={`py-1.5 whitespace-nowrap transition-colors duration-150 ${
                  viewMode === "categories" && selectedCategorySlug === "all"
                    ? `${preset.theme.primaryText} font-semibold`
                    : `text-slate-700 hover:${preset.theme.primaryText}`
                }`}
              >
                {lang === "bn" ? "ক্যাটাগরি সমূহ" : "Categories"}
              </button>

              {/* Plain Category Links with Hover Sub-Category Menu */}
              {preset.categories.map((cat) => {
                const isActiveCat =
                  selectedCategorySlug === cat.slug &&
                  (viewMode === "all-products" || viewMode === "categories");

                return (
                  <div key={cat.id} className="group relative">
                    <button
                      type="button"
                      onClick={() =>
                        navigateStorePage("all-products", cat.slug)
                      }
                      className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap transition-colors duration-150 ${
                        isActiveCat
                          ? `${preset.theme.primaryText} font-semibold`
                          : `text-slate-700 hover:${preset.theme.primaryText}`
                      }`}
                    >
                      <span>{cat.name[lang]}</span>
                      {cat.subCategories.length > 0 && (
                        <ChevronDown
                          strokeWidth={1.5}
                          className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-150 group-hover:rotate-180 ${
                            isActiveCat ? preset.theme.primaryText : ""
                          }`}
                        />
                      )}
                    </button>

                    {cat.subCategories.length > 0 && (
                      <div className="invisible absolute left-0 top-full z-50 min-w-64 rounded-[14px] border border-slate-200 bg-white p-2.5 opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() =>
                            navigateStorePage("all-products", cat.slug)
                          }
                          className={`mb-1.5 flex w-full items-center justify-between border-b border-slate-100 px-2.5 pb-1.5 text-xs font-semibold ${preset.theme.primaryText} hover:underline`}
                        >
                          <span>{cat.name[lang]}</span>
                          <span>
                            {cat.itemCount}{" "}
                            {lang === "bn" ? "টি পণ্য" : "items"}
                          </span>
                        </button>

                        <div className="space-y-0.5">
                          {cat.subCategories.map((sub, sIdx) => {
                            const subKey = `${cat.slug}::${sub.name.en}::${sub.name.bn}::${sIdx}`;
                            return (
                              <div key={sIdx}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigateStorePage("all-products", cat.slug);
                                    setSelectedSubCatKey(subKey);
                                  }}
                                  className="flex w-full items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left text-xs font-medium text-slate-800 transition-colors duration-150 hover:bg-slate-50"
                                >
                                  <img
                                    src={cat.thumbnailUrl}
                                    alt={sub.name[lang]}
                                    className="h-5 w-5 rounded-full border border-slate-200 object-cover shrink-0"
                                  />
                                  <span>{sub.name[lang]}</span>
                                </button>

                                {sub.children && sub.children.length > 0 && (
                                  <div className="ml-6 mt-0.5 space-y-0.5 border-l border-slate-200 pl-2.5">
                                    {sub.children.map((ch, cIdx) => (
                                      <button
                                        key={cIdx}
                                        type="button"
                                        onClick={() =>
                                          navigateStorePage(
                                            "all-products",
                                            cat.slug
                                          )
                                        }
                                        className="flex items-center gap-1 w-full rounded-[6px] px-2 py-1 text-left text-[11px] text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                                      >
                                        <CornerDownRight
                                          className="h-2.5 w-2.5 text-slate-400 shrink-0"
                                          strokeWidth={1.5}
                                        />
                                        <span>{ch[lang]}</span>
                                      </button>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Far-Right Track Order Text Link (Exact Nexa Mart BD Placement) */}
              <button
                type="button"
                onClick={() => {
                  if (placedOrder) {
                    setViewMode("order-success");
                    scrollStoreToTop();
                  } else {
                    showToast(
                      lang === "bn"
                        ? "অর্ডার কনফার্ম করার পর এখান থেকে লাইভ অর্ডার ট্র্যাক করতে পারবেন"
                        : "Place an order to view live 5-stage order tracking"
                    );
                  }
                }}
                className={`ml-auto text-xs font-semibold ${preset.theme.primaryText} hover:underline whitespace-nowrap`}
              >
                {lang === "bn" ? "অর্ডার ট্র্যাকিং" : "Track Order"}
              </button>
            </div>
          </nav>
        </header>

        {/* ===================================================================
         * VIEW 1: STOREFRONT HOME (ALL BANIJJO BUILDER MODULES LIVE)
         * =================================================================== */}
        {viewMode === "home" && (
          <div className={isMobile ? "space-y-7 pb-10" : "space-y-12 pb-14"}>
            {/* MODULE 1: HERO SLIDER CAROUSEL */}
            <section
              id="mod-hero"
              className={`relative flex w-full items-center overflow-hidden bg-slate-900 ${
                isMobile
                  ? "min-h-[270px]"
                  : "min-h-[300px] sm:min-h-[440px] lg:min-h-[500px]"
              }`}
            >
              <img
                key={activeSlide.imageUrl}
                src={activeSlide.imageUrl}
                alt={activeSlide.title[lang]}
                className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
              />
              <div
                className={`absolute inset-0 bg-gradient-to-r ${preset.theme.heroOverlay}`}
              />

              <div
                className={`relative z-10 mx-auto w-full max-w-7xl text-white ${
                  isMobile ? "px-4 py-6" : "px-4 sm:px-6 py-8 sm:py-12"
                }`}
              >
                <div className="max-w-2xl space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                    <span className="inline-block rounded-[6px] bg-amber-400 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-slate-950">
                      {activeSlide.badge[lang]}
                    </span>
                    <span className="rounded-[6px] bg-rose-600 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-white">
                      {activeSlide.discountCallout[lang]}
                    </span>
                  </div>

                  <h1
                    className={`font-semibold leading-tight ${
                      isMobile
                        ? "text-xl"
                        : "text-2xl sm:text-4xl lg:text-[42px]"
                    }`}
                  >
                    {activeSlide.title[lang]}
                  </h1>

                  <p
                    className={`text-slate-100 leading-relaxed ${
                      isMobile
                        ? "text-xs line-clamp-2"
                        : "text-xs sm:text-base lg:text-lg"
                    }`}
                  >
                    {activeSlide.subtitle[lang]}
                  </p>

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => navigateStorePage("all-products", "all")}
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-amber-400 hover:bg-amber-300 px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition-colors duration-150"
                    >
                      <span>{activeSlide.ctaLabel[lang]}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => navigateStorePage("categories", "all")}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/60 bg-slate-950/65 hover:bg-slate-950/85 px-4 py-2.5 text-xs sm:text-sm font-medium text-white backdrop-blur transition-colors duration-150"
                    >
                      <span>
                        {lang === "bn" ? "ক্যাটাগরি সমূহ" : "Browse categories"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Slide Indicators & Controls */}
                <div className="mt-5 sm:mt-8 flex items-center justify-between border-t border-white/20 pt-3">
                  <div className="flex items-center gap-1.5">
                    {preset.heroSlides.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setHeroSlideIdx(idx)}
                        className={`h-2 rounded-full transition-colors duration-150 ${
                          idx === heroSlideIdx
                            ? "w-7 bg-amber-400"
                            : "w-2 bg-white/50 hover:bg-white/80"
                        }`}
                        aria-label={`Slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setHeroSlideIdx(
                          (heroSlideIdx - 1 + preset.heroSlides.length) %
                            preset.heroSlides.length
                        )
                      }
                      className="rounded-[8px] border border-white/25 bg-black/30 p-1.5 backdrop-blur transition-colors duration-150 hover:bg-black/50"
                      aria-label="Previous slide"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setHeroSlideIdx(
                          (heroSlideIdx + 1) % preset.heroSlides.length
                        )
                      }
                      className="rounded-[8px] border border-white/25 bg-black/30 p-1.5 backdrop-blur transition-colors duration-150 hover:bg-black/50"
                      aria-label="Next slide"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* MODULE 2: DELIVERY / SERVICE HIGHLIGHTS */}
            <section id="mod-highlights" className="mx-auto max-w-7xl px-3 sm:px-4">
              <div
                className={`grid gap-2.5 sm:gap-4 ${
                  isMobile
                    ? "grid-cols-2"
                    : "grid-cols-2 lg:grid-cols-4"
                }`}
              >
                {preset.highlights.map((item, idx) => {
                  const icons = [Award, Truck, ShieldCheck, RefreshCw];
                  const IconComp = icons[idx % icons.length];
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 sm:gap-3.5 rounded-[12px] border border-slate-200 bg-white p-3 sm:p-4"
                    >
                      <div
                        className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-[8px] ${preset.theme.primarySoftBg} ${preset.theme.primaryText}`}
                      >
                        <IconComp className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.75} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                          {item.title[lang]}
                        </h3>
                        <p className="mt-0.5 text-[11px] sm:text-xs text-slate-600 line-clamp-2">
                          {item.desc[lang]}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* MODULE 3: CIRCULAR CATEGORY GRID — CLICKS GO TO CATEGORIES PAGE */}
            <section id="mod-categories" className="mx-auto max-w-7xl px-3 sm:px-4">
              <div className="mb-4 sm:mb-6 flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h2 className="text-lg sm:text-2xl font-semibold text-slate-900">
                    {lang === "bn"
                      ? "ক্যাটাগরি অনুযায়ী কেনাকাটা করুন"
                      : "Shop by category"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === "bn"
                      ? "যেকোনো ক্যাটাগরিতে ক্লিক করে বিস্তারিত ক্যাটাগরি ও পণ্য দেখুন"
                      : "Select any department to explore all categories and products"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateStorePage("categories", "all")}
                  className={`inline-flex items-center gap-1.5 rounded-[8px] ${preset.theme.primarySoftBg} px-3.5 py-2 text-xs font-semibold ${preset.theme.primaryText}`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  <span>
                    {lang === "bn"
                      ? "সব ক্যাটাগরি পেজ দেখুন"
                      : "View all categories"}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div
                className={`grid gap-3 sm:gap-4 ${
                  isMobile
                    ? "grid-cols-2"
                    : preset.categories.length >= 5
                    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                    : "grid-cols-2 sm:grid-cols-4"
                }`}
              >
                {preset.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      navigateStorePage(
                        "categories",
                        cat.slug,
                        `cat-section-${cat.slug}`
                      )
                    }
                    className="group flex h-full w-full flex-col items-center justify-center rounded-[12px] border border-slate-200 bg-white p-4 sm:p-5 text-center transition-colors duration-150 hover:border-slate-400"
                  >
                    <div className="h-16 w-16 sm:h-20 sm:w-20 overflow-hidden rounded-full border border-slate-200 bg-slate-50">
                      <img
                        src={cat.thumbnailUrl}
                        alt={cat.name[lang]}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <span className="mt-3 text-xs sm:text-sm font-semibold text-slate-900 line-clamp-1">
                      {cat.name[lang]}
                    </span>
                    <span
                      className={`mt-1.5 inline-flex items-center gap-1 rounded-[6px] px-2.5 py-0.5 text-[11px] font-medium tabular-nums ${preset.theme.primarySoftBg} ${preset.theme.primaryText}`}
                    >
                      <span>
                        {cat.itemCount}{" "}
                        {lang === "bn" ? "টি পণ্য" : "products"}
                      </span>
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* MODULE 4: DUAL RELATED PROMOTIONAL CAMPAIGN BANNERS */}
            <section
              id="mod-split-banners"
              className="mx-auto max-w-7xl px-3 sm:px-4"
            >
              <div
                className={`grid gap-4 ${
                  isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-2"
                }`}
              >
                {preset.splitPromoBanners.map((banner) => (
                  <div
                    key={banner.id}
                    className="group relative flex min-h-[200px] sm:min-h-[250px] flex-col justify-between overflow-hidden rounded-[16px] border border-slate-200 p-5 sm:p-8 text-white"
                  >
                    <img
                      src={banner.imageUrl}
                      alt={banner.title[lang]}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />

                    <div className="relative z-10 flex items-center justify-between gap-2 tabular-nums">
                      <span className="rounded-[6px] bg-amber-400 px-2.5 py-0.5 text-[10px] sm:text-[11px] font-semibold text-slate-950">
                        {banner.badge[lang]}
                      </span>
                      <span className="rounded-[6px] bg-rose-600 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                        {banner.discountText[lang]}
                      </span>
                    </div>

                    <div className="relative z-10 mt-3 max-w-md space-y-2">
                      <h3 className="text-lg sm:text-2xl font-semibold leading-snug">
                        {banner.title[lang]}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed line-clamp-2">
                        {banner.subtitle[lang]}
                      </p>
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            if (banner.categoryFilterSlug) {
                              navigateStorePage(
                                "all-products",
                                banner.categoryFilterSlug,
                                `segment-${banner.categoryFilterSlug}`
                              );
                            } else {
                              navigateStorePage("all-products", "all");
                            }
                          }}
                          className="inline-flex items-center gap-1.5 rounded-[8px] bg-white px-4 py-2 text-xs font-semibold text-slate-950 transition-colors duration-150 hover:bg-amber-300"
                        >
                          <span>{banner.ctaLabel[lang]}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* MODULE 5: FEATURED PRODUCTS + SEGMENT-WISE CATEGORY SECTIONS ON HOME */}
            <section id="mod-products" className="mx-auto max-w-7xl px-3 sm:px-4 space-y-10">
              <div>
                <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg sm:text-2xl font-semibold text-slate-900">
                      {lang === "bn"
                        ? "সেরা বিক্রিত ও জনপ্রিয় পণ্য"
                        : "Featured & best-selling products"}
                    </h2>
                    <p className="text-xs text-slate-500">
                      {lang === "bn"
                        ? "সরাসরি কার্টে যোগ করুন অথবা ১-স্টেপ ক্যাশ অন ডেলিভারিতে অর্ডার করুন"
                        : "Add to cart or place an instant 1-step cash-on-delivery order"}
                    </p>
                  </div>

                  {/* Clean Customer Collection Tabs — NO Demo Card-Design Switcher */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {[
                      {
                        id: "ALL" as SmartSourceMode,
                        icon: Star,
                        label: { bn: "জনপ্রিয় সব", en: "Featured" },
                      },
                      {
                        id: "BEST_SELLING" as SmartSourceMode,
                        icon: Flame,
                        label: { bn: "বেস্ট সেলিং", en: "Best selling" },
                      },
                      {
                        id: "JUST_FOR_YOU" as SmartSourceMode,
                        icon: Sparkles,
                        label: { bn: "আপনার জন্য", en: "Recommended" },
                      },
                      {
                        id: "LOCATION_TRENDING" as SmartSourceMode,
                        icon: MapPin,
                        label: { bn: "ট্রেন্ডিং", en: "Trending" },
                      },
                    ].map((tab) => {
                      const active = smartSource === tab.id;
                      const TabIcon = tab.icon;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setSmartSource(tab.id)}
                          className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-[8px] px-3 py-2 text-xs font-semibold transition-colors duration-150 shrink-0 ${
                            active
                              ? `${preset.theme.primaryBg} text-white`
                              : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                          }`}
                        >
                          <TabIcon className="h-3.5 w-3.5 shrink-0" />
                          <span>{tab.label[lang]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Top 8 Featured Products Grid */}
                <div
                  className={
                    isMobile
                      ? "grid grid-cols-2 gap-2.5"
                      : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
                  }
                >
                  {preset.products
                    .filter(
                      (p) =>
                        smartSource === "ALL" ||
                        (Array.isArray(p.sourceTags) &&
                          p.sourceTags.includes(smartSource))
                    )
                    .slice(0, 8)
                    .map((product) => renderProductCard(product))}
                </div>

                <div className="mt-6 text-center">
                  <button
                    type="button"
                    onClick={() => navigateStorePage("all-products", "all")}
                    className={`inline-flex items-center gap-2 rounded-[8px] border ${preset.theme.primaryBorder} bg-white hover:${preset.theme.primarySoftBg} px-6 py-3 text-xs sm:text-sm font-semibold ${preset.theme.primaryText} transition-colors duration-150 tabular-nums`}
                  >
                    <span>
                      {lang === "bn"
                        ? `সকল পণ্য ক্যাটাগরি অনুযায়ী দেখুন (${preset.products.length}টি পণ্য)`
                        : `View all ${preset.products.length} products by category`}
                    </span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Segment-Wise / Category-by-Category Product Shelves right on Storefront */}
              <div className="space-y-8 pt-4 border-t border-slate-200">
                {preset.categories.map((cat) => {
                  const catProducts = preset.products.filter(
                    (p) => p.categorySlug === cat.slug
                  );
                  if (catProducts.length === 0) return null;
                  return (
                    <div
                      key={cat.id}
                      className="rounded-[16px] border border-slate-200 bg-white p-4 sm:p-6 space-y-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                        <div className="flex items-center gap-3 min-w-0">
                          <img
                            src={cat.thumbnailUrl}
                            alt={cat.name[lang]}
                            className="h-11 w-11 rounded-[8px] object-cover border border-slate-200 shrink-0"
                          />
                          <div className="min-w-0">
                            <h3 className="text-base sm:text-lg font-semibold text-slate-900 truncate">
                              {cat.name[lang]}
                            </h3>
                            <p className="text-xs text-slate-500 truncate">
                              {cat.subCategories
                                .map((s) => s.name[lang])
                                .join(" · ")}
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            navigateStorePage("all-products", cat.slug)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-[8px] ${preset.theme.primarySoftBg} px-3.5 py-2 text-xs font-semibold ${preset.theme.primaryText} shrink-0 tabular-nums`}
                        >
                          <span>
                            {lang === "bn"
                              ? `সব দেখুন (${catProducts.length})`
                              : `See all (${catProducts.length})`}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div
                        className={
                          isMobile
                            ? "grid grid-cols-2 gap-2.5"
                            : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
                        }
                      >
                        {catProducts.slice(0, 4).map((prod) =>
                          renderProductCard(prod)
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* MODULE 6: FULL-SCREEN PROMOTIONAL OFFER BANNER WITH COUPON */}
            <section
              id="mod-full-banner"
              className={`relative flex w-full items-center overflow-hidden ${
                isMobile ? "min-h-[230px]" : "min-h-[260px] sm:min-h-[340px]"
              }`}
            >
              <img
                src={preset.fullWidthOfferBanner.imageUrl}
                alt={preset.fullWidthOfferBanner.title[lang]}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30" />

              <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8 text-white">
                <span className="mb-2 inline-block rounded-[6px] bg-amber-400 px-2.5 py-0.5 text-[10px] sm:text-xs font-semibold text-slate-950">
                  {preset.fullWidthOfferBanner.badge[lang]}
                </span>
                <h2
                  className={`max-w-2xl font-semibold leading-tight ${
                    isMobile ? "text-lg" : "text-xl sm:text-4xl"
                  }`}
                >
                  {preset.fullWidthOfferBanner.title[lang]}
                </h2>
                <p className="mt-1.5 max-w-2xl text-xs sm:text-base text-slate-200">
                  {preset.fullWidthOfferBanner.subtitle[lang]}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      handleCopyCoupon(
                        preset.fullWidthOfferBanner.couponCode || "WELCOME10"
                      );
                      setViewMode("checkout");
                    }}
                    className="inline-flex items-center gap-1.5 rounded-[8px] bg-amber-400 hover:bg-amber-300 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition-colors duration-150"
                  >
                    <span>{preset.fullWidthOfferBanner.ctaLabel[lang]}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  {preset.fullWidthOfferBanner.couponCode && (
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyCoupon(
                          preset.fullWidthOfferBanner.couponCode!
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-dashed border-amber-400/80 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-semibold text-amber-300 backdrop-blur transition-colors duration-150"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      <span>
                        {copiedCoupon
                          ? lang === "bn"
                            ? "কুপন অ্যাপ্লাইড"
                            : "Applied"
                          : preset.fullWidthOfferBanner.discountText[lang]}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </section>

            {/* MODULE 7: IMAGE WITH TEXT / BRAND STORY MODULE */}
            <section id="mod-story" className="mx-auto max-w-7xl px-3 sm:px-4">
              <div className="rounded-[16px] border border-slate-200 bg-white p-5 sm:p-10">
                <div
                  className={`grid items-center gap-6 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 lg:grid-cols-12"
                  }`}
                >
                  <div className={isMobile ? "" : "lg:col-span-6"}>
                    <div className="relative overflow-hidden rounded-[12px]">
                      <img
                        src={preset.brandStory.imageUrl}
                        alt={preset.brandStory.title[lang]}
                        className={`w-full object-cover ${
                          isMobile ? "h-56" : "h-64 sm:h-96"
                        }`}
                      />
                      <div className="absolute bottom-3 left-3 right-3 grid grid-cols-3 gap-2 rounded-[8px] bg-slate-950/85 p-2.5 text-center text-white backdrop-blur tabular-nums">
                        {preset.brandStory.stats.map((st) => (
                          <div key={st.value}>
                            <div className="text-xs sm:text-lg font-semibold text-amber-400">
                              {st.value}
                            </div>
                            <div className="text-[9px] sm:text-[10px] text-slate-300">
                              {st.label[lang]}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`space-y-3.5 ${isMobile ? "" : "lg:col-span-6"}`}
                  >
                    <span
                      className={`inline-block rounded-[6px] ${preset.theme.primarySoftBg} px-2.5 py-1 text-xs font-semibold ${preset.theme.primaryText}`}
                    >
                      {preset.brandStory.badge[lang]}
                    </span>
                    <h2
                      className={`font-semibold text-slate-900 leading-tight ${
                        isMobile ? "text-xl" : "text-2xl sm:text-3xl"
                      }`}
                    >
                      {preset.brandStory.title[lang]}
                    </h2>
                    <p className="text-xs sm:text-base text-slate-600 leading-relaxed">
                      {preset.brandStory.subtitle[lang]}
                    </p>

                    <ul className="space-y-2 pt-1">
                      {preset.brandStory.points.map((pt, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-800"
                        >
                          <CheckCircle2
                            className={`h-4 w-4 shrink-0 mt-0.5 ${preset.theme.primaryText}`}
                          />
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* MODULE 8: CUSTOMER TESTIMONIALS WITH PHOTOS */}
            <section id="mod-reviews" className="mx-auto max-w-7xl px-3 sm:px-4">
              <div className="rounded-[16px] border border-slate-200 bg-white p-5 sm:p-10">
                <div className="mb-6 text-center">
                  <span
                    className={`inline-flex items-center gap-1 rounded-[6px] ${preset.theme.primarySoftBg} px-3 py-1 text-xs font-semibold ${preset.theme.primaryText}`}
                  >
                    <span>
                      {lang === "bn"
                        ? "ভেরিফায়েড ক্রেতাদের রিভিউ"
                        : "Verified buyer reviews"}
                    </span>
                  </span>
                  <h2 className="mt-2 text-xl sm:text-3xl font-semibold text-slate-900">
                    {lang === "bn"
                      ? "সম্মানিত গ্রাহকদের মতামত"
                      : "What buyers received"}
                  </h2>
                </div>

                <div
                  className={`grid gap-4 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-3"
                  }`}
                >
                  {preset.testimonials.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex flex-col justify-between rounded-[12px] border border-slate-200/90 bg-slate-50/70 p-5 text-slate-900"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-1 text-amber-400">
                            {Array.from({ length: item.rating }).map(
                              (_, sIdx) => (
                                <Star
                                  key={sIdx}
                                  className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                                />
                              )
                            )}
                          </div>
                          <Quote className="h-4 w-4 text-slate-300" />
                        </div>

                        <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-700">
                          “{item.comment[lang]}”
                        </p>

                        <div className="mt-2.5 inline-flex items-center gap-1 rounded-[6px] bg-white border border-slate-200 px-2.5 py-1 text-[10px] font-medium text-slate-600">
                          <ShoppingBag className="h-3 w-3 text-emerald-600" />
                          <span>{item.productBought[lang]}</span>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center gap-3 border-t border-slate-200/80 pt-3.5">
                        <img
                          src={item.avatarUrl}
                          alt={item.name[lang]}
                          className="h-10 w-10 rounded-full border border-slate-200 object-cover"
                        />
                        <div>
                          <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                            {item.name[lang]}
                          </h3>
                          <p
                            className={`text-[11px] font-medium ${preset.theme.primaryText}`}
                          >
                            {item.role[lang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* MODULE 9: STOREFRONT FAQ & NEWSLETTER */}
            <section className="mx-auto max-w-7xl px-3 sm:px-4 space-y-6">
              <div className="rounded-[16px] border border-slate-200 bg-white p-5 sm:p-8">
                <h2 className="text-lg sm:text-2xl font-semibold text-slate-900 mb-4">
                  {lang === "bn"
                    ? "সাধারণ জিজ্ঞাসিত প্রশ্ন (FAQ)"
                    : "Storefront FAQ"}
                </h2>
                <div
                  className={`grid gap-3.5 ${
                    isMobile ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2"
                  }`}
                >
                  {preset.storeFaqs.map((faq, idx) => (
                    <div
                      key={idx}
                      className="rounded-[12px] border border-slate-200 bg-slate-50 p-4"
                    >
                      <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                        {faq.q[lang]}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {faq.a[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-[16px] ${preset.theme.headerBarBg} px-5 py-8 text-center text-white`}
              >
                <div className="mx-auto max-w-xl">
                  <h2 className="text-lg sm:text-2xl font-semibold">
                    {lang === "bn"
                      ? "নিউজলেটার সাবস্ক্রাইব করুন"
                      : "Subscribe to store updates"}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-slate-200">
                    {lang === "bn"
                      ? "নতুন পণ্য ও ছাড়ের আপডেট সবার আগে পান"
                      : "Get updates on new arrivals and seasonal offers"}
                  </p>
                  {newsletterSubscribed ? (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span>
                        {lang === "bn"
                          ? "ধন্যবাদ, আপনার সাবস্ক্রিপশন সম্পন্ন হয়েছে।"
                          : "Thank you, you are now subscribed."}
                      </span>
                    </p>
                  ) : (
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (newsletterEmail.trim()) {
                          setNewsletterSubscribed(true);
                          setNewsletterEmail("");
                        }
                      }}
                      className="mt-4 flex flex-col sm:flex-row gap-2"
                    >
                      <input
                        type="email"
                        required
                        value={newsletterEmail}
                        onChange={(e) => setNewsletterEmail(e.target.value)}
                        placeholder={
                          lang === "bn" ? "আপনার ইমেইল" : "you@domain.com"
                        }
                        className="flex-1 rounded-[8px] border border-white/20 bg-white px-4 py-2.5 text-xs sm:text-sm text-slate-900 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded-[8px] bg-amber-400 hover:bg-amber-300 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition-colors duration-150"
                      >
                        {lang === "bn" ? "যুক্ত হোন" : "Subscribe"}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ===================================================================
         * VIEW 1B: ALL PRODUCTS CATALOG — LEFT SIDEBAR FILTER + 3-COL CATALOG GRID
         * =================================================================== */}
        {viewMode === "all-products" && (
          <div
            className={`mx-auto max-w-7xl tabular-nums ${
              isMobile ? "px-3 py-4" : "px-3 sm:px-6 py-6 sm:py-9"
            }`}
          >
            <div
              className={`grid ${
                isMobile
                  ? "grid-cols-1 gap-4"
                  : "grid-cols-1 lg:grid-cols-12 gap-6 items-start"
              }`}
            >
              {/* LEFT SIDEBAR: CATEGORY FILTER + STOCK STATUS */}
              <aside
                className={
                  isMobile
                    ? "space-y-3"
                    : "lg:col-span-3 space-y-5 lg:sticky lg:top-28"
                }
              >
                {/* Card 1: Category Filter */}
                <div
                  className={`rounded-[16px] border border-slate-200/80 bg-white ${
                    isMobile ? "p-3.5" : "p-5"
                  }`}
                >
                  <h2 className="text-xs font-semibold text-slate-900 mb-3">
                    {lang === "bn" ? "ক্যাটাগরি ফিল্টার" : "Category filter"}
                  </h2>

                  <div
                    className={
                      isMobile
                        ? "space-y-1 max-h-40 overflow-y-auto pr-1"
                        : "space-y-1"
                    }
                  >
                    {/* All Categories Item */}
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSubCatKey(null);
                        navigateStorePage("all-products", "all");
                      }}
                      className={`w-full flex items-center justify-between rounded-[8px] px-3.5 py-2 text-left text-xs sm:text-[13px] transition-colors duration-150 ${
                        selectedCategorySlug === "all" && !selectedSubCatKey
                          ? `${preset.theme.primaryBg} text-white font-medium`
                          : "text-slate-700 font-medium hover:bg-slate-50"
                      }`}
                    >
                      <span>
                        {lang === "bn" ? "সকল ক্যাটাগরি" : "All categories"}
                      </span>
                    </button>

                    {/* Main Categories + Sub-Categories Vertical List */}
                    {preset.categories.map((cat) => {
                      const isMainActive =
                        selectedCategorySlug === cat.slug && !selectedSubCatKey;

                      return (
                        <React.Fragment key={cat.id}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedSubCatKey(null);
                              navigateStorePage("all-products", cat.slug);
                            }}
                            className={`w-full flex items-center justify-between rounded-[8px] px-3.5 py-2 text-left text-xs sm:text-[13px] transition-colors duration-150 ${
                              isMainActive
                                ? `${preset.theme.primaryBg} text-white font-medium`
                                : "text-slate-800 font-medium hover:bg-slate-50"
                            }`}
                          >
                            <span className="truncate">{cat.name[lang]}</span>
                          </button>

                          {cat.subCategories.map((sub, sIdx) => {
                            const subKey = `${cat.slug}::${sub.name.en}::${sub.name.bn}::${sIdx}`;
                            const isSubActive = selectedSubCatKey === subKey;

                            return (
                              <button
                                key={subKey}
                                type="button"
                                onClick={() => {
                                  navigateStorePage("all-products", cat.slug);
                                  setSelectedSubCatKey(subKey);
                                }}
                                className={`w-full flex items-center justify-between rounded-[8px] px-3.5 py-2 text-left text-xs sm:text-[13px] transition-colors duration-150 ${
                                  isSubActive
                                    ? `${preset.theme.primaryBg} text-white font-medium`
                                    : "text-slate-600 font-normal hover:bg-slate-50 hover:text-slate-900"
                                }`}
                              >
                                <span className="truncate">
                                  {sub.name[lang]}
                                </span>
                              </button>
                            );
                          })}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                {/* Card 2: Stock Status */}
                <div className="rounded-[16px] border border-slate-200/80 bg-white p-5">
                  <h2 className="text-xs font-semibold text-slate-900 mb-3">
                    {lang === "bn" ? "স্টক স্ট্যাটাস" : "Stock status"}
                  </h2>

                  <button
                    type="button"
                    onClick={() => setInStockOnly(!inStockOnly)}
                    className={`w-full flex items-center gap-2 rounded-[8px] border px-3.5 py-2.5 text-left text-xs transition-colors duration-150 ${
                      inStockOnly
                        ? "border-slate-300 bg-slate-50 text-slate-800 font-medium"
                        : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                    }`}
                  >
                    <Check
                      strokeWidth={1.5}
                      className={`h-4 w-4 shrink-0 ${
                        inStockOnly
                          ? preset.theme.primaryText
                          : "text-slate-300"
                      }`}
                    />
                    <span>
                      {lang === "bn"
                        ? "শুধুমাত্র স্টকে থাকা পণ্য"
                        : "In-stock products only"}
                    </span>
                  </button>
                </div>
              </aside>

              {/* RIGHT MAIN COLUMN: CATALOG HEADER + 3-COLUMN PRODUCT GRID */}
              <div
                className={
                  isMobile ? "space-y-4" : "lg:col-span-9 space-y-5"
                }
              >
                {/* Top Catalog Bar */}
                <div
                  className={`rounded-[16px] border border-slate-200/80 bg-white flex justify-between gap-3 ${
                    isMobile
                      ? "flex-col p-3.5"
                      : "flex-col xl:flex-row xl:items-center px-5 sm:px-6 py-4 gap-4"
                  }`}
                >
                  <div>
                    <h1 className="text-lg sm:text-xl font-semibold text-slate-900">
                      {selectedSubCatKey
                        ? (() => {
                            const [, subEn = "", subBn = ""] =
                              selectedSubCatKey.split("::");
                            return lang === "bn" ? subBn : subEn;
                          })()
                        : selectedCategorySlug !== "all"
                        ? preset.categories.find(
                            (c) => c.slug === selectedCategorySlug
                          )?.name[lang] ||
                          (lang === "bn"
                            ? "সকল পণ্যের ক্যাটালগ"
                            : "All products catalog")
                        : lang === "bn"
                        ? "সকল পণ্যের ক্যাটালগ"
                        : "All products catalog"}
                    </h1>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {lang === "bn"
                        ? `মোট ${filteredProducts.length}টি পণ্য পাওয়া গেছে`
                        : `Total ${filteredProducts.length} products found`}
                    </p>
                  </div>

                  {/* 4 Sort Buttons */}
                  <div className="flex flex-wrap items-center gap-2">
                    {(
                      [
                        {
                          id: "featured" as StoreSortMode,
                          bn: "নতুন পণ্য",
                          en: "Newest",
                        },
                        {
                          id: "price-asc" as StoreSortMode,
                          bn: "দাম: কম থেকে বেশি",
                          en: "Price: Low to high",
                        },
                        {
                          id: "price-desc" as StoreSortMode,
                          bn: "দাম: বেশি থেকে কম",
                          en: "Price: High to low",
                        },
                        {
                          id: "name-asc" as StoreSortMode,
                          bn: "নাম (A-Z)",
                          en: "Name (A-Z)",
                        },
                      ] as const
                    ).map((opt) => {
                      const activeSort = sortMode === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSortMode(opt.id)}
                          className={`rounded-[8px] px-3.5 py-1.5 text-xs transition-colors duration-150 ${
                            activeSort
                              ? `${preset.theme.primaryBg} text-white font-medium`
                              : "border border-slate-200 bg-white text-slate-700 font-normal hover:border-slate-300 hover:bg-slate-50"
                          }`}
                        >
                          {lang === "bn" ? opt.bn : opt.en}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Search Notice if active */}
                {searchQuery.trim() && (
                  <div className="flex items-center justify-between rounded-[12px] border border-slate-200 bg-white px-4 py-3 text-xs">
                    <span className="text-slate-700">
                      {lang === "bn"
                        ? `"${searchQuery}" অনুসন্ধানে ${filteredProducts.length}টি পণ্য পাওয়া গেছে`
                        : `Showing ${filteredProducts.length} results for "${searchQuery}"`}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="font-medium text-rose-600 hover:underline"
                    >
                      {lang === "bn" ? "সার্চ মুছুন" : "Clear search"}
                    </button>
                  </div>
                )}

                {/* 3-Column Catalog Product Cards Grid */}
                {filteredProducts.length === 0 ? (
                  <div className="rounded-[16px] border border-slate-200 bg-white py-16 px-6 text-center space-y-3">
                    <p className="text-sm font-medium text-slate-600">
                      {lang === "bn"
                        ? "এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি"
                        : "No products found for this filter"}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setSelectedSubCatKey(null);
                        navigateStorePage("all-products", "all");
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-[8px] ${preset.theme.primaryBg} px-4 py-2 text-xs font-medium text-white`}
                    >
                      <span>
                        {lang === "bn"
                          ? "সকল পণ্য দেখুন"
                          : "Reset filters"}
                      </span>
                    </button>
                  </div>
                ) : (
                  <div
                    className={
                      isMobile
                        ? "grid grid-cols-2 gap-2.5"
                        : "grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                    }
                  >
                    {filteredProducts.map((product) => {
                      const discountPct =
                        typeof product.compareAtPrice === "number" &&
                        product.compareAtPrice > product.price
                          ? Math.round(
                              ((product.compareAtPrice - product.price) /
                                product.compareAtPrice) *
                                100
                            )
                          : null;

                      return (
                        <article
                          key={product.id}
                          className={`rounded-[16px] border border-slate-200/80 bg-white hover:border-slate-300 transition-colors duration-150 flex flex-col justify-between ${
                            isMobile ? "p-2.5" : "p-3.5"
                          }`}
                        >
                          <div>
                            {/* Square Product Image with Quiet Discount Tag */}
                            <div
                              onClick={() => handleOpenProductDetail(product)}
                              className="relative aspect-square w-full rounded-[10px] bg-slate-50 overflow-hidden cursor-pointer"
                            >
                              <img
                                src={product.images[0]}
                                alt={product.name[lang]}
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                              {(discountPct || product.badge) && (
                                <span
                                  className={`absolute top-2.5 left-2.5 rounded-[6px] ${preset.theme.primaryBg} px-2 py-0.5 text-[11px] font-medium text-white`}
                                >
                                  {discountPct
                                    ? `-${discountPct}%`
                                    : product.badge![lang]}
                                </span>
                              )}
                            </div>

                            {/* Unit & Title */}
                            <div className="pt-3 px-0.5">
                              <div
                                className={`text-[11px] font-medium ${preset.theme.primaryText}`}
                              >
                                {product.unitLabel}
                              </div>
                              <h3
                                onClick={() =>
                                  handleOpenProductDetail(product)
                                }
                                className={`mt-1 font-semibold text-slate-900 line-clamp-2 leading-snug cursor-pointer hover:opacity-80 ${
                                  isMobile
                                    ? "text-xs"
                                    : "text-sm sm:text-[15px]"
                                }`}
                              >
                                {product.name[lang]}
                              </h3>
                            </div>
                          </div>

                          {/* Price & Dual Action Buttons */}
                          <div className="mt-3 pt-2.5 border-t border-slate-100 space-y-2.5 px-0.5">
                            <div className="flex flex-wrap items-baseline gap-2">
                              <span
                                className={`font-semibold ${preset.theme.primaryText} ${
                                  isMobile
                                    ? "text-xs"
                                    : "text-base sm:text-[17px]"
                                }`}
                              >
                                {formatTaka(product.price)}
                              </span>
                              {discountPct && product.compareAtPrice && (
                                <span className="text-[11px] sm:text-xs text-slate-400 line-through">
                                  {formatTaka(product.compareAtPrice)}
                                </span>
                              )}
                            </div>

                            <div
                              className={
                                isMobile
                                  ? "grid grid-cols-1 gap-1.5"
                                  : "grid grid-cols-2 gap-2.5"
                              }
                            >
                              <button
                                type="button"
                                onClick={() =>
                                  handleAddToCart(
                                    product,
                                    product.variants[0],
                                    1,
                                    false
                                  )
                                }
                                className={`inline-flex items-center justify-center gap-1.5 rounded-[8px] border ${preset.theme.primaryBorder} bg-white hover:${preset.theme.primarySoftBg} px-2.5 py-2 text-xs font-medium ${preset.theme.primaryText} transition-colors duration-150`}
                              >
                                <ShoppingCart
                                  className="h-3.5 w-3.5 shrink-0"
                                  strokeWidth={1.5}
                                />
                                <span>
                                  {lang === "bn" ? "কার্টে যোগ" : "Add to cart"}
                                </span>
                              </button>

                              <button
                                type="button"
                                onClick={() =>
                                  handleAddToCart(
                                    product,
                                    product.variants[0],
                                    1,
                                    true
                                  )
                                }
                                className={`inline-flex items-center justify-center rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-2.5 py-2 text-xs font-medium text-white transition-colors duration-150`}
                              >
                                <span>
                                  {lang === "bn" ? "অর্ডার করুন" : "Order now"}
                                </span>
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
         * VIEW 1C: ALL CATEGORIES PAGE (DEDICATED CATEGORY DIRECTORY & ITEMS)
         * =================================================================== */}
        {viewMode === "categories" && (
          <div className="mx-auto max-w-7xl px-3 sm:px-4 py-6 sm:py-10 space-y-8 tabular-nums">
            {/* Breadcrumb & Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                  <button
                    type="button"
                    onClick={() => navigateStorePage("home", "all")}
                    className="hover:text-slate-900 hover:underline"
                  >
                    {lang === "bn" ? "হোম" : "Home"}
                  </button>
                  <span>/</span>
                  <span className="font-semibold text-slate-800">
                    {lang === "bn" ? "সকল ক্যাটাগরি" : "All categories"}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900">
                  {lang === "bn"
                    ? `${preset.storeName.bn} — সকল ক্যাটাগরি ও সাব-ক্যাটাগরি`
                    : `${preset.storeName.en} — All Categories & Departments`}
                </h1>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">
                  {lang === "bn"
                    ? "যেকোনো ক্যাটাগরি বা সাব-ক্যাটাগরিতে ক্লিক করে সেই সেগমেন্টের সকল পণ্য দেখুন"
                    : "Explore every department, sub-category, and curated product shelf below"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigateStorePage("all-products", "all")}
                className={`inline-flex items-center gap-2 rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-4 py-2.5 text-xs sm:text-sm font-semibold text-white self-start sm:self-auto shrink-0`}
              >
                <ShoppingBag className="h-4 w-4" />
                <span>
                  {lang === "bn"
                    ? `সকল পণ্য দেখুন (${preset.products.length})`
                    : `All products (${preset.products.length})`}
                </span>
              </button>
            </div>

            {/* Top Quick Category Directory Cards */}
            <div
              className={
                isMobile
                  ? "grid grid-cols-1 gap-3"
                  : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              }
            >
              {preset.categories.map((cat) => {
                const isHighlighted = selectedCategorySlug === cat.slug;
                return (
                  <div
                    key={cat.id}
                    className={`rounded-[14px] border bg-white p-5 flex flex-col justify-between gap-4 transition-colors duration-150 ${
                      isHighlighted
                        ? `${preset.theme.primaryBorder} ring-1 ring-slate-300`
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <img
                          src={cat.thumbnailUrl}
                          alt={cat.name[lang]}
                          className="h-14 w-14 rounded-[10px] object-cover border border-slate-200 shrink-0"
                        />
                        <div>
                          <h2 className="text-base font-semibold text-slate-900 leading-snug">
                            {cat.name[lang]}
                          </h2>
                          <span
                            className={`mt-1 inline-block rounded-[6px] ${preset.theme.primarySoftBg} px-2 py-0.5 text-[11px] font-semibold ${preset.theme.primaryText}`}
                          >
                            {cat.itemCount}{" "}
                            {lang === "bn" ? "টি পণ্য" : "products"}
                          </span>
                        </div>
                      </div>

                      {cat.subCategories.length > 0 && (
                        <div className="space-y-1.5 pt-2 border-t border-slate-100">
                          {cat.subCategories.map((sub, sIdx) => (
                            <button
                              key={sIdx}
                              type="button"
                              onClick={() =>
                                navigateStorePage("all-products", cat.slug)
                              }
                              className="flex w-full items-center justify-between rounded-[6px] bg-slate-50 hover:bg-slate-100 px-2.5 py-1.5 text-left text-xs font-medium text-slate-700"
                            >
                              <span className="truncate">{sub.name[lang]}</span>
                              <ArrowRight className="h-3 w-3 text-slate-400 shrink-0" />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        navigateStorePage("all-products", cat.slug)
                      }
                      className={`w-full inline-flex items-center justify-center gap-1.5 rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-3.5 py-2.5 text-xs font-semibold text-white transition-colors duration-150`}
                    >
                      <span>
                        {lang === "bn"
                          ? "এই ক্যাটাগরির পণ্য দেখুন"
                          : "Browse category items"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Full Category-Wise Product Showcases Right Inside Categories Page */}
            <div className="space-y-8 pt-2">
              {preset.categories.map((cat) => {
                const catProducts = preset.products.filter(
                  (p) => p.categorySlug === cat.slug
                );
                if (catProducts.length === 0) return null;
                return (
                  <section
                    key={cat.id}
                    id={`cat-section-${cat.slug}`}
                    className="scroll-mt-32 rounded-[16px] border border-slate-200 bg-white p-4 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
                      <div>
                        <h3 className="text-lg sm:text-xl font-semibold text-slate-900">
                          {cat.name[lang]}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {catProducts.length}{" "}
                          {lang === "bn"
                            ? "টি পণ্য এই ক্যাটাগরিতে রয়েছে"
                            : "products in this category"}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          navigateStorePage("all-products", cat.slug)
                        }
                        className={`inline-flex items-center gap-1.5 rounded-[8px] ${preset.theme.primarySoftBg} px-3.5 py-2 text-xs font-semibold ${preset.theme.primaryText}`}
                      >
                        <span>
                          {lang === "bn"
                            ? "আলাদা ফিল্টারে খুলুন"
                            : "Open filtered view"}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div
                      className={
                        isMobile
                          ? "grid grid-cols-2 gap-2.5"
                          : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5"
                      }
                    >
                      {catProducts.map((product) =>
                        renderProductCard(product)
                      )}
                    </div>
                  </section>
                );
              })}
            </div>
          </div>
        )}

        {/* ===================================================================
         * VIEW 2: PRODUCT DETAIL VIEW (NEXAAMARTBD.COM STRUCTURE + UNSLOP CRAFT)
         * =================================================================== */}
        {viewMode === "product" &&
          activeProduct &&
          (() => {
            const activePrice = selectedVariant?.price ?? activeProduct.price;
            const activeCompare =
              selectedVariant?.compareAtPrice ?? activeProduct.compareAtPrice;
            const activeStockQty =
              selectedVariant?.stockQty ?? activeProduct.stockQty;
            const activeDiscountPct =
              activeCompare && activeCompare > activePrice
                ? Math.round(
                    ((activeCompare - activePrice) / activeCompare) * 100
                  )
                : 0;
            const activeSavings =
              activeCompare && activeCompare > activePrice
                ? activeCompare - activePrice
                : 0;
            const skuCode = `NX-${activeProduct.id.toUpperCase()}`;

            const sameCatRelated = preset.products.filter(
              (p) =>
                p.categorySlug === activeProduct.categorySlug &&
                p.id !== activeProduct.id
            );
            const fallbackRelated = preset.products.filter(
              (p) =>
                p.categorySlug !== activeProduct.categorySlug &&
                p.id !== activeProduct.id
            );
            const relatedProducts = [...sameCatRelated, ...fallbackRelated].slice(
              0,
              4
            );

            const cleanHotlineDigits = preset.hotline.replace(/[^\d+]/g, "");
            const directWhatsAppHref = `https://wa.me/8801601401607?text=${encodeURIComponent(
              `Hello ${preset.storeName.en}, I want to order: ${activeProduct.name.en} (${
                selectedVariant?.title || activeProduct.unitLabel
              }) — Price: ৳${activePrice}`
            )}`;

            return (
              <div
                className={`mx-auto max-w-7xl tabular-nums ${
                  isMobile
                    ? "px-3 pt-4 pb-20"
                    : "px-3 sm:px-6 pt-5 pb-12"
                }`}
              >
                {/* Breadcrumb */}
                <nav
                  aria-label="Breadcrumb"
                  className="mb-4 flex flex-wrap items-center gap-2 text-xs text-slate-500"
                >
                  <button
                    type="button"
                    onClick={() => navigateStorePage("home", "all")}
                    className="hover:text-slate-900 transition-colors"
                  >
                    {lang === "bn" ? "হোম" : "Home"}
                  </button>
                  <span>/</span>
                  <button
                    type="button"
                    onClick={() =>
                      navigateStorePage(
                        "all-products",
                        activeProduct.categorySlug
                      )
                    }
                    className="hover:text-slate-900 transition-colors"
                  >
                    {activeProduct.categoryName[lang]}
                  </button>
                  <span>/</span>
                  <span className="font-medium text-slate-900 truncate max-w-[220px] sm:max-w-md">
                    {activeProduct.name[lang]}
                  </span>
                </nav>

                {/* Main 2-Column Product Card */}
                <div
                  className={`grid gap-6 rounded-[16px] border border-slate-200/80 bg-white ${
                    isMobile
                      ? "grid-cols-1 p-4"
                      : "grid-cols-1 lg:grid-cols-12 lg:gap-8 p-4 sm:p-6"
                  }`}
                >
                  {/* Left: Vertical Thumbnail Strip + Hover-to-Zoom Main Image */}
                  <div className={isMobile ? "" : "lg:col-span-6"}>
                    <div
                      className={`flex gap-3 ${
                        isMobile ? "flex-col-reverse" : "flex-col-reverse sm:flex-row"
                      }`}
                    >
                      {/* Thumbnails */}
                      <div
                        className={`flex gap-2.5 ${
                          isMobile ? "flex-row" : "flex-row sm:w-20 sm:flex-col"
                        }`}
                      >
                        {activeProduct.images.slice(0, 4).map((imgUrl, idx) => {
                          const isSelectedImg = activeImageIdx === idx;
                          return (
                            <button
                              key={idx}
                              type="button"
                              onMouseEnter={() => setActiveImageIdx(idx)}
                              onClick={() => setActiveImageIdx(idx)}
                              className={`relative aspect-square shrink-0 overflow-hidden rounded-[10px] border bg-white transition-opacity duration-150 ${
                                isMobile ? "w-16" : "w-20 sm:w-full"
                              } ${
                                isSelectedImg
                                  ? `${preset.theme.primaryBorder} ring-2 ring-slate-900/10 opacity-100`
                                  : "border-slate-200 opacity-75 hover:opacity-100"
                              }`}
                            >
                              <img
                                src={imgUrl}
                                alt={`${activeProduct.name[lang]} ${idx + 1}`}
                                className="h-full w-full object-cover"
                              />
                            </button>
                          );
                        })}
                      </div>

                      {/* Main Zoomable Image Stage */}
                      <div
                        onMouseEnter={() => !isMobile && setIsZoomingImage(true)}
                        onMouseLeave={() => setIsZoomingImage(false)}
                        onMouseMove={(e) => {
                          if (isMobile) return;
                          const rect = e.currentTarget.getBoundingClientRect();
                          const x = Math.max(
                            0,
                            Math.min(
                              100,
                              ((e.clientX - rect.left) / rect.width) * 100
                            )
                          );
                          const y = Math.max(
                            0,
                            Math.min(
                              100,
                              ((e.clientY - rect.top) / rect.height) * 100
                            )
                          );
                          setZoomPos({ x, y });
                        }}
                        className="relative aspect-square flex-1 cursor-zoom-in overflow-hidden rounded-[12px] border border-slate-200/80 bg-slate-50"
                      >
                        <img
                          src={
                            activeProduct.images[activeImageIdx] ||
                            activeProduct.images[0]
                          }
                          alt={activeProduct.name[lang]}
                          style={
                            isZoomingImage && !isMobile
                              ? {
                                  transformOrigin: `${zoomPos.x}% ${zoomPos.y}%`,
                                  transform: "scale(1.9)",
                                }
                              : undefined
                          }
                          className="h-full w-full object-cover transition-transform duration-150 ease-out"
                        />

                        {activeDiscountPct > 0 && (
                          <span
                            className={`pointer-events-none absolute left-3 top-3 rounded-[6px] ${preset.theme.primaryBg} px-2.5 py-1 text-xs font-medium text-white`}
                          >
                            {lang === "bn"
                              ? `-${activeDiscountPct}% ছাড়`
                              : `-${activeDiscountPct}% off`}
                          </span>
                        )}

                        {!isMobile && !isZoomingImage && (
                          <div className="pointer-events-none absolute bottom-3 right-3 hidden sm:inline-flex items-center gap-1.5 rounded-[8px] bg-slate-950/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs">
                            <ZoomIn className="h-3.5 w-3.5" strokeWidth={1.5} />
                            <span>
                              {lang === "bn"
                                ? "মাউস রাখলে জুম হবে"
                                : "Hover to zoom"}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Product Details, Pack Selector, Direct Order & Assurances */}
                  <div className={`flex flex-col ${isMobile ? "" : "lg:col-span-6"}`}>
                    <div className="space-y-4">
                      <h1
                        className={`font-semibold leading-snug text-slate-900 ${
                          isMobile ? "text-lg" : "text-xl sm:text-2xl"
                        }`}
                      >
                        {activeProduct.name[lang]}
                      </h1>

                      {/* Status, Unit & SKU Meta Badges */}
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span className="inline-flex items-center gap-1 rounded-[6px] bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 font-medium text-emerald-800">
                          <Check className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>
                            {lang === "bn"
                              ? `স্টকে আছে (${activeStockQty} টি)`
                              : `In stock (${activeStockQty})`}
                          </span>
                        </span>

                        <span className="rounded-[6px] bg-slate-100 px-2.5 py-1 font-medium text-slate-700">
                          {lang === "bn"
                            ? `প্যাক: ${activeProduct.unitLabel}`
                            : `Unit: ${activeProduct.unitLabel}`}
                        </span>

                        <span className="rounded-[6px] bg-slate-100 px-2.5 py-1 font-mono text-[11px] text-slate-500">
                          SKU: {skuCode}
                        </span>
                      </div>

                      {/* Price & Savings Row */}
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-y border-slate-100 py-3.5">
                        <span
                          className={`font-semibold ${preset.theme.primaryText} ${
                            isMobile ? "text-2xl" : "text-2xl sm:text-3xl"
                          }`}
                        >
                          {formatTaka(activePrice)}
                        </span>

                        {activeCompare && activeCompare > activePrice && (
                          <span className="text-sm sm:text-base text-slate-400 line-through">
                            {formatTaka(activeCompare)}
                          </span>
                        )}

                        {activeDiscountPct > 0 && (
                          <span className="rounded-[6px] bg-emerald-600 px-2 py-0.5 text-xs font-medium text-white">
                            {lang === "bn"
                              ? `${activeDiscountPct}% ছাড়`
                              : `${activeDiscountPct}% off`}
                          </span>
                        )}

                        {activeSavings > 0 && (
                          <span className="text-xs font-medium text-emerald-700">
                            {lang === "bn"
                              ? `সাশ্রয়: ${formatTaka(activeSavings)}`
                              : `Save: ${formatTaka(activeSavings)}`}
                          </span>
                        )}
                      </div>

                      {/* Short Description */}
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                        {activeProduct.shortDescription[lang]}
                      </p>

                      {/* Variant / Pack Size Cards */}
                      {activeProduct.variants.length > 0 && (
                        <div className="rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-semibold text-slate-800">
                              {lang === "bn"
                                ? "প্যাক সাইজ বা ভ্যারিয়েন্ট নির্বাচন করুন"
                                : "Select size or pack option"}
                            </span>
                            {selectedVariant && (
                              <span
                                className={`rounded-[6px] ${preset.theme.primarySoftBg} px-2.5 py-0.5 text-[11px] font-medium ${preset.theme.primaryText}`}
                              >
                                {lang === "bn" ? "নির্বাচিত: " : "Selected: "}
                                {selectedVariant.title}
                              </span>
                            )}
                          </div>

                          <div
                            className={`grid gap-2 ${
                              isMobile
                                ? "grid-cols-2"
                                : "grid-cols-2 sm:grid-cols-3"
                            }`}
                          >
                            {activeProduct.variants.map((v) => {
                              const isSelected = selectedVariant?.id === v.id;
                              return (
                                <button
                                  key={v.id}
                                  type="button"
                                  onClick={() => setSelectedVariant(v)}
                                  className={`flex flex-col justify-between rounded-[10px] border px-3 py-2.5 text-left text-xs transition-colors duration-150 ${
                                    isSelected
                                      ? `${preset.theme.primaryBorder} ${preset.theme.primaryBg} text-white`
                                      : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                                  }`}
                                >
                                  <span className="font-semibold truncate">
                                    {v.title}
                                  </span>
                                  <div className="mt-1 flex items-baseline gap-1.5">
                                    <span
                                      className={`text-xs sm:text-sm font-semibold ${
                                        isSelected
                                          ? "text-white"
                                          : preset.theme.primaryText
                                      }`}
                                    >
                                      ৳ {v.price.toLocaleString()}
                                    </span>
                                    {v.compareAtPrice &&
                                      v.compareAtPrice > v.price && (
                                        <span
                                          className={`text-[10px] line-through ${
                                            isSelected
                                              ? "text-white/75"
                                              : "text-slate-400"
                                          }`}
                                        >
                                          ৳ {v.compareAtPrice.toLocaleString()}
                                        </span>
                                      )}
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Quantity Stepper + Add to Cart + Buy Now COD */}
                      <div className="space-y-2.5">
                        <div className="flex items-stretch gap-2.5">
                          <div className="inline-flex h-11 shrink-0 items-center overflow-hidden rounded-[10px] border border-slate-200 bg-slate-50">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                setDetailQty((q) => Math.max(1, q - 1))
                              }
                              className="flex h-full w-10 items-center justify-center text-slate-600 transition-colors hover:bg-slate-200/70"
                            >
                              <Minus className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                            <span className="min-w-8 text-center text-sm font-semibold text-slate-900">
                              {detailQty}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                setDetailQty((q) =>
                                  Math.min(activeStockQty || 99, q + 1)
                                )
                              }
                              className="flex h-full w-10 items-center justify-center text-slate-600 transition-colors hover:bg-slate-200/70"
                            >
                              <Plus className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => {
                              handleAddToCart(
                                activeProduct,
                                selectedVariant || activeProduct.variants[0],
                                detailQty,
                                false
                              );
                              setJustAddedDetail(true);
                              setTimeout(() => setJustAddedDetail(false), 1800);
                            }}
                            className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[10px] border ${preset.theme.primaryBorder} bg-white px-4 text-xs sm:text-sm font-semibold ${preset.theme.primaryText} transition-colors duration-150 hover:${preset.theme.primarySoftBg}`}
                          >
                            {justAddedDetail ? (
                              <Check className="h-4 w-4" strokeWidth={1.5} />
                            ) : (
                              <ShoppingCart
                                className="h-4 w-4"
                                strokeWidth={1.5}
                              />
                            )}
                            <span>
                              {justAddedDetail
                                ? lang === "bn"
                                  ? "যুক্ত হয়েছে"
                                  : "Added to cart"
                                : lang === "bn"
                                ? "কার্টে যোগ করুন"
                                : "Add to cart"}
                            </span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            handleAddToCart(
                              activeProduct,
                              selectedVariant || activeProduct.variants[0],
                              detailQty,
                              true
                            )
                          }
                          className={`inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-5 text-xs sm:text-sm font-semibold text-white transition-colors duration-150`}
                        >
                          <span>
                            {lang === "bn"
                              ? "এখনই কিনুন — ক্যাশ অন ডেলিভারি"
                              : "Buy now — Cash on delivery"}
                          </span>
                        </button>
                      </div>

                      {/* Divider: Or Order Directly */}
                      <div className="flex items-center gap-3 pt-1">
                        <span className="h-px flex-1 bg-slate-200" />
                        <span className="text-[11px] font-medium text-slate-400">
                          {lang === "bn"
                            ? "অথবা সরাসরি অর্ডার করুন"
                            : "Or order directly"}
                        </span>
                        <span className="h-px flex-1 bg-slate-200" />
                      </div>

                      {/* WhatsApp & Direct Call Cards */}
                      <div className="grid grid-cols-2 gap-2.5">
                        <a
                          href={directWhatsAppHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2.5 rounded-[12px] border border-slate-200/80 bg-white px-3 py-2.5 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-emerald-50 text-emerald-700">
                            <MessageCircle
                              className="h-4 w-4"
                              strokeWidth={1.5}
                            />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block text-xs font-semibold text-slate-900">
                              {lang === "bn" ? "হোয়াটসঅ্যাপ" : "WhatsApp"}
                            </span>
                            <span className="block truncate text-[11px] text-slate-500">
                              {lang === "bn" ? "মেসেজ করুন" : "Chat with us"}
                            </span>
                          </span>
                        </a>

                        <a
                          href={`tel:${cleanHotlineDigits}`}
                          className="flex items-center gap-2.5 rounded-[12px] border border-slate-200/80 bg-white px-3 py-2.5 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-slate-100 text-slate-700">
                            <PhoneCall className="h-4 w-4" strokeWidth={1.5} />
                          </span>
                          <span className="min-w-0 leading-tight">
                            <span className="block text-xs font-semibold text-slate-900">
                              {lang === "bn" ? "কল করুন" : "Call us"}
                            </span>
                            <span className="block truncate text-[11px] text-slate-500">
                              {preset.hotline}
                            </span>
                          </span>
                        </a>
                      </div>

                      {/* 2x2 Assurances Box */}
                      <div className="grid grid-cols-2 gap-3 rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-3.5 text-xs text-slate-700">
                        <div className="flex items-center gap-2">
                          <BadgeCheck
                            className={`h-4 w-4 shrink-0 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn"
                              ? "১০০% খাঁটি ও মানসম্মত"
                              : "100% authentic & quality"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Truck
                            className={`h-4 w-4 shrink-0 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn"
                              ? "ক্যাশ অন ডেলিভারি"
                              : "Cash on delivery"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <RotateCcw
                            className={`h-4 w-4 shrink-0 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn"
                              ? "সহজ রিটার্ন পলিসি"
                              : "Easy return policy"}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye
                            className={`h-4 w-4 shrink-0 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn"
                              ? "পণ্য দেখে বুঝে নিন"
                              : "Check before paying"}
                          </span>
                        </div>
                      </div>

                      {/* Category Footer Link */}
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span className="font-semibold text-slate-800">
                          {lang === "bn" ? "ক্যাটাগরি:" : "Category:"}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            navigateStorePage(
                              "all-products",
                              activeProduct.categorySlug
                            )
                          }
                          className={`font-medium ${preset.theme.primaryText} hover:underline`}
                        >
                          {activeProduct.categoryName[lang]}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4-Tab Product Details Panel (Description, Specs, Delivery & Returns, FAQs) */}
                <div className="mt-6 rounded-[16px] border border-slate-200/80 bg-white overflow-hidden">
                  <div className="flex gap-1 overflow-x-auto no-scrollbar border-b border-slate-200 px-3 pt-2.5">
                    {(
                      [
                        {
                          key: "description" as const,
                          bn: "পণ্যের বিবরণ",
                          en: "Product description",
                        },
                        {
                          key: "specs" as const,
                          bn: "স্পেসিফিকেশন",
                          en: "Specifications",
                        },
                        {
                          key: "delivery" as const,
                          bn: "ডেলিভারি ও রিটার্ন",
                          en: "Delivery & returns",
                        },
                        {
                          key: "faq" as const,
                          bn: "প্রশ্ন ও উত্তর",
                          en: "FAQs",
                        },
                      ] as const
                    ).map((tabItem) => {
                      const activeTab = productTab === tabItem.key;
                      return (
                        <button
                          key={tabItem.key}
                          type="button"
                          onClick={() => setProductTab(tabItem.key)}
                          className={`shrink-0 rounded-t-[8px] px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors duration-150 ${
                            activeTab
                              ? `border-b-2 ${preset.theme.primaryBorder} ${preset.theme.primarySoftBg} ${preset.theme.primaryText}`
                              : "text-slate-600 hover:text-slate-900"
                          }`}
                        >
                          {lang === "bn" ? tabItem.bn : tabItem.en}
                        </button>
                      );
                    })}
                  </div>

                  <div className="p-5 sm:p-6">
                    {productTab === "description" && (
                      <div className="space-y-4 max-w-3xl">
                        <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                          {activeProduct.description[lang]}
                        </p>
                        {activeProduct.specs.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                            {activeProduct.specs.map((sp, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between rounded-[8px] border border-slate-100 bg-slate-50/70 px-3.5 py-2 text-xs"
                              >
                                <span className="text-slate-500">
                                  {sp.label[lang]}
                                </span>
                                <span className="font-medium text-slate-900">
                                  {sp.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {productTab === "specs" && (
                      <dl className="divide-y divide-slate-100 text-xs sm:text-sm max-w-2xl">
                        {activeProduct.specs.map((sp, idx) => (
                          <div
                            key={idx}
                            className="grid grid-cols-3 gap-4 py-3"
                          >
                            <dt className="text-slate-500">
                              {sp.label[lang]}
                            </dt>
                            <dd className="col-span-2 font-medium text-slate-900">
                              {sp.value}
                            </dd>
                          </div>
                        ))}
                        <div className="grid grid-cols-3 gap-4 py-3">
                          <dt className="text-slate-500">
                            {lang === "bn" ? "প্যাক / ইউনিট" : "Pack / unit"}
                          </dt>
                          <dd className="col-span-2 font-medium text-slate-900">
                            {activeProduct.unitLabel}
                          </dd>
                        </div>
                        <div className="grid grid-cols-3 gap-4 py-3">
                          <dt className="text-slate-500">SKU</dt>
                          <dd className="col-span-2 font-mono text-xs text-slate-800">
                            {skuCode}
                          </dd>
                        </div>
                      </dl>
                    )}

                    {productTab === "delivery" && (
                      <div className="space-y-4 text-xs sm:text-sm text-slate-700">
                        <div
                          className={`grid gap-4 ${
                            isMobile
                              ? "grid-cols-1"
                              : "grid-cols-1 sm:grid-cols-3"
                          }`}
                        >
                          <div className="rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-4">
                            <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                              {lang === "bn"
                                ? "ঢাকা সিটির ভেতরে ডেলিভারি"
                                : "Inside Dhaka delivery"}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {lang === "bn"
                                ? "২৪–৪৮ ঘণ্টার মধ্যে হোম ডেলিভারি। চার্জ মাত্র ৳৬০।"
                                : "Doorstep delivery within 24–48 hours. Flat ৳60 fee."}
                            </p>
                          </div>

                          <div className="rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-4">
                            <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                              {lang === "bn"
                                ? "সারাদেশে হোম ডেলিভারি"
                                : "Nationwide courier"}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {lang === "bn"
                                ? `ঢাকার বাইরে ২–৪ দিনে ডেলিভারি (৳১২০)। ৳${preset.freeShippingThreshold.toLocaleString()}+ অর্ডারে ডেলিভারি ফ্রি।`
                                : `2–4 days nationwide (৳120). Free delivery on orders above ৳${preset.freeShippingThreshold.toLocaleString()}.`}
                            </p>
                          </div>

                          <div className="rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-4">
                            <h3 className="text-xs sm:text-sm font-semibold text-slate-900">
                              {lang === "bn"
                                ? "রিটার্ন ও এক্সচেঞ্জ পলিসি"
                                : "Inspection & returns"}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                              {lang === "bn"
                                ? "ডেলিভারি ম্যানের সামনে পণ্য চেক করে রিসিভ করুন। কোনো ত্রুটি থাকলে তাৎক্ষণিক রিটার্ন।"
                                : "Inspect your parcel on arrival before paying the courier. Instant return if damaged."}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {productTab === "faq" && (
                      <div className="space-y-3 max-w-3xl">
                        {activeProduct.faqs.length > 0 ? (
                          activeProduct.faqs.map((faq, idx) => (
                            <details
                              key={idx}
                              open={idx === 0}
                              className="group rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-4"
                            >
                              <summary className="cursor-pointer text-xs sm:text-sm font-semibold text-slate-900">
                                {faq.q[lang]}
                              </summary>
                              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                                {faq.a[lang]}
                              </p>
                            </details>
                          ))
                        ) : (
                          <details
                            open
                            className="rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-4"
                          >
                            <summary className="cursor-pointer text-xs sm:text-sm font-semibold text-slate-900">
                              {lang === "bn"
                                ? "অর্ডার করার পর কত দিনে পণ্য হাতে পাবো?"
                                : "How soon will I receive my order?"}
                            </summary>
                            <p className="mt-2 text-xs leading-relaxed text-slate-600">
                              {lang === "bn"
                                ? "ঢাকায় ২৪–৪৮ ঘণ্টায় এবং ঢাকার বাইরে ২–৪ দিনের মধ্যে ডেলিভারি সম্পন্ন হয়।"
                                : "Orders inside Dhaka arrive within 24–48 hours, and nationwide orders take 2–4 days."}
                            </p>
                          </details>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Related Products Shelf */}
                {relatedProducts.length > 0 && (
                  <section className="mt-10">
                    <h2 className="mb-4 text-lg sm:text-xl font-semibold text-slate-900">
                      {lang === "bn"
                        ? "সম্পর্কিত অন্যান্য পণ্য"
                        : "Related products"}
                    </h2>
                    <div
                      className={
                        isMobile
                          ? "grid grid-cols-2 gap-2.5"
                          : "grid grid-cols-2 sm:gap-5 md:grid-cols-4 gap-4"
                      }
                    >
                      {relatedProducts.map((relProd) =>
                        renderProductCard(relProd)
                      )}
                    </div>
                  </section>
                )}
              </div>
            );
          })()}

        {/* ===================================================================
         * VIEW 3: CHECKOUT PAGE (NEXAAMARTBD.COM STRUCTURE + UNSLOP CRAFT)
         * =================================================================== */}
        {viewMode === "checkout" && (
          <div
            className={`mx-auto max-w-7xl tabular-nums ${
              isMobile ? "px-3 py-5" : "px-3 sm:px-6 py-8"
            }`}
          >
            {cart.length === 0 ? (
              <div className="mx-auto max-w-md rounded-[16px] border border-slate-200/80 bg-white p-8 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-[12px] bg-slate-100 text-slate-600">
                  <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
                </div>
                <div className="space-y-1">
                  <h1 className="text-lg font-semibold text-slate-900">
                    {lang === "bn"
                      ? "আপনার কার্টে কোনো পণ্য নেই"
                      : "Your cart is empty"}
                  </h1>
                  <p className="text-xs text-slate-500">
                    {lang === "bn"
                      ? "চেকআউট করার আগে অন্তত একটি পণ্য কার্টে যুক্ত করুন"
                      : "Add at least one product to your cart before checkout"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigateStorePage("all-products", "all")}
                  className={`inline-flex items-center gap-2 rounded-[10px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-5 py-2.5 text-xs sm:text-sm font-medium text-white transition-colors duration-150`}
                >
                  <span>
                    {lang === "bn" ? "সকল পণ্য দেখুন" : "Browse products"}
                  </span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h1
                    className={`font-semibold text-slate-900 ${
                      isMobile ? "text-xl" : "text-2xl"
                    }`}
                  >
                    {lang === "bn" ? "অর্ডার চেকআউট" : "Order checkout"}
                  </h1>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {lang === "bn"
                      ? "নিচের ফর্মে আপনার নাম, মোবাইল নম্বর এবং ডেলিভারি ঠিকানা দিয়ে পেমেন্ট পদ্ধতি নির্বাচন করুন"
                      : "Enter your name, mobile number, and delivery address below and choose your payment method"}
                  </p>
                </div>

                <form
                  onSubmit={handlePlaceOrder}
                  className={`grid gap-6 ${
                    isMobile
                      ? "grid-cols-1"
                      : "grid-cols-1 lg:grid-cols-12 lg:gap-8 items-start"
                  }`}
                >
                  {/* LEFT COLUMN: DELIVERY INFORMATION & PAYMENT METHOD */}
                  <div
                    className={`space-y-6 rounded-[16px] border border-slate-200/80 bg-white ${
                      isMobile ? "p-4" : "p-5 sm:p-6 lg:col-span-7"
                    }`}
                  >
                    <h2 className="text-base font-semibold text-slate-900">
                      {lang === "bn" ? "ডেলিভারি তথ্য" : "Delivery information"}
                    </h2>

                    {/* Name & Mobile Row */}
                    <div
                      className={`grid gap-4 ${
                        isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                      }`}
                    >
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          {lang === "bn" ? "আপনার পূর্ণ নাম" : "Your full name"}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={customerName}
                          onChange={(e) => setCustomerName(e.target.value)}
                          placeholder={
                            lang === "bn"
                              ? "যেমন: মো: তৌহিদুল ইসলাম"
                              : "e.g. Md. Towhidul Islam"
                          }
                          className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          {lang === "bn"
                            ? "মোবাইল নম্বর (বাংলাদেশ)"
                            : "Mobile number (BD)"}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="017XXXXXXXX"
                          className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Delivery Zone & Area/Thana Row */}
                    <div
                      className={`grid gap-4 ${
                        isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                      }`}
                    >
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          {lang === "bn"
                            ? "ডেলিভারি জোন নির্বাচন করুন"
                            : "Select delivery zone"}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <select
                          required
                          value={selectedZoneId}
                          onChange={(e) => setSelectedZoneId(e.target.value)}
                          className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                        >
                          {DELIVERY_ZONES.map((z) => (
                            <option key={z.id} value={z.id}>
                              {z.name[lang]} —{" "}
                              {isFreeShipping
                                ? lang === "bn"
                                  ? "ফ্রি"
                                  : "Free"
                                : formatTaka(z.fee)}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          {lang === "bn"
                            ? "এলাকা / থানা / জেলা"
                            : "Area / Thana / District"}{" "}
                          <span className="text-rose-600">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={customerArea}
                          onChange={(e) => setCustomerArea(e.target.value)}
                          placeholder={
                            lang === "bn"
                              ? "যেমন: ধানমন্ডি, ঢাকা"
                              : "e.g. Dhanmondi, Dhaka"
                          }
                          className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Detailed Delivery Address */}
                    <div>
                      <label className="block text-xs font-medium text-slate-700">
                        {lang === "bn"
                          ? "বিস্তারিত ডেলিভারি ঠিকানা"
                          : "Detailed delivery address"}{" "}
                        <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={customerAddress}
                        onChange={(e) => setCustomerAddress(e.target.value)}
                        placeholder={
                          lang === "bn"
                            ? "বাসা/হোল্ডিং নম্বর, রোড নম্বর, ব্লক, ল্যান্ডমার্ক..."
                            : "House/holding no, road no, block, landmark..."
                        }
                        className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                      />
                    </div>

                    {/* Optional Email & Order Notes */}
                    <div
                      className={`grid gap-4 ${
                        isMobile ? "grid-cols-1" : "grid-cols-1 sm:grid-cols-2"
                      }`}
                    >
                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          {lang === "bn"
                            ? "ইমেইল (ঐচ্ছিক — কনফার্মেশন মেইলের জন্য)"
                            : "Email (optional — order confirmation)"}
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700">
                          {lang === "bn"
                            ? "অর্ডার নোট (ঐচ্ছিক)"
                            : "Order notes (optional)"}
                        </label>
                        <input
                          type="text"
                          value={orderNotes}
                          onChange={(e) => setOrderNotes(e.target.value)}
                          placeholder={
                            lang === "bn"
                              ? "ডেলিভারি সংক্রান্ত বিশেষ নির্দেশনা..."
                              : "Special delivery instructions..."
                          }
                          className="mt-1.5 w-full rounded-[10px] border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-slate-600 focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Payment Method Selection */}
                    <div className="space-y-3 pt-1">
                      <p className="text-xs font-semibold text-slate-800">
                        {lang === "bn"
                          ? "পেমেন্ট পদ্ধতি নির্বাচন করুন"
                          : "Select payment method"}
                      </p>

                      {/* Option 1: Cash on Delivery */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("COD")}
                        className={`flex w-full items-start gap-3 rounded-[12px] border p-4 text-left transition-colors duration-150 ${
                          paymentMethod === "COD"
                            ? `${preset.theme.primaryBorder} ${preset.theme.primarySoftBg}`
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <CheckCircle2
                          strokeWidth={1.5}
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            paymentMethod === "COD"
                              ? preset.theme.primaryText
                              : "text-slate-300"
                          }`}
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-slate-900">
                            {lang === "bn"
                              ? "ক্যাশ অন ডেলিভারি (Cash on Delivery)"
                              : "Cash on Delivery (COD)"}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600">
                            {lang === "bn"
                              ? "পণ্য হাতে বুঝে পেয়ে ডেলিভারি ম্যানের কাছে নগদ টাকা পরিশোধ করুন"
                              : "Pay in cash to the delivery agent upon receiving your products"}
                          </p>
                        </div>
                      </button>

                      {/* Option 2: Online Payment (SSLCommerz) */}
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("SSLCOMMERZ")}
                        className={`flex w-full items-start gap-3 rounded-[12px] border p-4 text-left transition-colors duration-150 ${
                          paymentMethod === "SSLCOMMERZ"
                            ? `${preset.theme.primaryBorder} ${preset.theme.primarySoftBg}`
                            : "border-slate-200 bg-white hover:border-slate-300"
                        }`}
                      >
                        <CheckCircle2
                          strokeWidth={1.5}
                          className={`mt-0.5 h-5 w-5 shrink-0 ${
                            paymentMethod === "SSLCOMMERZ"
                              ? preset.theme.primaryText
                              : "text-slate-300"
                          }`}
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-slate-900">
                              {lang === "bn"
                                ? "অনলাইন পেমেন্ট (SSLCommerz সিকিউর গেটওয়ে)"
                                : "Online Payment (SSLCommerz Secure Gateway)"}
                            </p>
                            <span className="inline-flex items-center gap-1 rounded-[6px] bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                              <Percent className="h-3 w-3" strokeWidth={1.5} />
                              <span>
                                {lang === "bn"
                                  ? "৫% অনলাইন ছাড়"
                                  : "5% online off"}
                              </span>
                            </span>
                          </div>

                          <p className="text-xs text-slate-600">
                            {lang === "bn"
                              ? `SSLCommerz-এর নিরাপদ পেজে পেমেন্ট সম্পন্ন করুন — অনলাইনে পেমেন্টে ${formatTaka(
                                  potentialOnlineSavings
                                )} সাশ্রয়`
                              : `Complete payment on SSLCommerz and save ${formatTaka(
                                  potentialOnlineSavings
                                )} instantly`}
                          </p>

                          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                            <span className="text-[11px] text-slate-500">
                              {lang === "bn"
                                ? "গৃহীত মাধ্যম:"
                                : "Accepted methods:"}
                            </span>
                            {[
                              "bKash",
                              "Nagad",
                              "Rocket",
                              "Upay",
                              "Visa / Mastercard",
                              "Internet Banking",
                            ].map((method) => (
                              <span
                                key={method}
                                className="rounded-[6px] border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700"
                              >
                                {method}
                              </span>
                            ))}
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: ORDER SUMMARY & COUPON ENGINE */}
                  <div
                    className={
                      isMobile ? "" : "lg:col-span-5 lg:sticky lg:top-28"
                    }
                  >
                    <div
                      className={`rounded-[16px] border border-slate-200/80 bg-white space-y-5 ${
                        isMobile ? "p-4" : "p-5 sm:p-6"
                      }`}
                    >
                      <h2 className="text-base font-semibold text-slate-900">
                        {lang === "bn" ? "অর্ডার সামারি" : "Order summary"}
                      </h2>

                      {/* Line Items */}
                      <div className="divide-y divide-slate-100 text-xs max-h-64 overflow-y-auto pr-1">
                        {cart.map((item) => (
                          <div
                            key={`${item.product.id}-${item.variant.id}`}
                            className="flex items-center justify-between gap-3 py-2.5"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name[lang]}
                                className="h-11 w-11 rounded-[8px] object-cover border border-slate-200 shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-semibold text-slate-900 truncate">
                                  {item.product.name[lang]} × {item.quantity}
                                </p>
                                <p className="text-slate-500 truncate">
                                  {item.variant.title}
                                </p>
                              </div>
                            </div>
                            <span className="font-semibold text-slate-900 shrink-0">
                              {formatTaka(item.variant.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Coupon Input Box */}
                      <div className="rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-3.5 space-y-2">
                        <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                          <Tag
                            className={`h-3.5 w-3.5 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn"
                              ? "কুপন বা ডিসকাউন্ট কোড আছে?"
                              : "Have a coupon or discount code?"}
                          </span>
                        </label>

                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            value={couponInput}
                            onChange={(e) =>
                              setCouponInput(e.target.value.toUpperCase())
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault();
                                handleApplyCoupon();
                              }
                            }}
                            placeholder={
                              lang === "bn"
                                ? "কুপন কোড লিখুন (WELCOME10)"
                                : "Enter code (e.g. WELCOME10)"
                            }
                            className="w-full rounded-[8px] border border-slate-300 bg-white px-3 py-2 font-mono text-xs font-medium uppercase text-slate-900 focus:border-slate-600 focus:outline-none"
                          />

                          {appliedCoupon ? (
                            <button
                              type="button"
                              onClick={handleRemoveCoupon}
                              className="inline-flex shrink-0 items-center gap-1 rounded-[8px] border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
                            >
                              <Trash2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                              <span>{lang === "bn" ? "সরান" : "Remove"}</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={handleApplyCoupon}
                              className={`shrink-0 rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-4 py-2 text-xs font-medium text-white transition-colors duration-150`}
                            >
                              {lang === "bn" ? "এপ্লাই করুন" : "Apply"}
                            </button>
                          )}
                        </div>

                        {couponFeedback && (
                          <p
                            className={`text-[11px] font-medium ${
                              couponFeedback.type === "ok"
                                ? "text-emerald-700"
                                : "text-rose-600"
                            }`}
                          >
                            {couponFeedback.text}
                          </p>
                        )}
                      </div>

                      {/* Online Payment Savings Switch Nudge (when COD is active) */}
                      {paymentMethod === "COD" && potentialOnlineSavings > 0 && (
                        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-slate-200 bg-slate-50 p-3 text-xs">
                          <span className="font-medium text-slate-800">
                            {lang === "bn"
                              ? `অনলাইন পেমেন্টে আরও ${formatTaka(
                                  potentialOnlineSavings
                                )} সাশ্রয়`
                              : `Save an extra ${formatTaka(
                                  potentialOnlineSavings
                                )} paying online`}
                          </span>
                          <button
                            type="button"
                            onClick={() => setPaymentMethod("SSLCOMMERZ")}
                            className={`rounded-[6px] ${preset.theme.primaryBg} px-2.5 py-1 text-[11px] font-medium text-white`}
                          >
                            {lang === "bn"
                              ? "অনলাইন পেমেন্ট নিন"
                              : "Switch to online"}
                          </button>
                        </div>
                      )}

                      {/* Totals Breakdown */}
                      <div className="space-y-2 border-t border-slate-200 pt-4 text-xs sm:text-sm">
                        <div className="flex justify-between text-slate-600">
                          <span>{lang === "bn" ? "সাব-টোটাল" : "Subtotal"}</span>
                          <span className="font-medium text-slate-900">
                            {formatTaka(subtotal)}
                          </span>
                        </div>

                        {discountAmount > 0 && (
                          <div className="flex justify-between text-emerald-700">
                            <span>
                              {lang === "bn"
                                ? `কুপন ডিসকাউন্ট (${appliedCoupon})`
                                : `Coupon discount (${appliedCoupon})`}
                            </span>
                            <span className="font-semibold">
                              - {formatTaka(discountAmount)}
                            </span>
                          </div>
                        )}

                        {onlineDiscountAmount > 0 && (
                          <div className="flex justify-between text-emerald-700">
                            <span>
                              {lang === "bn"
                                ? "অনলাইন পেমেন্ট ছাড় (SSLCommerz)"
                                : "Online payment discount (5%)"}
                            </span>
                            <span className="font-semibold">
                              - {formatTaka(onlineDiscountAmount)}
                            </span>
                          </div>
                        )}

                        <div className="flex justify-between text-slate-600">
                          <span>
                            {lang === "bn" ? "ডেলিভারি চার্জ" : "Delivery fee"}
                          </span>
                          <span className="font-medium text-slate-900">
                            {shippingFee === 0
                              ? lang === "bn"
                                ? "ফ্রি"
                                : "Free"
                              : formatTaka(shippingFee)}
                          </span>
                        </div>

                        <div className="flex justify-between border-t border-slate-200 pt-3 text-base sm:text-lg font-semibold text-slate-900">
                          <span>
                            {lang === "bn"
                              ? "সর্বমোট পরিশোধযোগ্য"
                              : "Grand total payable"}
                          </span>
                          <span className={preset.theme.primaryText}>
                            {formatTaka(grandTotal)}
                          </span>
                        </div>
                      </div>

                      {/* Primary Order Submit CTA */}
                      <button
                        type="submit"
                        className={`w-full rounded-[10px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-6 py-3.5 text-sm sm:text-base font-semibold text-white transition-colors duration-150`}
                      >
                        {paymentMethod === "SSLCOMMERZ"
                          ? lang === "bn"
                            ? "অনলাইনে পেমেন্ট করতে এগিয়ে যান"
                            : "Proceed to online payment"
                          : lang === "bn"
                          ? "অর্ডার কনফার্ম করুন"
                          : "Confirm order"}
                      </button>

                      {/* Reassurance Footer */}
                      <div className="flex items-center justify-center gap-4 pt-1 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <ShieldCheck
                            className={`h-3.5 w-3.5 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn"
                              ? "নিরাপদ চেকআউট"
                              : "Secure checkout"}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Truck
                            className={`h-3.5 w-3.5 ${preset.theme.primaryText}`}
                            strokeWidth={1.5}
                          />
                          <span>
                            {lang === "bn" ? "দ্রুত ডেলিভারি" : "Fast delivery"}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </form>
              </>
            )}
          </div>
        )}

        {/* ===================================================================
         * VIEW 4: ORDER CONFIRMATION & LIVE 5-STAGE ORDER TRACKING
         * =================================================================== */}
        {viewMode === "order-success" && placedOrder && (
          <div className="mx-auto max-w-4xl px-3 sm:px-6 py-8 tabular-nums">
            <div className="rounded-[16px] border border-slate-200/80 bg-white p-5 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
                  </div>
                  <div>
                    <span className="rounded-[6px] bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800">
                      {lang === "bn"
                        ? "অর্ডার সফলভাবে গৃহীত হয়েছে"
                        : "Order confirmed"}
                    </span>
                    <h2 className="text-lg sm:text-xl font-semibold text-slate-900 mt-1">
                      Order #{placedOrder.orderNumber}
                    </h2>
                  </div>
                </div>

                <div className="text-right">
                  <span className="block text-[11px] text-slate-500">
                    {placedOrder.paymentMethod === "SSLCOMMERZ"
                      ? "SSLCommerz Online"
                      : "Cash on Delivery"}
                  </span>
                  <span
                    className={`text-lg sm:text-xl font-semibold ${preset.theme.primaryText}`}
                  >
                    {formatTaka(placedOrder.grandTotal)}
                  </span>
                </div>
              </div>

              {/* Delivery Recipient Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-[12px] border border-slate-200/80 bg-slate-50/70 p-4 text-xs">
                <div>
                  <span className="text-slate-500 block">
                    {lang === "bn" ? "গ্রাহকের নাম" : "Recipient"}
                  </span>
                  <span className="font-semibold text-slate-900 mt-0.5 block">
                    {placedOrder.customerName} ({placedOrder.customerPhone})
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">
                    {lang === "bn" ? "ডেলিভারি জোন" : "Delivery zone"}
                  </span>
                  <span className="font-semibold text-slate-900 mt-0.5 block">
                    {placedOrder.deliveryZoneName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 block">
                    {lang === "bn" ? "ডেলিভারি ঠিকানা" : "Address"}
                  </span>
                  <span className="font-semibold text-slate-900 mt-0.5 block">
                    {placedOrder.customerAddress}
                  </span>
                </div>
              </div>

              {/* 5-Stage Tracking Pipeline */}
              <div>
                <h3 className="text-xs font-semibold text-slate-700 mb-3 flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-500" strokeWidth={1.5} />
                  <span>
                    {lang === "bn"
                      ? "অর্ডার ট্র্যাকিং স্ট্যাটাস (৫ ধাপ)"
                      : "5-stage order tracking"}
                  </span>
                </h3>
                <div
                  className={`grid gap-2 ${
                    isMobile ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-5"
                  }`}
                >
                  {[
                    {
                      stage: "1. Placed",
                      label: lang === "bn" ? "অর্ডার গৃহীত" : "Order placed",
                      done: true,
                    },
                    {
                      stage: "2. Confirmed",
                      label:
                        lang === "bn" ? "স্টক রিজার্ভড" : "Stock reserved",
                      done: true,
                    },
                    {
                      stage: "3. Packaging",
                      label:
                        lang === "bn" ? "প্যাকেজিং চলছে" : "In packaging",
                      done: false,
                    },
                    {
                      stage: "4. Shipped",
                      label:
                        lang === "bn" ? "কুরিয়ারে পাঠানো" : "Shipped",
                      done: false,
                    },
                    {
                      stage: "5. Delivered",
                      label: lang === "bn" ? "ডেলিভারি সম্পন্ন" : "Delivered",
                      done: false,
                    },
                  ].map((st) => (
                    <div
                      key={st.stage}
                      className={`rounded-[8px] border p-2.5 text-center ${
                        st.done
                          ? "border-emerald-300 bg-emerald-50/70 text-emerald-900"
                          : "border-slate-200 bg-slate-50 text-slate-400"
                      }`}
                    >
                      <div className="text-[10px] font-medium">{st.stage}</div>
                      <div className="text-xs font-semibold mt-0.5">
                        {st.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <p className="text-xs sm:text-sm text-slate-600">
                  {lang === "bn"
                    ? "আপনার অর্ডারটি নিশ্চিত করা হয়েছে। ডিসপ্যাচের আগে কাস্টমার কেয়ার টিম কনফার্মেশন কল করবে।"
                    : "Your order is confirmed. Our dispatch desk will notify you before shipping."}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => navigateStorePage("all-products", "all")}
                    className={`rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-4 py-2.5 text-xs font-medium text-white transition-colors duration-150`}
                  >
                    {lang === "bn" ? "আরও পণ্য দেখুন" : "Continue shopping"}
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateStorePage("home", "all")}
                    className="rounded-[8px] border border-slate-200 bg-slate-50 hover:bg-slate-100 px-3.5 py-2.5 text-xs font-medium text-slate-800 transition-colors duration-150"
                  >
                    {lang === "bn" ? "হোম পেজে ফিরুন" : "Back to home"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================================================================
         * STOREFRONT FOOTER
         * =================================================================== */}
        <footer
          className={`mt-8 border-t border-slate-200 bg-slate-900 text-slate-300 ${
            isMobile ? "pb-4" : "pb-16 lg:pb-0"
          }`}
        >
          <div
            className={`mx-auto grid max-w-7xl ${
              isMobile
                ? "grid-cols-1 gap-5 px-4 py-7"
                : "gap-6 px-5 py-10 grid-cols-1 md:grid-cols-4"
            }`}
          >
            <div>
              <div className="flex items-center gap-2.5">
                <img
                  src="/banijjo-favicon.png"
                  alt={preset.storeName[lang]}
                  className="h-8 w-8 rounded-[6px] bg-white p-0.5 object-contain"
                />
                <h3 className="text-sm font-semibold text-white">
                  {preset.storeName[lang]}
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {preset.tagline[lang]}
              </p>
              <p className="mt-2 text-xs text-slate-400 tabular-nums">
                {preset.hotline}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">
                {lang === "bn" ? "ক্যাটাগরি সমূহ" : "Categories"}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                {preset.categories.map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() =>
                        navigateStorePage("all-products", c.slug)
                      }
                      className="hover:text-white text-left"
                    >
                      {c.name[lang]}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">
                {lang === "bn" ? "গুরুত্বপূর্ণ লিংক" : "Store links"}
              </h4>
              <ul className="mt-2.5 space-y-1.5 text-xs">
                <li>
                  <button
                    type="button"
                    onClick={() => navigateStorePage("home", "all")}
                    className="hover:text-white"
                  >
                    {lang === "bn" ? "হোম পেজ" : "Home"}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateStorePage("all-products", "all")}
                    className="hover:text-white"
                  >
                    {lang === "bn" ? "সকল পণ্য (সেগমেন্ট অনুযায়ী)" : "All products"}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigateStorePage("categories", "all")}
                    className="hover:text-white"
                  >
                    {lang === "bn"
                      ? "সকল ক্যাটাগরি পেজ"
                      : "All categories"}
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setViewMode("checkout")}
                    className="hover:text-white"
                  >
                    {lang === "bn" ? "চেকআউট" : "Checkout"}
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-white">
                {lang === "bn" ? "ক্যাশ অন ডেলিভারি" : "Cash on delivery"}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">
                {lang === "bn"
                  ? "সারাদেশে হোম ডেলিভারি। পণ্য হাতে বুঝে পেয়ে ডেলিভারি ম্যানের কাছে মূল্য পরিশোধ করুন।"
                  : "Nationwide doorstep delivery. Inspect your order and pay Cash on Delivery."}
              </p>
            </div>
          </div>

          <div className="border-t border-slate-800 py-4 px-5 text-[11px] text-slate-400">
            <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2">
              <span>
                © {new Date().getFullYear()} {preset.storeName[lang]}. All
                rights reserved.
              </span>
              <Link
                href="/live-store/"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Powered by Banijjo Studio · NexteraX Digital
              </Link>
            </div>
          </div>
        </footer>
          </div>
          {/* END SCROLLABLE STOREFRONT SCREEN BODY */}

          {/* =================================================================
           * MOBILE BOTTOM APP BAR (PINNED INSIDE PHONE IN MOBILE MODE,
           * OR FIXED ON REAL MOBILE DEVICES IN DESKTOP MODE)
           * ================================================================= */}
          <div
            className={
              isMobile
                ? "shrink-0 flex items-center justify-around border-t border-slate-200 bg-white pt-2 pb-1 px-2 tabular-nums z-30"
                : "fixed bottom-0 inset-x-0 flex lg:hidden z-40 items-center justify-around border-t border-slate-200 bg-white/95 backdrop-blur-md py-2 px-2 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] tabular-nums"
            }
          >
            <button
              type="button"
              onClick={() => navigateStorePage("home", "all")}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
                viewMode === "home" && !mobileMenuOpen
                  ? preset.theme.primaryText
                  : "text-slate-600"
              }`}
            >
              <Home className="h-4 w-4" />
              <span>{lang === "bn" ? "হোম" : "Home"}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateStorePage("all-products", "all")}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
                viewMode === "all-products"
                  ? preset.theme.primaryText
                  : "text-slate-600"
              }`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>{lang === "bn" ? "সকল পণ্য" : "Products"}</span>
            </button>

            <button
              type="button"
              onClick={() => navigateStorePage("categories", "all")}
              className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
                viewMode === "categories"
                  ? preset.theme.primaryText
                  : "text-slate-600"
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
              <span>{lang === "bn" ? "ক্যাটাগরি" : "Categories"}</span>
            </button>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              className="relative flex flex-col items-center gap-0.5 text-[10px] font-semibold text-slate-600"
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="absolute -top-1 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-400 px-1 text-[9px] font-semibold text-slate-950">
                {totalCartItems}
              </span>
              <span>{lang === "bn" ? "কার্ট" : "Cart"}</span>
            </button>
          </div>

          {/* Smartphone Bottom Home Indicator Pill */}
          {isMobile && (
            <div className="shrink-0 bg-white pb-1.5 pt-0.5 flex justify-center select-none">
              <span className="h-1 w-28 rounded-full bg-slate-900/20" />
            </div>
          )}

          {/* =================================================================
           * SLIDE-OUT CART DRAWER (CONTAINED INSIDE PHONE WHEN isMobile)
           * ================================================================= */}
          {cartDrawerOpen && (
            <div
              className={`${
                isMobile ? "absolute" : "fixed"
              } inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs tabular-nums`}
            >
              <div className="flex h-full w-full max-w-md flex-col justify-between bg-white shadow-2xl">
                <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag
                      className={`h-5 w-5 ${preset.theme.primaryText}`}
                    />
                    <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                      {lang === "bn" ? "আপনার শপিং কার্ট" : "Shopping cart"} (
                      {totalCartItems})
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCartDrawerOpen(false)}
                    className="rounded-[8px] bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="bg-emerald-50 px-4 sm:px-5 py-2.5 border-b border-emerald-100 text-xs font-medium text-emerald-900">
                  {isFreeShipping ? (
                    <span className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span>
                        {lang === "bn"
                          ? "আপনার অর্ডারে ফ্রি ডেলিভারি প্রযোজ্য হয়েছে"
                          : "Free shipping applied to your order"}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5">
                      <Truck className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span>
                        {lang === "bn"
                          ? `আর ৳${(
                              preset.freeShippingThreshold - subtotal
                            ).toLocaleString()} যোগ করলে ডেলিভারি ফ্রি`
                          : `Add ৳${(
                              preset.freeShippingThreshold - subtotal
                            ).toLocaleString()} more for free shipping`}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex-1 overflow-y-auto p-4 sm:p-5 divide-y divide-slate-100">
                  {cart.length === 0 ? (
                    <div className="py-16 text-center text-sm text-slate-500">
                      {lang === "bn"
                        ? "আপনার কার্টে কোনো পণ্য নেই"
                        : "Your cart is currently empty"}
                    </div>
                  ) : (
                    cart.map((item) => (
                      <div
                        key={`${item.product.id}-${item.variant.id}`}
                        className="flex items-center justify-between gap-2.5 py-3"
                      >
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name[lang]}
                          className="h-12 w-12 sm:h-14 sm:w-14 rounded-[8px] object-cover border border-slate-200 shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-slate-900 line-clamp-1">
                            {item.product.name[lang]}
                          </h4>
                          <p className="text-[11px] text-slate-500 truncate">
                            {item.variant.title}
                          </p>
                          <p
                            className={`text-xs font-semibold mt-0.5 ${preset.theme.primaryText}`}
                          >
                            ৳
                            {(
                              item.variant.price * item.quantity
                            ).toLocaleString()}
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateCartQty(
                                item.product.id,
                                item.variant.id,
                                -1
                              )
                            }
                            className="rounded-[6px] border border-slate-200 p-1 hover:bg-slate-100"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-5 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              handleUpdateCartQty(
                                item.product.id,
                                item.variant.id,
                                1
                              )
                            }
                            className="rounded-[6px] border border-slate-200 p-1 hover:bg-slate-100"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="border-t border-slate-200 p-4 sm:p-5 space-y-3 bg-slate-50">
                  <div className="flex items-center justify-between text-sm font-semibold text-slate-900">
                    <span>{lang === "bn" ? "সাবটোটাল:" : "Subtotal:"}</span>
                    <span>৳{subtotal.toLocaleString()}</span>
                  </div>
                  <button
                    type="button"
                    disabled={cart.length === 0}
                    onClick={() => {
                      setCartDrawerOpen(false);
                      setViewMode("checkout");
                      scrollStoreToTop();
                    }}
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-[8px] ${preset.theme.primaryBg} ${preset.theme.primaryHoverBg} px-4 py-3 text-xs sm:text-sm font-semibold text-white transition-colors duration-150 disabled:opacity-50`}
                  >
                    <Zap className="h-4 w-4 text-amber-300 shrink-0" />
                    <span>
                      {lang === "bn"
                        ? "১-স্টেপ ক্যাশ অন ডেলিভারি চেকআউট"
                        : "Proceed to 1-step COD checkout"}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT-EDGE FLOATING MINI-CART WIDGET (DESKTOP MODE ONLY) */}
      {!isMobile && (
        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          aria-label="Open shopping cart"
          className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col overflow-hidden rounded-l-[12px] border border-r-0 border-slate-200 shadow-lg cursor-pointer transition-transform hover:-translate-x-0.5 tabular-nums"
        >
          <div
            className={`${preset.theme.primaryBg} px-3 py-2.5 text-white flex flex-col items-center gap-1`}
          >
            <div className="relative">
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -top-1.5 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-slate-950 px-1 text-[9px] font-bold text-white">
                {totalCartItems}
              </span>
            </div>
            <span className="text-[11px] font-semibold whitespace-nowrap">
              {totalCartItems} {lang === "bn" ? "পণ্য" : "Items"}
            </span>
          </div>
          <div className="bg-white px-3 py-2 text-center text-xs font-bold text-slate-900">
            ৳{subtotal.toLocaleString()}
          </div>
        </button>
      )}
    </div>
  );
}

export default LiveStorefrontExperience;
