<template>
  <div v-if="show" class="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
    <div class="bg-white p-6 rounded w-96 shadow">
      <h2 class="font-bold mb-4">{{ title }}</h2>
      <slot />
      <div class="flex justify-end gap-2 mt-4">
        <button @click="$emit('cancel')" class="px-4 py-2 bg-gray-200 rounded">Batal</button>
        <button @click="$emit('submit')" class="px-4 py-2 bg-blue-600 text-white rounded">Simpan</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  show: Boolean,
  title: String
})
</script>
