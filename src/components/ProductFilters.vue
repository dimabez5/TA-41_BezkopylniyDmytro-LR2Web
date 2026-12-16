<script setup>
defineProps({ search: String, category: String, platform: String, sort: String, count: Number, categories: Array, platforms: Array })
defineEmits(['update:search', 'update:category', 'update:platform', 'update:sort', 'reset'])
</script>
<template>
  <div class="filters">
    <!-- v-model у батьківському компоненті отримує оновлення через emit. -->
    <label class="filter-search"><span>Пошук</span><input :value="search" type="search" placeholder="Назва товару..." @input="$emit('update:search', $event.target.value)"></label>
    <label><span>Категорія</span><select :value="category" @change="$emit('update:category', $event.target.value)"><option value="">Усі товари</option><option v-for="item in categories" :key="item">{{ item }}</option></select></label>
    <label><span>Платформа</span><select :value="platform" @change="$emit('update:platform', $event.target.value)"><option value="">Усі платформи</option><option v-for="item in platforms" :key="item">{{ item }}</option></select></label>
    <label><span>Сортування</span><select :value="sort" @change="$emit('update:sort', $event.target.value)"><option value="default">За замовчуванням</option><option value="asc">Від дешевих до дорогих</option><option value="desc">Від дорогих до дешевих</option><option value="name">За назвою від А до Я</option></select></label>
    <div class="filter-meta"><p>Знайдено товарів: <strong>{{ count }}</strong></p><button type="button" class="text-button" @click="$emit('reset')">Скинути фільтри ↺</button></div>
  </div>
</template>
