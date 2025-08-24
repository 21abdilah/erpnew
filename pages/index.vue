<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold">Dashboard</h1>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <KPIWidget title="Total Produk" :value="productsCount" />
      <KPIWidget title="Total Penjualan Hari Ini" :value="todaySales" />
      <KPIWidget title="Total Pengeluaran Hari Ini" :value="todayExpenses" />
    </div>
  </div>
</template>

<script setup>
import KPIWidget from '~/components/KPIWidget.vue'
import { useSupabase } from '@/composables/useSupabase'

const supabase = useSupabase()

const productsCount = ref(0)
const todaySales = ref(0)
const todayExpenses = ref(0)

onMounted(async () => {
  // ✅ Total Produk
  const { count: pc, error: prodErr } = await supabase
    .from('products')
    .select('*', { count: 'exact', head: true })
  if (prodErr) console.error("❌ Produk error:", prodErr)
  productsCount.value = pc ?? 0

  // ✅ Penjualan Hari Ini
  const today = new Date().toISOString().split('T')[0]
  const { data: sales, error: salesErr } = await supabase
    .from('sales')
    .select('total, created_at')
    .gte('created_at', today)

  if (salesErr) console.error("❌ Sales error:", salesErr)
  todaySales.value = sales?.reduce((sum, s) => sum + Number(s.total), 0) ?? 0

  // ✅ Pengeluaran Hari Ini
  const { data: expenses, error: expErr } = await supabase
    .from('expenses')
    .select('amount, date')
    .gte('date', today)

  if (expErr) console.error("❌ Expenses error:", expErr)
  todayExpenses.value = expenses?.reduce((sum, e) => sum + Number(e.amount), 0) ?? 0
})
</script>
