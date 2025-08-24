<template>
  <div class="bg-white shadow rounded p-4 border">
    <h3 class="font-semibold">Invoice #{{ invoice.id }}</h3>
    <p class="text-sm">Tanggal: {{ invoice.date }}</p>
    <p class="text-sm">Customer: {{ invoice.customer }}</p>
    <p class="font-bold mt-2">Total Bayar: Rp {{ invoice.total }}</p>
  </div>
</template>

<script setup>
defineProps({ invoice: Object })
</script>
