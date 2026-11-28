"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface CartItem {
  id: number;
  jeans_id: number;
  title: string;
  brand: string;
  size: string;
  price: number;
  quantity: number;
  image_url: string;
}

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [ordered, setOrdered] = useState(false);

  const loadCart = async () => {
    const res = await fetch("/api/cart");
    if (res.ok) {
      setItems(await res.json());
    }
    setLoading(false);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const removeItem = async (id: number) => {
    const res = await fetch(`/api/cart?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (loading) return <div className="max-w-4xl mx-auto p-8">Загрузка корзины...</div>;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Моя корзина</h1>

      {ordered && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-xl mb-6">
          Заказ успешно оформлен! Менеджер скоро свяжется с вами.
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-xl">
          <p className="text-slate-600 mb-4">Ваша корзина пока пуста</p>
          <Link href="/" className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border border-slate-200 p-4 rounded-xl bg-white"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="w-20 h-20 object-cover rounded-lg"
                />
                <div>
                  <p className="text-xs text-indigo-600 font-bold uppercase">{item.brand}</p>
                  <h3 className="font-bold text-slate-900">{item.title}</h3>
                  <p className="text-sm text-slate-500">
                    Размер: {item.size} • Кол-во: {item.quantity} шт.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <span className="font-bold text-lg">
                  {(item.price * item.quantity).toLocaleString("ru-RU")} ₽
                </span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-600 hover:underline text-sm"
                >
                  Удалить
                </button>
              </div>
            </div>
          ))}

          <div className="flex items-center justify-between bg-slate-100 p-6 rounded-xl mt-6">
            <div>
              <p className="text-sm text-slate-600">Итого к оплате:</p>
              <p className="text-2xl font-extrabold">{total.toLocaleString("ru-RU")} ₽</p>
            </div>
            <button
              onClick={() => setOrdered(true)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition"
            >
              Оформить заказ
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
