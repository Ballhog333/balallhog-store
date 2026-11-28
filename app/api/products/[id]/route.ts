import { sql } from '@/lib/db';
import { NextResponse } from 'next/server';


export async function GET(request: Request, { params }: { params: { id: string } }) {
  const id = Number(( await params).id);
  if (isNaN(id)) return NextResponse.json({ error: 'Неверный ID' }, { status: 400 });

  const [product] = await sql`SELECT * FROM products WHERE id = ${id}`;
  if (!product) return NextResponse.json({ error: 'Нет такого товара' }, { status: 404 });
  
  return NextResponse.json(product, { status: 200 });
}


export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const id = Number(params.id);
  let body: any;
  try {
    body = await request.json();
  } catch (error) {
    return NextResponse.json({ error: 'Неверный JSON' }, { status: 400 });
  }

  if (!body.title || !body.price) {
    return NextResponse.json({ error: 'Неверные данные (нужны title и price)' }, { status: 400 });
  }

  const [updated] = await sql`
    UPDATE products SET 
      title = ${body.title}, 
      description = ${body.description || null}, 
      price = ${body.price}, 
      quantity = ${body.quantity || 0}, 
      image_url = ${body.image_url || null},
      category_id = ${body.category_id}
    WHERE id = ${id}
    RETURNING *
  `;
  
  if (!updated) return NextResponse.json({ error: 'Нет такого товара' }, { status: 404 });
  return NextResponse.json({ message: 'Обновлено' }, { status: 200 });
}


export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (isNaN(id)) return NextResponse.json({ error: 'Неверный ID' }, { status: 400 });

  const result = await sql`DELETE FROM products WHERE id = ${id} RETURNING *`;
  
  if (result.length === 0) {
    return NextResponse.json({ error: 'Нет такого товара' }, { status: 404 });
  }
  
  return new Response(null, { status: 204 });
}