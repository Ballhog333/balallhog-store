import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const products = await sql`SELECT * FROM products ORDER BY id DESC`;
    return NextResponse.json(products, { status: 200 });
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

  if (!body.title || !body.price || !body.category_id) {
    return NextResponse.json({ error: 'Не хватает обязательных полей (title, price, category_id)' }, { status: 400 });
  }

  const [product] = await sql`
    INSERT INTO products (title, description, price, quantity, image_url, category_id)
    VALUES (${body.title}, ${body.description || null}, ${body.price}, ${body.quantity || 0}, ${body.image_url || null}, ${body.category_id})
    RETURNING *
  `;
  
  return NextResponse.json(product, { status: 201 });
}