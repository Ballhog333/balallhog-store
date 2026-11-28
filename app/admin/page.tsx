"use client";

import { useEffect, useState } from "react";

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

const emptyForm = {
  title: "",
  brand: "",
  fit: "Straight",
  size: "W32 L32",
  price: "",
  image_url: "",
  description: "",
};

export default function AdminJeansPage() {
  const [list, setList] = useState<Jeans[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const fetchList = async () => {
    const res = await fetch("/api/jeans");
    if (res.ok) setList(await res.json());
  };

  useEffect(() => {
    fetchList();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const url = editId ? `/api/jeans/${editId}` : "/api/jeans";
    const method = editId ? "PUT" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, price: Number(form.price) }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error || "Ошибка сохранения");
      return;
    }

    setForm(emptyForm);
    setEditId(null);
    fetchList();
  };

  const handleEdit = (item: Jeans) => {
    setEditId(item.id);
    setForm({
      title: item.title,
      brand: item.brand,
      fit: item.fit,
      size: item.size,
      price: String(item.price),
      image_url: item.image_url,
      description: item.description || "",
    });
  };

  const handleDelete = async (id: number) => {
    const res = await fetch(`/api/jeans/${id}`, { method: "DELETE" });
    if (res.ok) fetchList();
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Управление каталогом джинс</h1>

      {error && <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{error}</div>}

      <form
        onSubmit={handleSubmit}
        className="bg-slate-50 border border-slate-200 p-6 rounded-xl mb-8 grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        <input
          placeholder="Модель (напр. 501 Original)"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
          className="border p-2.5 rounded-lg bg-white"
        />
        <input
          placeholder="Бренд (напр. Levi's)"
          value={form.brand}
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
          required
          className="border p-2.5 rounded-lg bg-white"
        />
        <select
          value={form.fit}
          onChange={(e) => setForm({ ...form, fit: e.target.value })}
          className="border p-2.5 rounded-lg bg-white"
        >
          <option value="Straight">Straight</option>
          <option value="Baggy">Baggy</option>
          <option value="Slim">Slim</option>
          <option value="Mom">Mom</option>
        </select>
        <input
          placeholder="Размер (напр. W32 L32)"
          value={form.size}
          onChange={(e) => setForm({ ...form, size: e.target.value })}
          required
          className="border p-2.5 rounded-lg bg-white"
        />
        <input
          type="number"
          placeholder="Цена в рублях"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
          className="border p-2.5 rounded-lg bg-white"
        />
        <input
          placeholder="Ссылка на фото (https://...)"
          value={form.image_url}
          onChange={(e) => setForm({ ...form, image_url: e.target.value })}
          required
          className="border p-2.5 rounded-lg bg-white"
        />
        <textarea
          placeholder="Описание модели"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-2.5 rounded-lg bg-white md:col-span-2"
          rows={2}
        />

        {form.image_url && (
          <div className="md:col-span-2 flex items-center gap-4">
            <img
              src={form.image_url}
              alt="Предпросмотр"
              className="w-20 h-20 object-cover rounded-lg border"
            />
            <span className="text-xs text-slate-500">Предпросмотр загружаемого фото</span>
          </div>
        )}

        <div className="md:col-span-2 flex gap-3">
          <button
            type="submit"
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-lg font-medium"
          >
            {editId ? "Сохранить изменения" : "Добавить джинсы"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm(emptyForm);
              }}
              className="bg-slate-300 text-slate-800 px-4 py-2.5 rounded-lg"
            >
              Отмена
            </button>
          )}
        </div>
      </form>

      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100 text-slate-700 text-sm">
            <tr>
              <th className="p-3">Фото</th>
              <th className="p-3">Модель</th>
              <th className="p-3">Фасон / Размер</th>
              <th className="p-3">Цена</th>
              <th className="p-3 text-right">Действия</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-sm">
            {list.map((item) => (
              <tr key={item.id}>
                <td className="p-3">
                  <img src={item.image_url} alt="" className="w-12 h-12 object-cover rounded" />
                </td>
                <td className="p-3 font-medium">
                  {item.brand} — {item.title}
                </td>
                <td className="p-3">
                  {item.fit} ({item.size})
                </td>
                <td className="p-3 font-bold">{item.price} ₽</td>
                <td className="p-3 text-right space-x-3">
                  <button
                    onClick={() => handleEdit(item)}
                    className="text-indigo-600 hover:underline"
                  >
                    Изменить
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="text-red-600 hover:underline"
                  >
                    Удалить
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
