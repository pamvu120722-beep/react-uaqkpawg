import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Plus, Minus, X, Trash2, Leaf, Phone, MapPin, Clock } from "lucide-react";

const ZALO_PHONE = "0766666133";

const menuItems = [
  {
    id: 1,
    name: "Cơm Gà Xào Hành Tây",
    description: "Ức gà xào hành tây, cơm trắng, rau củ.",
    price: 45000,
    tag: "Bán chạy",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Cơm Bò Xào Rau",
    description: "Bò xào rau củ tổng hợp, cơm trắng.",
    price: 45000,
    tag: "Đủ protein",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Cơm Canh Khổ Qua",
    description: "Canh khổ qua nhồi thịt, cơm trắng.",
    price: 45000,
    tag: "Thanh mát",
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Cơm Cá Hồi Áp Chảo",
    description: "Cá hồi áp chảo, cơm trắng, rau củ.",
    price: 100000,
    tag: "Premium",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Cơm Trứng Chiên Thịt Bằm",
    description: "Trứng chiên thịt bằm, cơm trắng, rau củ.",
    price: 35000,
    tag: "Tiết kiệm",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 6,
    name: "Cơm Thịt Heo Luộc",
    description: "Thịt heo luộc, cơm trắng, rau sống, chấm mắm.",
    price: 45000,
    tag: "Ít dầu mỡ",
    image: "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 7,
    name: "Bún Bò (Chỉ Thứ 4)",
    description: "Bún bò thơm ngon, chỉ bán vào thứ 4 hằng tuần.",
    price: 50000,
    tag: "Thứ 4",
    image: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1200&auto=format&fit=crop"
  },
  {
    id: 8,
    name: "Nước Cam Ép Tươi",
    description: "Nước cam ép nguyên chất 100%.",
    price: 15000,
    tag: "Tươi mát",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?q=80&w=1200&auto=format&fit=crop"
  }
];

const extras = [
  { id: "rice", name: "Thêm cơm", price: 5000 },
  { id: "egg", name: "Trứng ốp la", price: 10000 },
  { id: "veg", name: "Rau luộc", price: 10000 },
  { id: "water", name: "Nước suối", price: 10000 }
];

