<script setup>
import { formatPrice } from '../data/products'
// Товар надходить через props, а подія передає дію батьківському компоненту.
defineProps({ product: { type: Object, required: true } })
defineEmits(['add-to-cart'])
</script>

<template>
  <article class="product-card" :class="{ 'is-xbox': product.platform === 'Xbox' }">
    <div class="product-image" :class="{ 'is-game': product.category === 'Відеоігри' }">
      <img :src="product.image" :alt="product.name" loading="lazy">
    </div>
    <div class="product-content">
      <p class="product-kicker">{{ product.platform }} <span> / </span> {{ product.category }}</p>
      <h3>{{ product.name }}</h3>
      <p class="product-description">{{ product.description }}</p>
      <p class="product-year">{{ product.year }} РІК</p>
      <div class="product-bottom"><strong>{{ formatPrice(product.price) }}</strong><button class="add-button" type="button" @click="$emit('add-to-cart', product)">До кошика <span aria-hidden="true">↗</span></button></div>
    </div>
  </article>
</template>
