<script setup>
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import ProductCard from './components/ProductCard.vue'
import { products } from './data/products'
const heroImage = import.meta.env.BASE_URL + 'images/ps1.png'
</script>

<template>
  <AppHeader :cart-count="0" />
  <main id="home">
    <section class="container home-hero">
      <div class="hero-copy"><p class="eyebrow"><span class="eyebrow-line"></span> МІСЦЕ ЗУСТРІЧІ ПОКОЛІНЬ</p><h1>Легендарні консолі.<span>Незабутні ігри.</span></h1><p class="hero-lead">Повернись до ігор, з яких усе починалось. Ретро-консолі PlayStation, Xbox та культові відеоігри в одному місці.</p><div class="hero-actions"><a class="button button-primary" href="#catalog">Перейти до каталогу <span aria-hidden="true">↗</span></a></div><p class="hero-small">ДЛЯ ТИХ, ХТО ПАМ’ЯТАЄ ПЕРШИЙ ЗАПУСК</p></div>
      <div class="hero-art"><div class="hero-art-top"><span>PLAYER 01</span><span>EST. 1994 — 2012</span></div><img :src="heroImage" alt="Консоль PlayStation 1"><div class="hero-art-bottom"><span>THE ORIGINAL<br><strong>PLAY NEVER ENDS.</strong></span><span class="hero-number">01 / 22</span></div></div>
    </section>
    <section id="catalog" class="container catalog-section"><div class="section-heading"><div><p class="eyebrow"><span class="eyebrow-line"></span> ОБЕРИ СВОЮ ІСТОРІЮ</p><h2>Каталог легенд<span class="accent-dot">.</span></h2></div><p class="section-intro">Консолі та ігри, до яких хочеться повертатися знову і знову.</p></div><div class="product-grid"><ProductCard v-for="product in products" :key="product.id" :product="product" /></div></section>
    <section class="container reasons-section"><div class="section-heading"><div><p class="eyebrow"><span class="eyebrow-line"></span> НАЗАД ДО ВИТОКІВ</p><h2>Чому RETRO LAB STORE<span class="accent-dot">.</span></h2></div></div><div class="reason-grid"><div><span>01 /</span><h3>Культові консолі</h3><p>Знакові пристрої, що змінили світ ігор.</p></div><div><span>02 /</span><h3>Легендарні ігри</h3><p>Історії та персонажі, які залишаються з нами.</p></div><div><span>03 /</span><h3>Зручний каталог</h3><p>Улюблені покоління та платформи поруч.</p></div><div><span>04 /</span><h3>Чиста ностальгія</h3><p>Той самий дух класичного геймінгу.</p></div></div></section>
    <section id="about" class="container about-section"><div><p class="eyebrow"><span class="eyebrow-line"></span> ПРО НАС</p><h2>Ігри минають.<br><span>Спогади залишаються.</span></h2></div><div><p>RETRO LAB STORE — навчальний проєкт для тих, хто любить історію відеоігор і хоче знову відчути магію знайомих світів.</p><p>Від першої PlayStation до появи Xbox: кожне покоління подарувало нам нові історії, друзів і незабутні пригоди.</p><p class="about-note">Ціни умовні. Сайт створено для демонстрації можливостей Vue.js.</p></div></section>
  </main>
  <AppFooter />
</template>
