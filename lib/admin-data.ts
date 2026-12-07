import 'server-only'
import { q } from './db'

export function productOptions() {
  return q<{ id: number; name: string; slug: string }>('SELECT id, name, slug FROM products ORDER BY sort, name')
}
export function categoryOptions() {
  return q<{ id: number; name: string; product_id: number }>('SELECT id, name, product_id FROM categories ORDER BY sort, name')
}
