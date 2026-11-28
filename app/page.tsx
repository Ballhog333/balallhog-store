"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "../lib/auth-client";

interface Jeans {
  id: number;
  title: string;
  brand: string;
  fit: string;
  size: string;
  price: number;
  image_url: string;
  description: string;
}

const FITS = ["ALL", "Straight", "Baggy", "Slim", "Mom"];

export default function HomePage() {
  const [jeansList, setJeansList] = useState<Jeans[]>([]);
  const [selectedFit, setSelectedFit] = useState("ALL");
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");
  const { data: session } = useSession();
  const router = useRouter();

  const loadJeans = async (fit: string) => {
    setLoading(true);
    const res = await fetch(`/api/jeans?fit=${fit}`);
    if (res.ok) {
      setJeansList(await res.json());
    }
    setLoading(false);
  };

  useEffect(() => {
    loadJeans(selectedFit);
  }, [selectedFit]);

  const addToCart = async (jeansId: number) => {
    if (!session) {
      router.push("/login");
      return;
    }

    const res = await fetch("/api/cart", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ jeans_id: jeansId }),
    });

    if (res.ok) {
      setToast("Джинсы добавлены в корзину!");
      setTimeout(() => setToast(""), 2500);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl p-8 mb-8">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-2">
          Оригинальный джинсы на любой вкус и цвет ballhog
        </h1>
        <p className="text-slate-300 max-w-xl">
          Классические Стрейт, свободные slim для вашего стиля ballhog.
        </p>
      </div>

      {toast && (
        <div className="fixed bottom-5 right-5 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg z-50">
          {toast}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 mb-8">
        <span className="text-sm font-semibold text-slate-600 mr-2">Фасон:</span>
        {FITS.map((fit) => (
          <button
            key={fit}
            onClick={() => setSelectedFit(fit)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
              selectedFit === fit
                ? "bg-indigo-600 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {fit === "ALL" ? "Все модели" : fit}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-slate-500">Загрузка каталога...</p>
      ) : jeansList.length === 0 ? (
        <p className="text-slate-500">По выбранному фильтру моделей пока нет.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jeansList.map((item) => (
            <div
              key={item.id}
              className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col"
            >
              <img
                src={item.image_url}
                alt={item.title}
                className="w-full h-64 object-cover bg-slate-100"
              />
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                      {item.brand} • {item.fit}
                    </span>
                    <span className="text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-700 font-medium">
                      {item.size}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h2>
                  <p className="text-sm text-slate-600 line-clamp-2 mb-4">{item.description}</p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-xl font-extrabold text-slate-900">
                    {item.price.toLocaleString("ru-RU")} ₽
                  </span>
                  <button
                    onClick={() => addToCart(item.id)}
                    className="bg-slate-900 hover:bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
                  >
                    В корзину
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
