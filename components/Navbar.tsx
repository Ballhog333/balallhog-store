"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";

export default function Navbar() {
  const { data: session } = useSession();
  const router = useRouter();

  const handleLogout = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <header className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-wider uppercase text-indigo-400">
          BALLHOG<span className="text-white">STORE</span>
        </Link>

        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-indigo-400 transition">
            Каталог
          </Link>

          {session ? (
            <>
              <Link href="/cart" className="hover:text-indigo-400 transition">
                Корзина
              </Link>

              {(session.user as { role?: string }).role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-md text-white transition"
                >
                  Админка
                </Link>
              )}

              <span className="text-slate-400 hidden sm:inline">
                {session.user.name}
              </span>

              <button
                onClick={handleLogout}
                className="text-red-400 hover:text-red-300 transition"
              >
                Выйти
              </button>
            </>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="hover:text-indigo-400 transition">
                Войти
              </Link>
              <Link
                href="/register"
                className="bg-white text-slate-950 px-3 py-1.5 rounded-md font-semibold hover:bg-slate-200 transition"
              >
                Регистрация
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
