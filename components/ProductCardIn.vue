<template>
  <div class="p-4 border rounded shadow flex flex-col">
    <img :src="product.image || 'https://via.placeholder.com/150'" 
         class="w-full h-32 object-cover rounded mb-2"/>
    <p class="font-semibold">{{ product.name }}</p>
    <p>Kategori: {{ product.category || '-' }}</p>
    <p>Harga: Rp {{ formatCurrency(product.price) }}</p>
    <p>Stok: {{ product.stock }}</p>

    <div class="flex gap-2 mt-2">
      <button @click="$emit('edit', product)" 
              class="bg-yellow-500 text-white px-3 py-1 rounded text-sm">
        Edit
      </button>
      <button @click="$emit('delete', product.id)" 
              class="bg-red-600 text-white px-3 py-1 rounded text-sm">
        Hapus
      </button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  product: Object
});

const emit = defineEmits(["edit", "delete"]);

const formatCurrency = (num) =>
  new Intl.NumberFormat("id-ID").format(num);
</script>
