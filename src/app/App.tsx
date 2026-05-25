import { useState, useRef, useEffect } from "react";
import {
  Search,
  MapPin,
  Bell,
  ShoppingCart,
  Home,
  Grid3X3,
  ClipboardList,
  User,
  ChevronRight,
  Plus,
  Minus,
  Trash2,
  Star,
  Clock,
  Tag,
  ChevronLeft,
  Heart,
  Check,
  Truck,
  Package,
  CreditCard,
  Smartphone,
  X,
  Navigation2,
  ChefHat,
  Pill,
  Droplets,
  Sparkles,
  Apple,
  Coffee,
  ArrowRight,
  Gift,
  Briefcase,
  MapPinHouse,
} from "lucide-react";
import img1 from "../assets/products/strawberry.jpg";
import img from "../assets/products/pizza.jpg";
import img2 from "../assets/products/milk.jpg";
import img3 from "../assets/products/fairy.jpg";
import img4 from "../assets/products/coffee.jpg";
import img5 from "../assets/products/yogurt.jpg";
import img6 from "../assets/products/avocado.jpg";
import img7 from "../assets/products/rolls.jpg";
import img8 from "../assets/products/banana.jpg";
import img9 from "../assets/products/chocolate.jpg";
import img10 from "../assets/products/pasta.jpg";
import img11 from "../assets/products/fon.jpg";

type Screen =
  | "home"
  | "catalog"
  | "product"
  | "cart"
  | "checkout"
  | "tracking"
  | "profile";

interface Product {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  weight: string;
  rating: number;
  image: string;
  category: string;
  deliveryMin: number;
  badge?: string;
  inStock: boolean;
}

interface CartItem extends Product {
  qty: number;
}

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Клубника 500г",
    price: 299,
    oldPrice: 399,
    weight: "500 г",
    rating: 4.8,
    image: img1,
    category: "fruits",
    deliveryMin: 20,
    badge: "Хит",
    inStock: true,
  },
  {
    id: 2,
    name: "Авокадо спелое",
    price: 179,
    weight: "1 шт",
    rating: 4.7,
    image: img6,
    category: "fruits",
    deliveryMin: 15,
    inStock: true,
  },
  {
    id: 3,
    name: "Молоко Простоквашино 3.2%",
    price: 89,
    oldPrice: 99,
    weight: "1 л",
    rating: 4.9,
    image: img2,
    category: "dairy",
    deliveryMin: 15,
    badge: "−10%",
    inStock: true,
  },
  {
    id: 4,
    name: "Греческий йогурт",
    price: 129,
    weight: "250 г",
    rating: 4.6,
    image: img5,
    category: "dairy",
    deliveryMin: 20,
    inStock: true,
  },
  {
    id: 5,
    name: "Пицца Маргарита",
    price: 549,
    oldPrice: 649,
    weight: "450 г",
    rating: 4.8,
    image: img,
    category: "ready",
    deliveryMin: 25,
    badge: "Горячее",
    inStock: true,
  },
  {
    id: 6,
    name: "Роллы Филадельфия",
    price: 489,
    weight: "280 г",
    rating: 4.9,
    image: img7,
    category: "ready",
    deliveryMin: 30,
    inStock: true,
  },
  {
    id: 8,
    name: "Fairy средство для посуды",
    price: 159,
    oldPrice: 199,
    weight: "500 мл",
    rating: 4.5,
    image: img3,
    category: "household",
    deliveryMin: 15,
    badge: "−20%",
    inStock: true,
  },
  {
    id: 9,
    name: "Бананы спелые",
    price: 99,
    weight: "1 кг",
    rating: 4.6,
    image: img8,
    category: "fruits",
    deliveryMin: 15,
    inStock: true,
  },
  {
    id: 10,
    name: "Кофе Nescafé Gold",
    price: 399,
    oldPrice: 459,
    weight: "190 г",
    rating: 4.8,
    image: img4,
    category: "drinks",
    deliveryMin: 15,
    badge: "Хит",
    inStock: true,
  },
  {
    id: 11,
    name: "Шоколад Lindt 70%",
    price: 289,
    weight: "100 г",
    rating: 4.9,
    image: img9,
    category: "sweets",
    deliveryMin: 20,
    inStock: true,
  },
  {
    id: 12,
    name: "Паста Barilla Spaghetti",
    price: 119,
    weight: "500 г",
    rating: 4.7,
    image: img10,
    category: "grocery",
    deliveryMin: 15,
    inStock: true,
  },
];

const CATEGORIES = [
  { id: "all", label: "Все", icon: Grid3X3 },
  { id: "fruits", label: "Фрукты", icon: Apple },
  { id: "dairy", label: "Молочное", icon: Droplets },
  { id: "ready", label: "Готовая еда", icon: ChefHat },
  { id: "drinks", label: "Напитки", icon: Coffee },
  { id: "sweets", label: "Сладости", icon: Gift },
  { id: "household", label: "Бытовая химия", icon: Sparkles },
  { id: "pharmacy", label: "Аптека", icon: Pill },
];

