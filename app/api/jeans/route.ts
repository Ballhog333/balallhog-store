import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { sql } from "@/lib/db";


export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const fit = searchParams.get("fit");

    const rows =
      fit && fit !== "ALL"
        ? await sql`SELECT * FROM jeans WHERE fit = ${fit} ORDER BY created_at DESC`
        : await sql`SELECT * FROM jeans ORDER BY created_at DESC`;

    return NextResponse.json(rows, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Ошибка загрузки каталога" }, { status: 500 });
  }
}


export async function POST(request: Request) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  if (!session) return NextResponse.json({ error: "Необходима авторизация" }, { status: 401 });
  if (session.user.role !== "ADMIN") return NextResponse.json({ error: "Нет прав ADMIN" }, { status: 403 });

  try {
    const { title, brand, fit, size, price, image_url, description } = await request.json();

    if (!title || !brand || !fit || !size || !price || !image_url) {
      return NextResponse.json({ error: "Заполните все обязательные поля" }, { status: 400 });
    }

    const [created] = await sql`
      INSERT INTO jeans (title, brand, fit, size, price, image_url, description)
      VALUES (${title}, ${brand}, ${fit}, ${size}, ${Number(price)}, ${image_url}, ${description || ""})
      RETURNING *
    `;

    return NextResponse.json(created, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Ошибка создания товара" }, { status: 500 });
  }
}
