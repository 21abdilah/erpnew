<template>
  <div class="bg-white p-4 rounded-lg shadow-md">
    <h3 class="text-lg font-bold mb-2">{{ title }}</h3>
    <LineChart v-if="type === 'line'" :chart-data="chartData" :chart-options="chartOptions" />
    <BarChart v-else :chart-data="chartData" :chart-options="chartOptions" />
  </div>
</template>

<script setup>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement
} from 'chart.js'
import { Line as LineChart, Bar as BarChart } from 'vue-chartjs'

ChartJS.register(Title, Tooltip, Legend, LineElement, BarElement, CategoryScale, LinearScale, PointElement)

defineProps({
  title: String,
  type: { type: String, default: 'bar' },
  chartData: Object,
  chartOptions: Object
})
</script>
