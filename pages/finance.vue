<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold">Keuangan</h1>

    <!-- Ringkasan -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <KPIWidget title="Total Pemasukan" :value="income" />
      <KPIWidget title="Total Pengeluaran" :value="expenses" />
      <KPIWidget title="Saldo" :value="income - expenses" />
    </div>

    <!-- Tambah Pengeluaran -->
    <div class="bg-white shadow rounded p-4">
      <h2 class="font-bold mb-2">Catat Pengeluaran</h2>
      <ExpenseForm @saved="loadData" />
    </div>
  </div>
</template>

<script setup>
import { useSupabase } from "@/composables/useSupabase";
import KPIWidget from '~/components/KPIWidget.vue'
import ExpenseForm from '~/components/ExpenseForm.vue'

const supabase = useSupabase()
const income = ref(0)
const expenses = ref(0)

async function loadData() {
  // Total pemasukan
  const { data: sales } = await supabase.from('sales').select('total')
  income.value = sales?.reduce((s, x) => s + x.total, 0) ?? 0

  // Total pengeluaran
  const { data: exps } = await supabase.from('expenses').select('amount')
  expenses.value = exps?.reduce((s, x) => s + x.amount, 0) ?? 0
}

onMounted(loadData)
</script>
