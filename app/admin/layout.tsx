import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { auth } from "../../lib/auth";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  if (!session) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/");

  return <div className="max-w-6xl mx-auto px-4 py-8">{children}</div>;
}
