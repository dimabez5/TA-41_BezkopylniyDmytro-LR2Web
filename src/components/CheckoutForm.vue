<script setup>
import { reactive, ref } from 'vue'
const emit = defineEmits(['back', 'submit-order'])
// v-model пов'язує поля з реактивними даними; персональні дані не зберігаються.
const form = reactive({ firstName: '', lastName: '', phone: '', email: '', city: '', branch: '', payment: '', comment: '' })
const errors = ref({})
function submit() {
  const next = {}
  for (const [key, label] of Object.entries({ firstName: 'ім’я', lastName: 'прізвище', phone: 'номер телефону', email: 'електронну пошту', city: 'місто', branch: 'відділення або поштомат', payment: 'спосіб оплати' })) {
    if (!form[key].trim()) next[key] = `Вкажіть ${label}`
  }
  if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Введіть коректну електронну пошту'
  const phone = form.phone.trim()
  if (phone && (!/^[+\d\s()\-]+$/.test(phone) || !/^(?:\+?38)?0\d{9}$/.test(phone.replace(/[\s()\-]/g, '')))) next.phone = 'Введіть український номер телефону, наприклад +380 67 123 45 67'
  errors.value = next
  if (!Object.keys(next).length) emit('submit-order')
}
</script>
<template>
  <form class="checkout-form" novalidate @submit.prevent="submit"><button class="text-button back-button" type="button" @click="$emit('back')">← Назад до кошика</button><h3>Оформлення замовлення</h3><p class="checkout-note">Демонстраційна форма: дані нікуди не надсилаються.</p><div class="checkout-grid">
    <label>Ім’я<input v-model="form.firstName" autocomplete="given-name" :aria-invalid="!!errors.firstName"><small v-if="errors.firstName">{{ errors.firstName }}</small></label>
    <label>Прізвище<input v-model="form.lastName" autocomplete="family-name" :aria-invalid="!!errors.lastName"><small v-if="errors.lastName">{{ errors.lastName }}</small></label>
    <label>Номер телефону<input v-model="form.phone" type="tel" autocomplete="tel" placeholder="+380" :aria-invalid="!!errors.phone"><small v-if="errors.phone">{{ errors.phone }}</small></label>
    <label>Електронна пошта<input v-model="form.email" type="email" autocomplete="email" :aria-invalid="!!errors.email"><small v-if="errors.email">{{ errors.email }}</small></label>
    <label>Місто<input v-model="form.city" autocomplete="address-level2" :aria-invalid="!!errors.city"><small v-if="errors.city">{{ errors.city }}</small></label>
    <label>Відділення або поштомат Нової пошти<input v-model="form.branch" :aria-invalid="!!errors.branch"><small v-if="errors.branch">{{ errors.branch }}</small></label>
    <label class="wide-field">Спосіб оплати<select v-model="form.payment" :aria-invalid="!!errors.payment"><option value="">Оберіть спосіб оплати</option><option>Карткою при отриманні</option><option>Готівкою при отриманні</option></select><small v-if="errors.payment">{{ errors.payment }}</small></label>
    <label class="wide-field">Коментар до замовлення <span>(необов’язково)</span><textarea v-model="form.comment" rows="3"></textarea></label>
  </div><button class="button button-primary checkout-submit" type="submit">Підтвердити замовлення ↗</button></form>
</template>
