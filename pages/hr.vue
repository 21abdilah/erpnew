<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold mb-6">HR / Karyawan</h1>

    <!-- Ringkasan -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="p-4 bg-white shadow rounded text-center">
        <h2 class="font-semibold text-gray-700">Total Karyawan</h2>
        <p class="text-2xl font-bold mt-2">{{ employees.length }}</p>
      </div>
      <div class="p-4 bg-white shadow rounded text-center">
        <h2 class="font-semibold text-gray-700">Total Gaji Hari Ini</h2>
        <p class="text-2xl font-bold mt-2">Rp {{ formatCurrency(totalDailySalary) }}</p>
      </div>
      <div class="p-4 bg-white shadow rounded text-center">
        <h2 class="font-semibold text-gray-700">Rata-rata Gaji Harian</h2>
        <p class="text-2xl font-bold mt-2">Rp {{ formatCurrency(avgDailySalary) }}</p>
      </div>
    </div>

    <!-- Daftar Karyawan -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
      <div v-for="emp in employees" :key="emp.employee_id" class="p-4 bg-white shadow rounded hover:shadow-lg transition">
        <h2 class="font-bold text-lg">{{ emp.employee_name }}</h2>
        <p class="text-gray-600 mb-1">{{ emp.position || '–' }}</p>
        <p class="text-sm text-gray-500">Gaji Hari Ini: <span class="font-semibold">Rp {{ formatCurrency(emp.daily_salary) }}</span></p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSupabase } from "@/composables/useSupabase";
const supabase = useSupabase()
const employees = ref([])

// Hitung total dan rata-rata gaji harian
const totalDailySalary = computed(() => 
  employees.value.reduce((sum, emp) => sum + (emp.daily_salary || 0), 0)
)
const avgDailySalary = computed(() => 
  employees.value.length ? Math.round(totalDailySalary.value / employees.value.length) : 0
)

const formatCurrency = (num) => new Intl.NumberFormat("id-ID").format(num)

async function loadHRData() {
  const { data, error } = await supabase.rpc('report_daily_salary')
  if (error) {
    console.error('Gagal load gaji harian:', error)
    return
  }
  employees.value = data ?? []
}

onMounted(loadHRData)
</script>
