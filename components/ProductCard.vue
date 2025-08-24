<template>
  <div @click="$emit('add-to-cart', product)"
    class="bg-white rounded shadow hover:shadow-lg p-3 cursor-pointer transition">
    <img :src="product.image || 'https://via.placeholder.com/150'" 
         class="w-full h-32 object-cover rounded"/>
    <h3 class="font-semibold mt-2">{{ product.name }}</h3>
    <p class="text-gray-600 text-sm">{{ product.category }}</p>
    <p class="font-bold mt-1">Rp {{ product.price }}</p>
  </div>
</template>

<script setup>
defineProps({
  product: Object
})
</script>
