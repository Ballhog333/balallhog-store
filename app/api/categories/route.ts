import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const categories = await sql`SELECT * FROM categories ORDER BY id DESC`;
    return NextResponse.json(categories, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Ошибка БД' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  let body: any;
  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: 'Неверный формат JSON' }, { status: 400 });
  }

  if (typeof body.name !== 'string' || body.name.trim() === '') {
    return NextResponse.json({ error: 'Поле name обязательно' }, { status: 400 });
  }

  const [newCategory] = await sql`
    INSERT INTO categories (name)
    VALUES (${body.name})
    RETURNING *
  `;
  
  return NextResponse.json(newCategory, { status: 201 });
}