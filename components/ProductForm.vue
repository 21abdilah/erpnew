<template>
  <div class="bg-white shadow rounded p-4 space-y-3">
    <h2 class="font-semibold">{{ editMode ? "Edit Produk" : "Tambah Produk" }}</h2>

    <input v-model="form.name" type="text" placeholder="Nama Produk"
      class="border p-2 rounded w-full" />
    <input v-model.number="form.price" type="number" placeholder="Harga"
      class="border p-2 rounded w-full" />
    <input v-model.number="form.stock" type="number" placeholder="Stok"
      class="border p-2 rounded w-full" />
    <input v-model="form.category" type="text" placeholder="Kategori"
      class="border p-2 rounded w-full" />
    <input v-model="form.image" type="text" placeholder="URL Gambar"
      class="border p-2 rounded w-full" />

    <div class="flex gap-2">
      <button @click="$emit('save')" class="bg-blue-600 text-white px-4 py-2 rounded">
        {{ editMode ? "Update" : "Simpan" }}
      </button>
      <button v-if="editMode" @click="$emit('cancel')"
        class="bg-gray-500 text-white px-4 py-2 rounded">
        Batal
      </button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  form: Object,
  editMode: Boolean
});
</script>
s