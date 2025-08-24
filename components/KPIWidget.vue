<template>
  <div class="p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-md flex flex-col items-center justify-center">
    <h2 class="text-sm text-gray-500 dark:text-gray-400">{{ title }}</h2>
    <p class="text-2xl font-bold text-gray-900 dark:text-white mt-2">
      {{ formattedValue }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  value: {
    type: [Number, String],
    default: 0
  }
})

// Format angka biar ada pemisah ribuan
const formattedValue = computed(() => {
  if (typeof props.value === 'number') {
    return new Intl.NumberFormat('id-ID').format(props.value)
  }
  return props.value
})
</script>
