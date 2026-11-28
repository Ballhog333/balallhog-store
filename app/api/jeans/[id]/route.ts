import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { sql } from "@/lib/db";


export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  if (!session) return NextResponse.json({ error: "Необходима авторизация" }, { status: 401 });
  if (session.user.role !== "ADMIN") return NextResponse.json({ error: "Нет прав ADMIN" }, { status: 403 });

  try {
    const { id } = await params;
    const { title, brand, fit, size, price, image_url, description } = await request.json();

    const rows = await sql`
      UPDATE jeans
      SET title = ${title}, brand = ${brand}, fit = ${fit}, size = ${size},
          price = ${Number(price)}, image_url = ${image_url}, description = ${description || ""}
      WHERE id = ${id}
      RETURNING *
    `;

    if (rows.length === 0) return NextResponse.json({ error: "Товар не найден" }, { status: 404 });
    return NextResponse.json(rows[0], { status: 200 });
  } catch {
    return NextResponse.json({ error: "Ошибка обновления" }, { status: 500 });
  }
}


export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await auth.api.getSession({
    headers: await headers(),
    query: { disableCookieCache: true },
  });

  if (!session) return NextResponse.json({ error: "Необходима авторизация" }, { status: 401 });
  if (session.user.role !== "ADMIN") return NextResponse.json({ error: "Нет прав ADMIN" }, { status: 403 });

  try {
    const { id } = await params;
    const rows = await sql`DELETE FROM jeans WHERE id = ${id} RETURNING id`;

    if (rows.length === 0) return NextResponse.json({ error: "Товар не найден" }, { status: 404 });
    return NextResponse.json({ message: "Удалено" }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Ошибка удаления" }, { status: 500 });
  }
}
