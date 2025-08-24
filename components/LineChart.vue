<template>
  <canvas ref="canvas"></canvas>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { Chart, LineController, LineElement, PointElement, LinearScale, Title, CategoryScale } from 'chart.js'

Chart.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale)

const props = defineProps({ labels: Array, data: Array })
const canvas = ref(null)

onMounted(() => {
  new Chart(canvas.value, {
    type: 'line',
    data: {
      labels: props.labels,
      datasets: [{
        label: 'Harian',
        data: props.data,
        borderColor: 'blue',
        fill: false
      }]
    }
  })
})
</script>
