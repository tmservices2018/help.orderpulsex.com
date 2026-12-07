import { NextResponse, type NextRequest } from 'next/server'
import { getProduct, search } from '@/lib/content'

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get('q') || '').slice(0, 200)
  const limit = Math.min(Number(req.nextUrl.searchParams.get('limit')) || 8, 20)
  const ps = req.nextUrl.searchParams.get('product')
  const product = ps ? await getProduct(ps) : undefined
  const results = (await search(q, { productId: product?.id, limit })).map(({ id, title, slug, product_slug, product_name, category_name, snippet }) => ({
    id, title, slug, product_slug, product_name, category_name, snippet,
  }))
  return NextResponse.json({ results }, { headers: { 'Cache-Control': 'no-store' } })
}
