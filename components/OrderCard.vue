<template>
  <div class="bg-white shadow rounded p-4">
    <h3 class="font-semibold">Order #{{ order.id }}</h3>
    <p class="text-sm text-gray-500">{{ order.date }}</p>
    <ul class="mt-2">
      <li v-for="item in order.items" :key="item.id">
        {{ item.name }} x{{ item.qty }} - Rp {{ item.price * item.qty }}
      </li>
    </ul>
    <p class="font-bold mt-2">Total: Rp {{ order.total }}</p>
  </div>
</template>

<script setup>
defineProps({ order: Object })
</script>
