<script setup>
import { formatPrice } from '../data/products'
defineProps({ item: { type: Object, required: true } })
// Дочірній компонент не змінює props: усі дії передаються через emit.
defineEmits(['increase', 'decrease', 'remove'])
</script>
<template>
  <article class="cart-item"><div class="cart-item-image"><img :src="item.product.image" :alt="item.product.name"></div><div class="cart-item-info"><h3>{{ item.product.name }}</h3><p>{{ formatPrice(item.product.price) }} / шт.</p><div class="cart-item-actions"><div class="quantity"><button type="button" :aria-label="`Зменшити кількість ${item.product.name}`" @click="$emit('decrease', item.product.id)">−</button><span>{{ item.quantity }}</span><button type="button" :aria-label="`Збільшити кількість ${item.product.name}`" @click="$emit('increase', item.product.id)">+</button></div><strong>{{ formatPrice(item.product.price * item.quantity) }}</strong></div></div><button class="remove-item" type="button" :aria-label="`Видалити ${item.product.name}`" @click="$emit('remove', item.product.id)">×</button></article>
</template>
