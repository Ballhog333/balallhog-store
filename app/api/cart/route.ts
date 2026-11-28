import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { sql } from "@/lib/db";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Войдите в аккаунт" }, { status: 401 });

  try {
    const rows = await sql`
      SELECT c.id, c.quantity, j.id as jeans_id, j.title, j.brand, j.size, j.price, j.image_url
      FROM cart_items c
      JOIN jeans j ON c.jeans_id = j.id
      WHERE c.user_id = ${session.user.id}
      ORDER BY c.created_at DESC
    `;
    return NextResponse.json(rows, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Ошибка загрузки корзины" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Сначала войдите в аккаунт" }, { status: 401 });

  try {
    const { jeans_id } = await request.json();
    if (!jeans_id) return NextResponse.json({ error: "Не указан товар" }, { status: 400 });

    await sql`
      INSERT INTO cart_items (user_id, jeans_id, quantity)
      VALUES (${session.user.id}, ${jeans_id}, 1)
      ON CONFLICT (user_id, jeans_id)
      DO UPDATE SET quantity = cart_items.quantity + 1
    `;
    return NextResponse.json({ message: "Добавлено" }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Ошибка добавления в корзину" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return NextResponse.json({ error: "Необходима авторизация" }, { status: 401 });

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    await sql`DELETE FROM cart_items WHERE id = ${id} AND user_id = ${session.user.id}`;
    return NextResponse.json({ message: "Удалено" }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Ошибка удаления" }, { status: 500 });
  }
}
