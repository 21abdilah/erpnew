<template>
  <canvas ref="canvas"></canvas>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { Chart, BarController, BarElement, CategoryScale, LinearScale, Title } from 'chart.js'

Chart.register(BarController, BarElement, CategoryScale, LinearScale, Title)

const props = defineProps({ labels: Array, data: Array })
const canvas = ref(null)

onMounted(() => {
  new Chart(canvas.value, {
    type: 'bar',
    data: {
      labels: props.labels,
      datasets: [{
        label: 'Bulanan',
        data: props.data,
        backgroundColor: 'rgba(54, 162, 235, 0.7)'
      }]
    }
  })
})
</script>
