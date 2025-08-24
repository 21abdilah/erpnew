<template>
  <div class="bg-white shadow rounded p-4">
    <h2 class="font-semibold mb-2">Keranjang</h2>
    <div v-for="(item, i) in items" :key="i"
      class="flex justify-between items-center border-b py-2">
      <div>
        <p class="font-medium">{{ item.item_name }}</p>
        <small>Qty: {{ item.quantity }} x Rp {{ formatCurrency(item.price) }}</small>
      </div>
      <div class="flex gap-2 items-center">
        <input v-model.number="item.price" type="number"
          class="border p-1 w-24 text-right" />
        <input v-model.number="item.quantity" type="number"
          class="border p-1 w-16 text-center" min="1" />
        <span class="font-semibold">Rp {{ formatCurrency(item.price * item.quantity) }}</span>
        <button @click="$emit('remove', i)" class="text-red-500">✕</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ items: Array });

const formatCurrency = (num) =>
  new Intl.NumberFormat("id-ID").format(num);
</script>
