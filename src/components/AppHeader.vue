<script setup>
defineProps({ disabled: Boolean, cartCount: { type: Number, required: true } })
defineEmits(['open-cart'])
</script>
<template>
  <header class="site-header"><div class="container site-nav">
    <a class="brand" href="#home" aria-label="RETRO LAB STORE — головна"><span class="brand-mark">R<span class="brand-dot">.</span></span><span>RETRO LAB <b>STORE</b></span></a>
    <nav class="nav-links" aria-label="Основна навігація"><a class="nav-link" href="#home">Головна</a><a class="nav-link" href="#catalog">Каталог</a><a class="nav-link" href="#about">Про магазин</a></nav>
    <button class="cart-trigger" :disabled="disabled" type="button" @click="$emit('open-cart')" :aria-label="`Відкрити кошик, товарів: ${cartCount}`"><span aria-hidden="true">▱</span> <span class="cart-label">Кошик</span><span class="cart-count">{{ cartCount }}</span></button>
  </div></header>
</template>
