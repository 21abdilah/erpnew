<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Produk & Jasa</h1>
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup>
import ProductCard from '~/components/ProductCard.vue'
import { useSupabase } from "@/composables/useSupabase";
const supabase = useSupabase()
const products = ref([])

onMounted(async () => {
  const { data, error } = await supabase.from('products').select('*')
  if (!error) products.value = data
})
</script>
