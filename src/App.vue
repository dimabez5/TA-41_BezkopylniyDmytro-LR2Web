<script setup>
import { ref, computed, watch } from 'vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import ProductCard from './components/ProductCard.vue'
import ProductFilters from './components/ProductFilters.vue'
import ShoppingCart from './components/ShoppingCart.vue'
import { products } from './data/products'
const heroImage = import.meta.env.BASE_URL + 'images/ps1.png'
// ref зберігає реактивний стан полів; v-model синхронізує його з інтерфейсом.
const search = ref('')
const category = ref('')
const platform = ref('')
const sort = ref('default')
// computed автоматично перераховує каталог при зміні будь-якого фільтра.
const filteredProducts = computed(() => {
  const query = search.value.trim().toLocaleLowerCase('uk-UA')
  const result = products.filter((product) => product.name.toLocaleLowerCase('uk-UA').includes(query) && (!category.value || product.category === category.value) && (!platform.value || product.platform === platform.value))
  // filter створює новий масив, тому сортування не змінює вихідні дані.
  if (sort.value === 'asc') result.sort((a, b) => a.price - b.price)
  if (sort.value === 'desc') result.sort((a, b) => b.price - a.price)
  if (sort.value === 'name') result.sort((a, b) => a.name.localeCompare(b.name, 'uk'))
  return result
})
function resetFilters() { search.value = ''; category.value = ''; platform.value = ''; sort.value = 'default' }
const STORAGE_KEY = 'retro-lab-store-cart'
// Відновлюємо лише відомі id та додатні цілі кількості; пошкоджені дані ігноруємо.
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    if (!Array.isArray(saved)) return []
    const seen = new Set()
    return saved.filter((item) => {
      if (!item || typeof item.id !== 'string' || seen.has(item.id) || !products.some((product) => product.id === item.id) || !Number.isSafeInteger(item.quantity) || item.quantity <= 0) return false
      seen.add(item.id)
      return true
    }).map(({ id, quantity }) => ({ id, quantity }))
  } catch { return [] }
}
const cart = ref(loadCart())
// watch із deep відстежує також зміну кількості всередині масиву.
watch(cart, (items) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(items.map(({ id, quantity }) => ({ id, quantity })))) }
  catch { /* Сайт продовжує працювати, навіть якщо сховище недоступне. */ }
}, { deep: true })
const cartOpen = ref(false)
const checkout = ref(false)
const promo = ref('')
const promoApplied = ref(false)
const promoMessage = ref('')
const orderSuccess = ref(false)
const toast = ref('')
let toastTimer
// computed пов'язує товари з їхньою кількістю і автоматично оновлює суми.
const cartItems = computed(() => cart.value.map((entry) => ({ product: products.find((product) => product.id === entry.id), quantity: entry.quantity })).filter((entry) => entry.product))
const cartCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
const cartTotal = computed(() => cartItems.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0))
const discountAmount = computed(() => promoApplied.value ? Math.round(cartTotal.value * 0.1 * 100) / 100 : 0)
const finalTotal = computed(() => cartTotal.value - discountAmount.value)
function applyPromo() {
  if (promo.value.trim().toUpperCase() === 'RETRO10') { promoApplied.value = true; promoMessage.value = 'Промокод застосовано: знижка 10%.' }
  else { promoApplied.value = false; promoMessage.value = 'Неправильний промокод. Спробуйте ще раз.' }
}
function cancelPromo() { promo.value = ''; promoApplied.value = false; promoMessage.value = '' }
function clearCart() { cart.value = []; cancelPromo(); checkout.value = false }
function submitOrder() {
  if (!cart.value.length) return
  clearCart()
  cartOpen.value = false
  orderSuccess.value = true
}
function addToCart(product) {
  const item = cart.value.find((entry) => entry.id === product.id)
  if (item) item.quantity++
  else cart.value.push({ id: product.id, quantity: 1 })
  toast.value = `«${product.name}» додано до кошика`
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => { toast.value = '' }, 2500)
}
function changeQuantity(id, amount) {
  const item = cart.value.find((entry) => entry.id === id)
  if (!item) return
  item.quantity += amount
  if (item.quantity <= 0) removeFromCart(id)
}
function removeFromCart(id) { cart.value = cart.value.filter((item) => item.id !== id) }
</script>

