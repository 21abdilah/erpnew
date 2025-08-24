<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold">Laporan</h1>

    <!-- Chart Harian -->
    <div class="bg-white shadow p-4 rounded">
      <h2 class="font-bold mb-2">Tren Harian</h2>
      <LineChart :data="daily" />
    </div>

    <!-- Chart Bulanan -->
    <div class="bg-white shadow p-4 rounded">
      <h2 class="font-bold mb-2">Rekap Bulanan</h2>
      <BarChart :data="monthly" />
    </div>
  </div>
</template>

<script setup>
import LineChart from '~/components/LineChart.vue'
import BarChart from '~/components/BarChart.vue'
import { useSupabase } from "@/composables/useSupabase";

const supabase = useSupabase()
const daily = ref([])
const monthly = ref([])

onMounted(async () => {
  // Harian
  const { data: d } = await supabase.rpc('report_daily') // pakai SQL Function
  daily.value = d ?? []

  // Bulanan
  const { data: m } = await supabase.rpc('report_monthly')
  monthly.value = m ?? []
})
</script>
