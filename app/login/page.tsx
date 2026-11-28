"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "@/lib/auth-client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const { error } = await signIn.email({ email, password });
    if (error) {
      setError(error.message || "Неверный логин или пароль");
      return;
    }

    router.push("/");
    router.refresh();
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
      <h1 className="text-2xl font-bold mb-6 text-center">Вход в аккаунт</h1>
      {error && <p className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">{error}</p>}

      <form onSubmit={handleLogin} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border p-3 rounded-lg"
        />
        <input
          type="password"
          placeholder="Пароль"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border p-3 rounded-lg"
        />
        <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold">
          Войти
        </button>
      </form>
      <p className="text-sm text-center text-slate-600 mt-4">
        Нет аккаунта? <Link href="/register" className="text-indigo-600 underline">Зарегистрироваться</Link>
      </p>
    </div>
  );
}