<template>
  <AppHeader :cart-count="cartCount" @open-cart="cartOpen = true" />
  <main id="home">
    <section class="container home-hero">
      <div class="hero-copy"><p class="eyebrow"><span class="eyebrow-line"></span> МІСЦЕ ЗУСТРІЧІ ПОКОЛІНЬ</p><h1>Легендарні консолі.<span>Незабутні ігри.</span></h1><p class="hero-lead">Повернись до ігор, з яких усе починалось. Ретро-консолі PlayStation, Xbox та культові відеоігри в одному місці.</p><div class="hero-actions"><a class="button button-primary" href="#catalog">Перейти до каталогу <span aria-hidden="true">↗</span></a></div><p class="hero-small">ДЛЯ ТИХ, ХТО ПАМ’ЯТАЄ ПЕРШИЙ ЗАПУСК</p></div>
      <div class="hero-art"><div class="hero-art-top"><span>PLAYER 01</span><span>EST. 1994 — 2012</span></div><img :src="heroImage" alt="Консоль PlayStation 1"><div class="hero-art-bottom"><span>THE ORIGINAL<br><strong>PLAY NEVER ENDS.</strong></span><span class="hero-number">01 / 22</span></div></div>
    </section>
    <section id="catalog" class="container catalog-section"><div class="section-heading"><div><p class="eyebrow"><span class="eyebrow-line"></span> ОБЕРИ СВОЮ ІСТОРІЮ</p><h2>Каталог легенд<span class="accent-dot">.</span></h2></div><p class="section-intro">Консолі та ігри, до яких хочеться повертатися знову і знову.</p></div><ProductFilters v-model:search="search" v-model:category="category" v-model:platform="platform" v-model:sort="sort" :count="filteredProducts.length" @reset="resetFilters" /><!-- v-if показує порожній стан, v-for малює знайдені картки. --><div v-if="filteredProducts.length" class="product-grid"><ProductCard v-for="product in filteredProducts" :key="product.id" :product="product" @add-to-cart="addToCart" /></div><div v-else class="empty-results"><p>За вашим запитом нічого не знайдено</p><button class="text-button" type="button" @click="resetFilters">Скинути фільтри ↺</button></div></section>
    <section class="container reasons-section"><div class="section-heading"><div><p class="eyebrow"><span class="eyebrow-line"></span> НАЗАД ДО ВИТОКІВ</p><h2>Чому RETRO LAB STORE<span class="accent-dot">.</span></h2></div></div><div class="reason-grid"><div><span>01 /</span><h3>Культові консолі</h3><p>Знакові пристрої, що змінили світ ігор.</p></div><div><span>02 /</span><h3>Легендарні ігри</h3><p>Історії та персонажі, які залишаються з нами.</p></div><div><span>03 /</span><h3>Зручний каталог</h3><p>Улюблені покоління та платформи поруч.</p></div><div><span>04 /</span><h3>Чиста ностальгія</h3><p>Той самий дух класичного геймінгу.</p></div></div></section>
    <section id="about" class="container about-section"><div><p class="eyebrow"><span class="eyebrow-line"></span> ПРО НАС</p><h2>Ігри минають.<br><span>Спогади залишаються.</span></h2></div><div><p>RETRO LAB STORE — навчальний проєкт для тих, хто любить історію відеоігор і хоче знову відчути магію знайомих світів.</p><p>Від першої PlayStation до появи Xbox: кожне покоління подарувало нам нові історії, друзів і незабутні пригоди.</p><p class="about-note">Ціни умовні. Сайт створено для демонстрації можливостей Vue.js.</p></div></section>
  </main>
  <AppFooter />
  <p v-if="toast" class="toast" role="status">{{ toast }}</p>
  <div v-if="orderSuccess" class="success-message" role="status"><span>Дякуємо! Ваше демонстраційне замовлення успішно оформлено</span><button type="button" aria-label="Закрити повідомлення" @click="orderSuccess = false">×</button></div>
  <ShoppingCart v-if="cartOpen" v-model:promo="promo" :items="cartItems" :count="cartCount" :total="cartTotal" :discount="discountAmount" :final-total="finalTotal" :promo-applied="promoApplied" :promo-message="promoMessage" :checkout="checkout" @close="cartOpen = false; checkout = false" @increase="changeQuantity($event, 1)" @decrease="changeQuantity($event, -1)" @remove="removeFromCart" @clear="clearCart" @apply-promo="applyPromo" @cancel-promo="cancelPromo" @checkout="checkout = true" @back="checkout = false" @submit-order="submitOrder" @keydown.esc.window="cartOpen = false; checkout = false" />
</template>
