<script setup>
import CartItem from './CartItem.vue'
import { formatPrice } from '../data/products'
defineProps({ items: Array, count: Number, total: Number })
defineEmits(['close', 'increase', 'decrease', 'remove', 'clear'])
</script>
<template>
  <div class="cart-overlay" @click.self="$emit('close')"><aside class="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title"><div class="cart-header"><div><p class="eyebrow">ТВОЯ КОЛЕКЦІЯ</p><h2 id="cart-title">Ваш кошик <span>({{ count }})</span></h2></div><button class="close-button" type="button" aria-label="Закрити кошик" @click="$emit('close')">×</button></div>
    <div v-if="!items.length" class="cart-empty"><span aria-hidden="true">▱</span><h3>Ваш кошик поки порожній</h3><p>Саме час знайти щось легендарне.</p><button class="button button-primary" type="button" @click="$emit('close')">Перейти до покупок</button></div>
    <template v-else><div class="cart-list"><CartItem v-for="item in items" :key="item.product.id" :item="item" @increase="$emit('increase', $event)" @decrease="$emit('decrease', $event)" @remove="$emit('remove', $event)" /></div><div class="cart-summary"><div class="summary-line"><span>Товарів</span><strong>{{ count }}</strong></div><div class="summary-line"><span>Проміжна сума</span><strong>{{ formatPrice(total) }}</strong></div><div class="summary-line summary-total"><span>Разом</span><strong>{{ formatPrice(total) }}</strong></div><button class="text-button clear-cart" type="button" @click="$emit('clear')">Очистити кошик</button></div></template>
  </aside></div>
</template>