function formatPrice(value) {
  return new Intl.NumberFormat("vi-VN").format(value) + "đ";
}

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedExtras, setSelectedExtras] = useState({});
  const [quantities, setQuantities] = useState({});
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    note: ""
  });

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  }, [cart]);

  const shippingFee = subtotal > 0 ? 15000 : 0;
  const total = subtotal + shippingFee;
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function getQuantity(itemId) {
    return quantities[itemId] || 1;
  }

  function changeMenuQuantity(itemId, amount) {
    setQuantities((current) => ({
      ...current,
      [itemId]: Math.max(1, getQuantity(itemId) + amount)
    }));
  }

  function toggleExtra(itemId, extra) {
    setSelectedExtras((current) => {
      const oldExtras = current[itemId] || [];
      const isSelected = oldExtras.some((item) => item.id === extra.id);
      const newExtras = isSelected
        ? oldExtras.filter((item) => item.id !== extra.id)
        : [...oldExtras, extra];

      return {
        ...current,
        [itemId]: newExtras
      };
    });
  }

  function addToCart(food) {
    const quantity = getQuantity(food.id);
    const foodExtras = selectedExtras[food.id] || [];
    const extraPrice = foodExtras.reduce((sum, extra) => sum + extra.price, 0);
    const unitPrice = food.price + extraPrice;
    const optionKey = foodExtras.map((extra) => extra.id).sort().join("-");
    const cartKey = food.id + "-" + optionKey;

    setCart((current) => {
      const existed = current.find((item) => item.cartKey === cartKey);

      if (existed) {
        return current.map((item) => {
          if (item.cartKey !== cartKey) return item;
          return { ...item, quantity: item.quantity + quantity };
        });
      }

      return [
        ...current,
        {
          cartKey,
          id: food.id,
          name: food.name,
          image: food.image,
          price: food.price,
          extras: foodExtras,
          quantity,
          unitPrice
        }
      ];
    });

    setIsCartOpen(true);
  }

  function changeCartQuantity(cartKey, amount) {
    setCart((current) =>
      current.map((item) => {
        if (item.cartKey !== cartKey) return item;
        return { ...item, quantity: Math.max(1, item.quantity + amount) };
      })
    );
  }

  function removeCartItem(cartKey) {
    setCart((current) => current.filter((item) => item.cartKey !== cartKey));
  }

  const orderMessage = encodeURIComponent(
    "Xin chào Gánh Tạp Hoá Chú Hiếu, tôi muốn đặt món:\n\n" +
      cart
        .map((item) => {
          const extraText = item.extras.length > 0 ? " (Thêm: " + item.extras.map((extra) => extra.name).join(", ") + ")" : "";
          return "- " + item.name + extraText + " x" + item.quantity + ": " + formatPrice(item.unitPrice * item.quantity);
        })
        .join("\n") +
      "\n\nTạm tính: " +
      formatPrice(subtotal) +
      "\nPhí giao hàng: " +
      formatPrice(shippingFee) +
      "\nTổng cộng: " +
      formatPrice(total) +
      "\n\nTên khách: " +
      customer.name +
      "\nSố điện thoại: " +
      customer.phone +
      "\nĐịa chỉ: " +
      customer.address +
      "\nGhi chú: " +
      customer.note
  );

  const zaloLink = "https://zalo.me/" + ZALO_PHONE + "?text=" + orderMessage;

  return (
    <div className="min-h-screen bg-stone-50 text-slate-800">
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-600 text-white shadow-lg">
              <Leaf size={23} />
            </div>
            <div>
              <p className="text-lg font-black leading-tight text-red-700">Gánh Tạp Hoá Chú Hiếu</p>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-green-600">Healthy Food</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2 rounded-2xl bg-red-700 px-5 py-3 font-bold text-white shadow-lg transition hover:bg-red-800"
          >
            <ShoppingCart size={20} />
            Giỏ hàng
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-green-600 text-xs text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      <section className="overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-14 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="mb-3 font-bold uppercase tracking-[0.3em] text-green-600">Healthy Food Mỗi Ngày</p>
            <h1 className="text-4xl font-black leading-tight text-red-700 md:text-6xl">
              Cơm ngon, sạch,
              <br />
              đủ chất cho bạn.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-slate-600">
              Website đặt món dành cho cửa hàng healthy food. Khách có thể chọn món, chọn phần ăn thêm, nhập thông tin giao hàng và gửi đơn qua Zalo.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-green-50 p-5">
                <p className="text-2xl font-black">8+</p>
                <p className="text-sm text-slate-600">Món có sẵn</p>
              </div>
              <div className="rounded-3xl bg-orange-50 p-5">
                <p className="text-2xl font-black">15 phút</p>
                <p className="text-sm text-slate-600">Chuẩn bị nhanh</p>
              </div>
              <div className="rounded-3xl bg-red-50 p-5">
                <p className="text-2xl font-black">100%</p>
                <p className="text-sm text-slate-600">Tươi mỗi ngày</p>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.15 }} className="relative">
            <div className="absolute -inset-4 rounded-[3rem] bg-gradient-to-br from-green-200 to-orange-200 opacity-70 blur-2xl" />
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1400&auto=format&fit=crop"
              alt="Healthy food"
              className="relative h-[430px] w-full rounded-[2rem] object-cover shadow-2xl"
            />
          </motion.div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10">
          <p className="font-bold uppercase tracking-[0.25em] text-green-600">Thực đơn</p>
          <h2 className="mt-2 text-3xl font-black md:text-4xl">Chọn món bạn muốn đặt</h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {menuItems.map((food, index) => {
            const foodExtras = selectedExtras[food.id] || [];
            const foodQuantity = getQuantity(food.id);

            return (
              <motion.article
                key={food.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -8 }}
                className="overflow-hidden rounded-[2rem] border border-stone-100 bg-white shadow-md transition hover:shadow-2xl"
              >
                <div className="relative">
                  <img src={food.image} alt={food.name} className="h-56 w-full object-cover" />
                  <span className="absolute left-4 top-4 rounded-full bg-green-600 px-4 py-2 text-sm font-bold text-white shadow">
                    {food.tag}
                  </span>
                  <span className="absolute right-4 top-4 rounded-full bg-white/95 px-4 py-2 font-black text-red-700 shadow backdrop-blur">
                    {formatPrice(food.price)}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-black leading-snug">{food.name}</h3>
                  <p className="mt-3 min-h-[52px] leading-relaxed text-slate-600">{food.description}</p>

                  <div className="mt-6">
                    <p className="mb-3 font-bold">Chọn phần ăn thêm</p>
                    <div className="space-y-3">
                      {extras.map((extra) => {
                        const checked = foodExtras.some((item) => item.id === extra.id);

                        return (
                          <label
                            key={extra.id}
                            className={
                              "flex cursor-pointer items-center justify-between rounded-2xl border px-4 py-3 transition " +
                              (checked ? "border-green-500 bg-green-50" : "border-stone-100 bg-stone-50 hover:border-green-300")
                            }
                          >
                            <div className="flex items-center gap-3">
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleExtra(food.id, extra)}
                                className="h-4 w-4 accent-green-600"
                              />
                              <span className="font-semibold">{extra.name}</span>
                            </div>
                            <span className="text-sm font-bold text-green-600">+{formatPrice(extra.price)}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="mb-2 text-sm text-slate-500">Số lượng</p>
                      <div className="flex items-center overflow-hidden rounded-2xl border border-stone-200 bg-white">
                        <button type="button" onClick={() => changeMenuQuantity(food.id, -1)} className="px-3 py-2 hover:bg-stone-100">
                          <Minus size={16} />
                        </button>
                        <span className="px-5 font-black">{foodQuantity}</span>
                        <button type="button" onClick={() => changeMenuQuantity(food.id, 1)} className="px-3 py-2 hover:bg-stone-100">
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => addToCart(food)}
                      className="flex-1 rounded-2xl bg-red-700 py-4 font-black text-white shadow-lg transition hover:bg-red-800"
                    >
                      Thêm vào giỏ
                    </motion.button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </main>

      <section className="border-y border-stone-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-14 md:grid-cols-3">
          <div className="rounded-3xl bg-green-50 p-7">
            <Phone className="mb-4 text-green-600" />
            <h3 className="text-xl font-black">Đặt món nhanh</h3>
            <p className="mt-2 text-slate-600">Khách chọn món và gửi đơn qua Zalo chỉ trong vài bước.</p>
          </div>
          <div className="rounded-3xl bg-orange-50 p-7">
            <MapPin className="mb-4 text-orange-600" />
            <h3 className="text-xl font-black">Giao tận nơi</h3>
            <p className="mt-2 text-slate-600">Phù hợp bán cho văn phòng, khu dân cư và khách quen.</p>
          </div>
          <div className="rounded-3xl bg-red-50 p-7">
            <Clock className="mb-4 text-red-600" />
            <h3 className="text-xl font-black">Mở cửa 07:00 - 20:00</h3>
            <p className="mt-2 text-slate-600">Bạn có thể đổi giờ bán, số điện thoại và địa chỉ theo cửa hàng thật.</p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-800 py-8 text-center text-white">
        <p className="text-xl font-black text-orange-400">Gánh Tạp Hoá Chú Hiếu</p>
        <p className="mt-2 text-slate-300">Healthy food ngon, sạch, đầy đủ dinh dưỡng.</p>
      </footer>

      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 z-50 bg-black/40"
            />

            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-lg flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b p-5">
                <div>
                  <h2 className="text-2xl font-black">Giỏ hàng</h2>
                  <p className="text-slate-500">{cartCount} món đã chọn</p>
                </div>
                <button type="button" onClick={() => setIsCartOpen(false)} className="flex h-11 w-11 items-center justify-center rounded-full bg-stone-100 hover:bg-stone-200">
                  <X />
                </button>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto p-5">
                {cart.length === 0 ? (
                  <div className="py-16 text-center text-slate-500">Giỏ hàng đang trống. Hãy chọn món trước nhé.</div>
                ) : (
                  cart.map((item) => (
                    <motion.div layout key={item.cartKey} className="rounded-3xl border border-stone-100 p-4 shadow-sm">
                      <div className="flex gap-4">
                        <img src={item.image} alt={item.name} className="h-20 w-20 rounded-2xl object-cover" />
                        <div className="flex-1">
                          <div className="flex justify-between gap-3">
                            <h3 className="font-black">{item.name}</h3>
                            <button type="button" onClick={() => removeCartItem(item.cartKey)} className="text-red-500">
                              <Trash2 size={18} />
                            </button>
                          </div>
                          {item.extras.length > 0 && <p className="mt-1 text-sm text-slate-500">Thêm: {item.extras.map((extra) => extra.name).join(", ")}</p>}
                          <p className="mt-2 font-bold text-red-700">{formatPrice(item.unitPrice)}</p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center overflow-hidden rounded-2xl border border-stone-200">
                          <button type="button" onClick={() => changeCartQuantity(item.cartKey, -1)} className="px-3 py-2 hover:bg-stone-100">
                            <Minus size={15} />
                          </button>
                          <span className="px-5 font-black">{item.quantity}</span>
                          <button type="button" onClick={() => changeCartQuantity(item.cartKey, 1)} className="px-3 py-2 hover:bg-stone-100">
                            <Plus size={15} />
                          </button>
                        </div>
                        <p className="font-black">{formatPrice(item.unitPrice * item.quantity)}</p>
                      </div>
                    </motion.div>
                  ))
                )}

                {cart.length > 0 && (
                  <div className="space-y-3 rounded-3xl bg-stone-50 p-4">
                    <input
                      placeholder="Tên của khách"
                      value={customer.name}
                      onChange={(event) => setCustomer({ ...customer, name: event.target.value })}
                      className="w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-green-500"
                    />
                    <input
                      placeholder="Số điện thoại"
                      value={customer.phone}
                      onChange={(event) => setCustomer({ ...customer, phone: event.target.value })}
                      className="w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-green-500"
                    />
                    <input
                      placeholder="Địa chỉ giao hàng"
                      value={customer.address}
                      onChange={(event) => setCustomer({ ...customer, address: event.target.value })}
                      className="w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-green-500"
                    />
                    <textarea
                      placeholder="Ghi chú thêm"
                      value={customer.note}
                      onChange={(event) => setCustomer({ ...customer, note: event.target.value })}
                      className="h-24 w-full rounded-2xl border border-stone-200 px-4 py-3 outline-none focus:border-green-500"
                    />
                  </div>
                )}
              </div>

              {cart.length > 0 && (
                <div className="space-y-3 border-t bg-white p-5">
                  <div className="flex justify-between text-slate-600">
                    <span>Tạm tính</span>
                    <b>{formatPrice(subtotal)}</b>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Phí giao hàng</span>
                    <b>{formatPrice(shippingFee)}</b>
                  </div>
                  <div className="flex justify-between text-xl font-black">
                    <span>Tổng cộng</span>
                    <span className="text-red-700">{formatPrice(total)}</span>
                  </div>

                  <a
                    href={zaloLink}
                    target="_blank"
                    rel="noreferrer"
                    className="block rounded-2xl bg-green-600 py-4 text-center font-black text-white shadow-lg transition hover:bg-green-700"
                  >
                    Gửi đơn qua Zalo
                  </a>

                  <p className="text-center text-xs text-slate-500">Đổi số Zalo trong biến ZALO_PHONE ở đầu file App.jsx.</p>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