const NAV_ITEMS = [
  { id: "home", label: "Главная", icon: Home },
  { id: "catalog", label: "Каталог", icon: Grid3X3 },
  { id: "cart", label: "Корзина", icon: ShoppingCart },
  { id: "orders", label: "Заказы", icon: ClipboardList },
  { id: "profile", label: "Профиль", icon: User },
];

const ORDER_HISTORY = [
  {
    id: "#1842",
    date: "20 мая",
    total: 1247,
    status: "Доставлен",
    items: ["Клубника", "Молоко", "Йогурт"],
  },
  {
    id: "#1756",
    date: "14 мая",
    total: 890,
    status: "Доставлен",
    items: ["Пицца Маргарита", "Кола"],
  },
  {
    id: "#1701",
    date: "8 мая",
    total: 2345,
    status: "Доставлен",
    items: ["Роллы", "Нурофен", "Fairy"],
  },
];

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [activeNav, setActiveNav] = useState("home");
  const [cart, setCart] = useState<CartItem[]>([
    { ...PRODUCTS[0], qty: 2 },
    { ...PRODUCTS[2], qty: 1 },
    { ...PRODUCTS[4], qty: 1 },
  ]);
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [activeCat, setActiveCat] = useState("all");
  const [favorites, setFavorites] = useState<number[]>([1, 5]);
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [payMethod, setPayMethod] = useState<"card" | "phone">("card");
  const [orderStep, setOrderStep] = useState(2);
  const [searchText, setSearchText] = useState("");

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [screen]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = promoApplied ? Math.round(cartTotal * 0.1) : 0;
  const deliveryFee = cartTotal > 800 ? 0 : 99;
  const finalTotal = cartTotal - discount + deliveryFee;

  const filteredProducts = PRODUCTS.filter((p) => {
    const catMatch = activeCat === "all" || p.category === activeCat;
    const searchMatch =
      !searchText || p.name.toLowerCase().includes(searchText.toLowerCase());
    return catMatch && searchMatch;
  });

  function addToCart(product: Product) {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex)
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i,
        );
      return [...prev, { ...product, qty: 1 }];
    });
  }

  function changeQty(id: number, delta: number) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i,
        )
        .filter((i) => i.qty > 0),
    );
  }

  function getQtyInCart(id: number) {
    return cart.find((i) => i.id === id)?.qty ?? 0;
  }

  function openProduct(p: Product) {
    setSelectedProduct(p);
    setScreen("product");
  }

  function goNav(id: string) {
    setActiveNav(id);
    if (id === "home") setScreen("home");
    else if (id === "catalog") setScreen("catalog");
    else if (id === "cart") setScreen("cart");
    else if (id === "orders") setScreen("tracking");
    else if (id === "profile") setScreen("profile");
  }

  return (
    <div
      className="flex flex-col bg-gray-50 w-full overflow-hidden"
style={{ fontFamily: "'Golos Text', system-ui, sans-serif", height: "100dvh" }}
    >
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto overflow-x-hidden"
        style={{
          scrollbarWidth: "none",
          paddingTop: "env(safe-area-inset-top)",
        }}
      >
        {screen === "home" && (
          <HomeScreen
            onProductClick={openProduct}
            onSearch={(t: string) => {
              setSearchText(t);
              setScreen("catalog");
            }}
            cartCount={cartCount}
            addToCart={addToCart}
            getQtyInCart={getQtyInCart}
            changeQty={changeQty}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        )}
        {screen === "catalog" && (
          <CatalogScreen
            products={filteredProducts}
            activeCat={activeCat}
            setActiveCat={setActiveCat}
            onProductClick={openProduct}
            addToCart={addToCart}
            getQtyInCart={getQtyInCart}
            changeQty={changeQty}
            searchText={searchText}
            setSearchText={setSearchText}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        )}
        {screen === "product" && (
          <ProductScreen
            product={selectedProduct}
            onBack={() => setScreen("catalog")}
            addToCart={addToCart}
            getQtyInCart={getQtyInCart}
            changeQty={changeQty}
            favorites={favorites}
            setFavorites={setFavorites}
          />
        )}
        {screen === "cart" && (
          <CartScreen
            cart={cart}
            changeQty={changeQty}
            promoCode={promoCode}
            setPromoCode={setPromoCode}
            promoApplied={promoApplied}
            setPromoApplied={setPromoApplied}
            cartTotal={cartTotal}
            discount={discount}
            deliveryFee={deliveryFee}
            finalTotal={finalTotal}
            onCheckout={() => setScreen("checkout")}
          />
        )}
        {screen === "checkout" && (
          <CheckoutScreen
            onBack={() => setScreen("cart")}
            payMethod={payMethod}
            setPayMethod={setPayMethod}
            finalTotal={finalTotal}
            onOrder={() => {
              setOrderStep(0);
              setScreen("tracking");
            }}
          />
        )}
        {screen === "tracking" && (
          <TrackingScreen orderStep={orderStep} setOrderStep={setOrderStep} />
        )}
        {screen === "profile" && (
          <ProfileScreen
            orders={ORDER_HISTORY}
            favorites={favorites}
            products={PRODUCTS}
            onProductClick={openProduct}
          />
        )}
      </div>

      {/* Bottom navigation */}
      <div
        className="flex-shrink-0 bg-white border-t border-gray-100 flex items-center px-2"
        style={{
          paddingBottom: "env(safe-area-inset-bottom)",
          height: "calc(68px + env(safe-area-inset-bottom))",
        }}
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          const isCart = item.id === "cart";
          return (
            <button
              key={item.id}
              onClick={() => goNav(item.id)}
              className="flex-1 flex flex-col items-center gap-0.5 pt-2 relative"
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={isActive ? "text-[#25C26E]" : "text-gray-400"}
                  strokeWidth={isActive ? 2.5 : 1.8}
                />
                {isCart && cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 min-w-[16px] h-4 bg-[#25C26E] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                    {cartCount}
                  </span>
                )}
              </div>
              <span
                className={`text-[10px] font-medium ${isActive ? "text-[#25C26E]" : "text-gray-400"}`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────── HOME ─────────────────── */
function HomeScreen({
  onProductClick,
  onSearch,
  addToCart,
  getQtyInCart,
  changeQty,
  favorites,
  setFavorites,
}: any) {
  const [search, setSearch] = useState("");
  const featured = PRODUCTS.filter((p) => p.badge);
  const popular = PRODUCTS.slice(0, 6);

  return (
    <div className="bg-white">
      <div className="px-4 pt-3 pb-3">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="flex items-center gap-1 text-xs text-gray-500 font-medium">
              <MapPin size={12} className="text-[#25C26E]" />
              <span>Доставка за 20 мин</span>
            </div>
            <button className="flex items-center gap-1 mt-0.5">
              <span className="text-sm font-bold text-gray-900">
                ул. Пушкина, 12
              </span>
              <ChevronRight size={14} className="text-gray-400" />
            </button>
          </div>
          <button className="relative w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
            <Bell size={20} className="text-gray-700" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#25C26E] rounded-full" />
          </button>
        </div>
        <div
          className="flex items-center gap-2 bg-gray-100 rounded-2xl px-4 py-2.5"
          onClick={() => onSearch(search)}
        >
          <Search size={16} className="text-gray-400 flex-shrink-0" />
          <input
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none font-medium"
            placeholder="Поиск товаров..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSearch(search)}
          />
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="rounded-2xl overflow-hidden relative h-36 bg-gray-100">
          <img
            src={img11}
            alt="Свежие продукты"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <div>
              <span className="inline-block bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-2 py-0.5 rounded-full mb-1">
                Акция дня
              </span>
              <p className="text-white text-xl font-extrabold leading-tight">
                Свежие фрукты
                <br />
                со скидкой 25%
              </p>
            </div>
            <button className="self-start flex items-center gap-1 bg-white text-[#25C26E] text-xs font-bold px-4 py-2 rounded-xl mt-2">
              Выбрать <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between px-4 mb-3">
          <span className="text-base font-bold text-gray-900">Категории</span>
          <button className="text-xs text-[#25C26E] font-semibold">Все</button>
        </div>
        <div
          className="flex gap-2 overflow-x-auto px-4 pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {CATEGORIES.slice(1).map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                className="flex-shrink-0 flex flex-col items-center gap-1.5 w-16"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F0FBF4] flex items-center justify-center">
                  <Icon size={22} className="text-[#25C26E]" />
                </div>
                <span className="text-[10px] text-gray-600 font-medium text-center leading-tight">
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="rounded-2xl bg-amber-50 border border-amber-100 p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center flex-shrink-0">
            <Tag size={18} className="text-amber-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-gray-900">
              Бесплатная доставка
            </p>
            <p className="text-xs text-gray-500">При заказе от 800 ₽</p>
          </div>
          <ArrowRight size={16} className="text-amber-400" />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between px-4 mb-3">
          <span className="text-base font-bold text-gray-900">Хиты продаж</span>
          <button className="text-xs text-[#25C26E] font-semibold">
            Смотреть все
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 px-4">
          {featured.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onClick={() => onProductClick(p)}
              addToCart={addToCart}
              getQtyInCart={getQtyInCart}
              changeQty={changeQty}
              isFav={favorites.includes(p.id)}
              onFav={() =>
                setFavorites((f: number[]) =>
                  f.includes(p.id)
                    ? f.filter((x: number) => x !== p.id)
                    : [...f, p.id],
                )
              }
            />
          ))}
        </div>
      </div>

      <div className="mb-6">
        <div className="flex items-center justify-between px-4 mb-3">
          <span className="text-base font-bold text-gray-900">Популярное</span>
          <button className="text-xs text-[#25C26E] font-semibold">
            Все товары
          </button>
        </div>
        <div className="grid grid-cols-2 gap-3 px-4">
          {popular.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onClick={() => onProductClick(p)}
              addToCart={addToCart}
              getQtyInCart={getQtyInCart}
              changeQty={changeQty}
              isFav={favorites.includes(p.id)}
              onFav={() =>
                setFavorites((f: number[]) =>
                  f.includes(p.id)
                    ? f.filter((x: number) => x !== p.id)
                    : [...f, p.id],
                )
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── PRODUCT CARD ─────────────────── */
function ProductCard({
  product: p,
  onClick,
  addToCart,
  getQtyInCart,
  changeQty,
  isFav,
  onFav,
}: any) {
  const qty = getQtyInCart(p.id);
  return (
    <div
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm"
      onClick={onClick}
    >
      <div className="relative h-32 bg-gray-50">
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-full object-cover"
        />
        {p.badge && (
          <span
            className={`absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${
              p.badge === "Горячее"
                ? "bg-orange-500 text-white"
                : p.badge === "Хит"
                  ? "bg-[#25C26E] text-white"
                  : "bg-red-500 text-white"
            }`}
          >
            {p.badge}
          </span>
        )}
        <button
          className="absolute top-2 right-2 w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-sm"
          onClick={(e) => {
            e.stopPropagation();
            onFav();
          }}
        >
          <Heart
            size={12}
            className={isFav ? "fill-red-500 text-red-500" : "text-gray-400"}
          />
        </button>
      </div>
      <div className="p-2.5">
        <p className="text-xs text-gray-400 font-medium mb-0.5">{p.weight}</p>
        <p className="text-sm font-semibold text-gray-900 leading-tight mb-2 line-clamp-2">
          {p.name}
        </p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm font-extrabold text-gray-900">
              {p.price} ₽
            </span>
            {p.oldPrice && (
              <span className="text-[10px] text-gray-400 line-through ml-1">
                {p.oldPrice} ₽
              </span>
            )}
          </div>
          {qty === 0 ? (
            <button
              className="w-7 h-7 rounded-xl bg-[#25C26E] flex items-center justify-center shadow-sm"
              onClick={(e) => {
                e.stopPropagation();
                addToCart(p);
              }}
            >
              <Plus size={14} className="text-white" strokeWidth={2.5} />
            </button>
          ) : (
            <div
              className="flex items-center gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="w-6 h-6 rounded-lg bg-gray-100 flex items-center justify-center"
                onClick={() => changeQty(p.id, -1)}
              >
                <Minus size={11} className="text-gray-600" strokeWidth={2.5} />
              </button>
              <span className="text-xs font-bold text-gray-900 w-4 text-center">
                {qty}
              </span>
              <button
                className="w-6 h-6 rounded-lg bg-[#25C26E] flex items-center justify-center"
                onClick={() => changeQty(p.id, 1)}
              >
                <Plus size={11} className="text-white" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
        <div className="flex items-center gap-1 mt-1.5">
          <Clock size={10} className="text-gray-400" />
          <span className="text-[10px] text-gray-400">{p.deliveryMin} мин</span>
          <Star size={10} className="text-amber-400 fill-amber-400 ml-1" />
          <span className="text-[10px] text-gray-400">{p.rating}</span>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── CATALOG ─────────────────── */
function CatalogScreen({
  products,
  activeCat,
  setActiveCat,
  onProductClick,
  addToCart,
  getQtyInCart,
  changeQty,
  searchText,
  setSearchText,
  favorites,
  setFavorites,
}: any) {
  return (
    <div className="bg-white min-h-full">
      <div className="px-4 pt-4 pb-3 sticky top-0 bg-white z-10 border-b border-gray-50">
        <h1 className="text-xl font-extrabold text-gray-900 mb-3">Каталог</h1>
        <div className="flex items-center gap-2 bg-gray-100 rounded-2xl px-4 py-2.5 mb-3">
          <Search size={16} className="text-gray-400" />
          <input
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none font-medium"
            placeholder="Поиск в каталоге..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          {searchText && (
            <button onClick={() => setSearchText("")}>
              <X size={14} className="text-gray-400" />
            </button>
          )}
        </div>
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          style={{ scrollbarWidth: "none" }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCat(cat.id)}
              className={`flex-shrink-0 text-xs font-semibold px-4 py-2 rounded-full transition-all ${
                activeCat === cat.id
                  ? "bg-[#25C26E] text-white shadow-sm"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
      <div className="px-4 pt-3">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <Search size={28} className="text-gray-300" />
            </div>
            <p className="text-gray-500 font-medium">Ничего не найдено</p>
            <p className="text-gray-400 text-sm">Попробуйте другой запрос</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {products.map((p: Product) => (
              <ProductCard
                key={p.id}
                product={p}
                onClick={() => onProductClick(p)}
                addToCart={addToCart}
                getQtyInCart={getQtyInCart}
                changeQty={changeQty}
                isFav={favorites.includes(p.id)}
                onFav={() =>
                  setFavorites((f: number[]) =>
                    f.includes(p.id)
                      ? f.filter((x: number) => x !== p.id)
                      : [...f, p.id],
                  )
                }
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ─────────────────── PRODUCT DETAIL ─────────────────── */
function ProductScreen({
  product: p,
  onBack,
  addToCart,
  getQtyInCart,
  changeQty,
  favorites,
  setFavorites,
}: any) {
  const qty = getQtyInCart(p.id);
  const isFav = favorites.includes(p.id);
  const discount = p.oldPrice
    ? Math.round((1 - p.price / p.oldPrice) * 100)
    : 0;

  return (
    <div className="bg-white min-h-full">
      <div className="relative h-72 bg-gray-50">
        <img
          src={p.image}
          alt={p.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm"
          >
            <ChevronLeft size={20} className="text-gray-800" />
          </button>
          <button
            onClick={() =>
              setFavorites((f: number[]) =>
                f.includes(p.id)
                  ? f.filter((x: number) => x !== p.id)
                  : [...f, p.id],
              )
            }
            className="w-10 h-10 rounded-2xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm"
          >
            <Heart
              size={18}
              className={isFav ? "fill-red-500 text-red-500" : "text-gray-600"}
            />
          </button>
        </div>
        {discount > 0 && (
          <div className="absolute bottom-4 right-4 bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-xl">
            −{discount}%
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <span className="text-xs text-gray-400 font-medium">{p.weight}</span>
          <div className="flex items-center gap-1">
            <Star size={13} className="text-amber-400 fill-amber-400" />
            <span className="text-sm font-semibold text-gray-700">
              {p.rating}
            </span>
          </div>
        </div>
        <h2 className="text-xl font-extrabold text-gray-900 mb-3">{p.name}</h2>

        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-1 bg-gray-50 rounded-xl px-3 py-1.5">
            <Clock size={13} className="text-[#25C26E]" />
            <span className="text-xs font-semibold text-gray-700">
              {p.deliveryMin} мин
            </span>
          </div>
          {p.inStock && (
            <div className="flex items-center gap-1 bg-green-50 rounded-xl px-3 py-1.5">
              <Check size={13} className="text-[#25C26E]" />
              <span className="text-xs font-semibold text-green-700">
                В наличии
              </span>
            </div>
          )}
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 mb-4">
          <p className="text-sm font-bold text-gray-900 mb-1">О товаре</p>
          <p className="text-sm text-gray-500 leading-relaxed">
            Свежий продукт высшего качества. Тщательно отобран и упакован для
            сохранения свежести. Идеально подходит для ежедневного рациона.
          </p>
        </div>

        <div className="bg-gray-50 rounded-2xl p-4 mb-6">
          <p className="text-sm font-bold text-gray-900 mb-2">
            Состав и хранение
          </p>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Срок годности:</span>
            <span className="font-semibold text-gray-700">7 дней</span>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Условия хранения:</span>
            <span className="font-semibold text-gray-700">+2°C до +6°C</span>
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>Страна:</span>
            <span className="font-semibold text-gray-700">Россия</span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div>
            <span className="text-2xl font-extrabold text-gray-900">
              {p.price} ₽
            </span>
            {p.oldPrice && (
              <span className="text-sm text-gray-400 line-through ml-2">
                {p.oldPrice} ₽
              </span>
            )}
          </div>
          {qty === 0 ? (
            <button
              onClick={() => addToCart(p)}
              className="flex-1 py-3.5 bg-[#25C26E] text-white text-sm font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-green-200"
            >
              <ShoppingCart size={16} />В корзину
            </button>
          ) : (
            <div className="flex-1 flex items-center justify-between bg-[#25C26E] rounded-2xl px-4 py-3">
              <button onClick={() => changeQty(p.id, -1)}>
                <Minus size={16} className="text-white" strokeWidth={2.5} />
              </button>
              <span className="text-white font-bold">{qty}</span>
              <button onClick={() => changeQty(p.id, 1)}>
                <Plus size={16} className="text-white" strokeWidth={2.5} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── CART ─────────────────── */
function CartScreen({
  cart,
  changeQty,
  promoCode,
  setPromoCode,
  promoApplied,
  setPromoApplied,
  cartTotal,
  discount,
  deliveryFee,
  finalTotal,
  onCheckout,
}: any) {
  if (cart.length === 0) {
    return (
      <div className="bg-white min-h-full flex flex-col items-center justify-center px-8 text-center">
        <div className="w-20 h-20 rounded-3xl bg-gray-100 flex items-center justify-center mx-auto mb-5">
          <ShoppingCart size={34} className="text-gray-300" />
        </div>
        <h2 className="text-xl font-extrabold text-gray-900 mb-2">
          Корзина пуста
        </h2>
        <p className="text-sm text-gray-500">
          Добавьте товары из каталога чтобы сделать заказ
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="px-4 pt-4 pb-2 bg-white">
        <h1 className="text-xl font-extrabold text-gray-900">Корзина</h1>
        <p className="text-xs text-gray-400">
          {cart.reduce((s: number, i: CartItem) => s + i.qty, 0)} товара
        </p>
      </div>

      <div className="p-4 space-y-3">
        {cart.map((item: CartItem) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl p-3 flex gap-3 items-center shadow-sm"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2">
                {item.name}
              </p>
              <p className="text-xs text-gray-400 mt-0.5">{item.weight}</p>
              <p className="text-sm font-extrabold text-gray-900 mt-1">
                {item.price * item.qty} ₽
              </p>
            </div>
            <div className="flex flex-col items-center gap-2">
              <button
                onClick={() => changeQty(item.id, 0 - item.qty)}
                className="w-7 h-7 rounded-lg bg-gray-50 flex items-center justify-center"
              >
                <Trash2 size={13} className="text-red-400" />
              </button>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => changeQty(item.id, -1)}
                  className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center"
                >
                  <Minus
                    size={12}
                    className="text-gray-600"
                    strokeWidth={2.5}
                  />
                </button>
                <span className="text-sm font-bold text-gray-900 w-5 text-center">
                  {item.qty}
                </span>
                <button
                  onClick={() => changeQty(item.id, 1)}
                  className="w-7 h-7 rounded-lg bg-[#25C26E] flex items-center justify-center"
                >
                  <Plus size={12} className="text-white" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
            <Tag size={15} className="text-[#25C26E]" />
            <input
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none font-medium"
              placeholder="Промокод"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
            />
            <button
              onClick={() => promoCode && setPromoApplied(!promoApplied)}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-all ${
                promoApplied
                  ? "bg-green-100 text-[#25C26E]"
                  : "bg-[#25C26E] text-white"
              }`}
            >
              {promoApplied ? <Check size={13} /> : "Применить"}
            </button>
          </div>
          {promoApplied && (
            <p className="text-xs text-[#25C26E] font-semibold mt-2 flex items-center gap-1">
              <Check size={12} />
              Скидка 10% применена
            </p>
          )}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm space-y-2.5">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Товары</span>
            <span className="font-semibold">{cartTotal} ₽</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Скидка по промокоду</span>
              <span className="text-[#25C26E] font-semibold">
                −{discount} ₽
              </span>
            </div>
          )}
          <div className="flex justify-between text-sm text-gray-600">
            <span>Доставка</span>
            <span
              className={
                deliveryFee === 0
                  ? "text-[#25C26E] font-semibold"
                  : "font-semibold"
              }
            >
              {deliveryFee === 0 ? "Бесплатно" : `${deliveryFee} ₽`}
            </span>
          </div>
          <div className="border-t border-gray-100 pt-2.5 flex justify-between">
            <span className="text-base font-extrabold text-gray-900">
              Итого
            </span>
            <span className="text-base font-extrabold text-gray-900">
              {finalTotal} ₽
            </span>
          </div>
        </div>

        <button
          onClick={onCheckout}
          className="w-full py-4 bg-[#25C26E] text-white font-bold text-base rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-green-200"
        >
          Оформить заказ · {finalTotal} ₽
        </button>
      </div>
    </div>
  );
}

/* ─────────────────── CHECKOUT ─────────────────── */
function CheckoutScreen({
  onBack,
  payMethod,
  setPayMethod,
  finalTotal,
  onOrder,
}: any) {
  const [address, setAddress] = useState("ул. Пушкина, д. 12, кв. 45");
  const [comment, setComment] = useState("");
  const [deliveryTime, setDeliveryTime] = useState("asap");

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="px-4 pt-4 pb-3 bg-white flex items-center gap-3">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-xl bg-gray-100 flex items-center justify-center"
        >
          <ChevronLeft size={18} className="text-gray-700" />
        </button>
        <h1 className="text-lg font-extrabold text-gray-900">
          Оформление заказа
        </h1>
      </div>

      <div className="p-4 space-y-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={16} className="text-[#25C26E]" />
            <span className="text-sm font-bold text-gray-900">
              Адрес доставки
            </span>
          </div>
          <input
            className="w-full bg-gray-50 rounded-xl px-3 py-2.5 text-sm text-gray-700 outline-none font-medium"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
          <div className="flex gap-2 mt-2.5">
            {[
              ["Подъезд", "2"],
              ["Этаж", "5"],
              ["Код", "—"],
            ].map(([label, val]) => (
              <div
                key={label}
                className="flex-1 bg-gray-50 rounded-xl p-2 text-center"
              >
                <p className="text-[10px] text-gray-400">{label}</p>
                <p className="text-xs font-bold text-gray-700">{val}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Clock size={16} className="text-[#25C26E]" />
            <span className="text-sm font-bold text-gray-900">
              Время доставки
            </span>
          </div>
          <div className="flex gap-2">
            {[
              ["asap", "Как можно скорее", "~20 мин"],
              ["scheduled", "К определённому времени", "13:30"],
            ].map(([val, label, sub]) => (
              <button
                key={val}
                onClick={() => setDeliveryTime(val)}
                className={`flex-1 rounded-xl p-3 text-left transition-all border-2 ${
                  deliveryTime === val
                    ? "border-[#25C26E] bg-green-50"
                    : "border-transparent bg-gray-50"
                }`}
              >
                <p className="text-xs font-bold text-gray-900">{label}</p>
                <p
                  className={`text-[10px] font-semibold mt-0.5 ${deliveryTime === val ? "text-[#25C26E]" : "text-gray-400"}`}
                >
                  {sub}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard size={16} className="text-[#25C26E]" />
            <span className="text-sm font-bold text-gray-900">
              Способ оплаты
            </span>
          </div>
          <div className="flex gap-2">
            {[
              {
                id: "card",
                Icon: CreditCard,
                label: "Карта",
                sub: "•••• 4721",
              },
              {
                id: "phone",
                Icon: Smartphone,
                label: "СБП",
                sub: "Быстрые платежи",
              },
            ].map(({ id, Icon, label, sub }) => (
              <button
                key={id}
                onClick={() => setPayMethod(id as "card" | "phone")}
                className={`flex-1 rounded-xl p-3 flex items-center gap-2.5 transition-all border-2 ${
                  payMethod === id
                    ? "border-[#25C26E] bg-green-50"
                    : "border-transparent bg-gray-50"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    payMethod === id ? "bg-[#25C26E]" : "bg-gray-200"
                  }`}
                >
                  <Icon
                    size={14}
                    className={
                      payMethod === id ? "text-white" : "text-gray-500"
                    }
                  />
                </div>
                <div className="text-left">
                  <p className="text-xs font-bold text-gray-900">{label}</p>
                  <p className="text-[10px] text-gray-400">{sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <ChefHat size={16} className="text-[#25C26E]" />
            <span className="text-sm font-bold text-gray-900">
              Комментарий курьеру
            </span>
          </div>
          <textarea
            className="w-full bg-gray-50 rounded-xl px-3 py-2.5 text-sm text-gray-600 outline-none resize-none font-medium"
            rows={2}
            placeholder="Например: позвоните за 5 минут..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-400 font-medium">К оплате</p>
            <p className="text-xl font-extrabold text-gray-900">
              {finalTotal} ₽
            </p>
          </div>
          <button
            onClick={onOrder}
            className="px-6 py-3.5 bg-[#25C26E] text-white font-bold text-sm rounded-2xl shadow-lg shadow-green-200"
          >
            Заказать
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────── TRACKING ─────────────────── */
function TrackingScreen({ orderStep, setOrderStep }: any) {
  const steps = [
    { icon: Package, label: "Заказ принят", desc: "Ваш заказ подтверждён" },
    { icon: ChefHat, label: "Собираем заказ", desc: "Комплектуем товары" },
    { icon: Truck, label: "Курьер в пути", desc: "Осталось ~12 минут" },
    { icon: Check, label: "Доставлен", desc: "Заказ #1843 доставлен" },
  ];

  return (
    <div className="bg-white min-h-full">
      <div className="px-4 pt-4 pb-2">
        <h1 className="text-xl font-extrabold text-gray-900">Отслеживание</h1>
        <p className="text-xs text-gray-400">Заказ #1843</p>
      </div>

      <div className="mx-4 mb-4 rounded-3xl overflow-hidden h-52 relative bg-gray-100">
        <img
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&h=400&fit=crop&auto=format"
          alt="Карта"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent" />
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 210">
          <path
            d="M 320 160 Q 250 120 180 90 Q 120 60 80 50"
            stroke="#25C26E"
            strokeWidth="3"
            fill="none"
            strokeDasharray="8,4"
            strokeLinecap="round"
          />
          <circle cx="80" cy="50" r="8" fill="#25C26E" />
          <circle cx="80" cy="50" r="14" fill="#25C26E" fillOpacity="0.3" />
          <circle cx="320" cy="160" r="6" fill="#2563EB" />
          <circle cx="320" cy="160" r="12" fill="#2563EB" fillOpacity="0.3" />
        </svg>
        <div className="absolute top-3 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-md flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-[#25C26E] flex items-center justify-center">
            <Truck size={13} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-gray-900">Алексей · курьер</p>
            <p className="text-[10px] text-[#25C26E] font-semibold">
              ~12 минут
            </p>
          </div>
        </div>
        <div className="absolute bottom-3 right-3 bg-[#2563EB] text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1">
          <Navigation2 size={11} />
          Вы здесь
        </div>
      </div>

      <div className="mx-4 mb-4 bg-gradient-to-r from-[#25C26E] to-[#1DB954] rounded-2xl p-4 text-white">
        <div className="flex items-center gap-2 mb-1">
          <Truck size={16} />
          <span className="text-sm font-bold">Курьер едет к вам</span>
        </div>
        <p className="text-xs text-white/80">
          Ожидайте доставку в{" "}
          {new Date(Date.now() + 12 * 60000).toLocaleTimeString("ru", {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>

      <div className="px-4 space-y-1">
        {steps.map((step, i) => {
          const Icon = step.icon;
          const done = i <= orderStep;
          const active = i === orderStep;
          return (
            <div
              key={i}
              className="flex gap-3 items-start pb-4 relative cursor-pointer"
              onClick={() => setOrderStep(i)}
            >
              {i < steps.length - 1 && (
                <div
                  className={`absolute left-[15px] top-8 w-0.5 h-6 ${done ? "bg-[#25C26E]" : "bg-gray-200"}`}
                />
              )}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${done ? "bg-[#25C26E]" : "bg-gray-100"}`}
              >
                <Icon
                  size={15}
                  className={done ? "text-white" : "text-gray-400"}
                />
              </div>
              <div className="pt-1">
                <p
                  className={`text-sm font-bold ${active ? "text-[#25C26E]" : done ? "text-gray-900" : "text-gray-400"}`}
                >
                  {step.label}
                </p>
                {active && (
                  <p className="text-xs text-gray-500 mt-0.5">{step.desc}</p>
                )}
              </div>
              {done && !active && (
                <Check size={14} className="text-[#25C26E] ml-auto mt-1.5" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ─────────────────── PROFILE ─────────────────── */
function ProfileScreen({ orders, favorites, products, onProductClick }: any) {
  const favProducts = products.filter((p: Product) => favorites.includes(p.id));

  return (
    <div className="bg-gray-50 min-h-full">
      <div className="bg-white px-4 pt-4 pb-5">
        <h1 className="text-xl font-extrabold text-gray-900 mb-4">Профиль</h1>
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#25C26E] to-[#1DB954] flex items-center justify-center text-white text-2xl font-extrabold shadow-lg shadow-green-200">
            А
          </div>
          <div>
            <p className="text-base font-extrabold text-gray-900">
              Алексей Смирнов
            </p>
            <p className="text-sm text-gray-500">+7 (999) 123-45-67</p>
            <div className="flex items-center gap-1 mt-1">
              <Star size={12} className="text-amber-400 fill-amber-400" />
              <span className="text-xs font-semibold text-gray-600">
                Золотой клиент · 14 заказов
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50">
            <span className="text-sm font-bold text-gray-900">Мои адреса</span>
          </div>
          {[
            {
              Icon: MapPinHouse,
              label: "Дом",
              addr: "ул. Пушкина, 12, кв. 45",
            },
            {
              Icon: Briefcase,
              label: "Работа",
              addr: "пр. Ленина, 78, оф. 312",
            },
          ].map(({ Icon, label, addr }) => (
            <div
              key={label}
              className="px-4 py-3 flex items-center gap-3 border-b border-gray-50 last:border-0"
            >
              <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
                <Icon size={15} className="text-gray-500" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-gray-900">{label}</p>
                <p className="text-xs text-gray-500">{addr}</p>
              </div>
              <ChevronRight size={14} className="text-gray-300" />
            </div>
          ))}
        </div>

        {favProducts.length > 0 && (
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-bold text-gray-900">Избранное</span>
              <span className="text-xs text-[#25C26E] font-semibold">
                {favProducts.length} товара
              </span>
            </div>
            <div
              className="flex gap-2 overflow-x-auto pb-1"
              style={{ scrollbarWidth: "none" }}
            >
              {favProducts.map((p: Product) => (
                <button
                  key={p.id}
                  onClick={() => onProductClick(p)}
                  className="flex-shrink-0 w-24 text-left"
                >
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-24 h-20 rounded-xl object-cover mb-1.5"
                  />
                  <p className="text-xs font-semibold text-gray-800 line-clamp-2 leading-tight">
                    {p.name}
                  </p>
                  <p className="text-xs font-bold text-[#25C26E] mt-0.5">
                    {p.price} ₽
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-50 flex items-center justify-between">
            <span className="text-sm font-bold text-gray-900">
              История заказов
            </span>
            <span className="text-xs text-[#25C26E] font-semibold">Все</span>
          </div>
          {orders.map((order: any) => (
            <div
              key={order.id}
              className="px-4 py-3 border-b border-gray-50 last:border-0"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-gray-900">
                    {order.id}
                  </span>
                  <span className="text-[10px] bg-green-100 text-[#25C26E] font-bold px-2 py-0.5 rounded-full">
                    {order.status}
                  </span>
                </div>
                <span className="text-sm font-bold text-gray-900">
                  {order.total} ₽
                </span>
              </div>
              <p className="text-xs text-gray-400">
                {order.date} · {order.items.join(", ")}
              </p>
              <button className="mt-2 text-xs text-[#25C26E] font-bold">
                Повторить заказ
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          {[
            { label: "Уведомления", sub: "Push и SMS" },
            { label: "Платёжные методы", sub: "Карты и счета" },
            {
              label: "Реферальная программа",
              sub: "Пригласи друга — получи 200 ₽",
            },
            { label: "Поддержка", sub: "Чат 24/7" },
          ].map(({ label, sub }) => (
            <div
              key={label}
              className="px-4 py-3 border-b border-gray-50 last:border-0 flex items-center justify-between"
            >
              <div>
                <p className="text-sm font-semibold text-gray-900">{label}</p>
                <p className="text-xs text-gray-400">{sub}</p>
              </div>
              <ChevronRight size={14} className="text-gray-300" />
            </div>
          ))}
        </div>

        <button className="w-full py-3 text-red-500 text-sm font-bold">
          Выйти из аккаунта
        </button>
      </div>
    </div>
  );
}
