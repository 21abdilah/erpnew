<template>
  <aside class="w-64 h-screen bg-gray-900 text-white flex flex-col">
    <div class="p-4 font-bold text-lg">ERP System</div>
    <nav class="flex-1 space-y-2 p-2">
      <NuxtLink v-for="item in menu" :key="item.path" :to="item.path"
        class="block p-2 rounded hover:bg-gray-700">
        {{ item.label }}
      </NuxtLink>
    </nav>
  </aside>
</template>

<script setup>
const menu = [
  { label: "Dashboard", path: "/" },
  { label: "Products", path: "/products" },
  { label: "Sales", path: "/sales" },
  { label: "Inventory", path: "/inventory" },
  { label: "Finance", path: "/finance" },
  { label: "Reports", path: "/reports" },
  { label: "HR", path: "/hr" },
]
</script>
