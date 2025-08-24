<template>
  <form @submit.prevent="$emit('submit', form)" class="bg-white p-4 rounded shadow flex flex-col gap-3">
    <h2 class="font-bold">Tambah Pengeluaran</h2>
    <input v-model="form.name" placeholder="Nama pengeluaran" class="border p-2 rounded"/>
    <input v-model="form.amount" type="number" placeholder="Jumlah (Rp)" class="border p-2 rounded"/>
    <textarea v-model="form.notes" placeholder="Catatan" class="border p-2 rounded"></textarea>
    <button type="submit" class="bg-red-600 text-white p-2 rounded hover:bg-red-700">Simpan</button>
  </form>
</template>

<script setup>
const form = reactive({
  name: "",
  amount: 0,
  notes: ""
})
</script>
