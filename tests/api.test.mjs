import test from 'node:test'
import assert from 'node:assert/strict'
import { DatabaseSync } from 'node:sqlite'

const base = process.env.BASE_URL || 'http://127.0.0.1:8000'
const api = new URL('/api/products.php', base)

test('JSON збігається з вмістом SQLite та порядком товарів', async () => {
  const response = await fetch(api)
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /^application\/json/i)
  const products = await response.json()
  const db = new DatabaseSync('database/catalog.sqlite', { readOnly: true })
  try {
    const rows = db.prepare(`
      SELECT id, name, price, image, category, platform, year, description
      FROM products ORDER BY sort_order
    `).all()
    assert.ok(rows.length > 0)
    assert.deepEqual(products, rows.map(row => ({ ...row })))
  } finally {
    db.close()
  }
})

test('Усі зображення каталогу доступні', async () => {
  const products = await (await fetch(api)).json()
  for (const item of products) {
    assert.ok(item.image.startsWith('/images/'))
    const response = await fetch(new URL(item.image, base), { method: 'HEAD' })
    assert.equal(response.status, 200, item.name)
    assert.match(response.headers.get('content-type'), /^image\//, item.name)
  }
})

test('API відхиляє POST і повертає JSON з помилкою', async () => {
  const response = await fetch(api, { method: 'POST' })
  assert.equal(response.status, 405)
  assert.equal(response.headers.get('allow'), 'GET')
  assert.ok((await response.json()).error)
})

test('Файл SQLite та SQL-скрипт недоступні через вебсервер', async () => {
  const home = await (await fetch(base)).text()
  assert.match(home, /<!doctype html>/i)
  for (const file of ['catalog.sqlite', 'seed.sql']) {
    const response = await fetch(new URL('/database/' + file, base))
    // Вбудований сервер PHP може переспрямувати невідомий шлях на index.html.
    if (response.status === 200) assert.equal(await response.text(), home)
    else assert.ok([403, 404].includes(response.status))
  }
})
