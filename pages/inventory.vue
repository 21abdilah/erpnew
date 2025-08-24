<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold">Manajemen Inventory</h1>

    <!-- Form Produk -->
    <ProductForm
      :form="form"
      :editMode="editMode"
      @save="saveProduct"
      @cancel="cancelEdit"
    />

    <!-- List Produk -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @edit="editProduct"
        @delete="deleteProduct"
      />
    </div>
  </div>
</template>

<script setup>
import ProductForm from "@/components/ProductForm.vue";
import ProductCard from "@/components/ProductCardIn.vue";
import { useSupabase } from "@/composables/useSupabase";
const supabase = useSupabase()
const products = ref([]);
const editMode = ref(false);
const currentId = ref(null);
const form = ref({ name: "", price: 0, stock: 0 });

onMounted(fetchProducts);

async function fetchProducts() {
  let { data, error } = await supabase.from("products").select("*").order("id");
  if (!error) products.value = data;
}

async function saveProduct() {
  if (!form.value.name || !form.value.price) return alert("Lengkapi data!");

  if (editMode.value) {
    let { error } = await supabase
      .from("products")
      .update({ ...form.value })
      .eq("id", currentId.value);

    if (!error) {
      alert("Produk berhasil diupdate");
      cancelEdit();
      fetchProducts();
    }
  } else {
    let { error } = await supabase.from("products").insert([form.value]);
    if (!error) {
      alert("Produk berhasil ditambahkan");
      form.value = { name: "", price: 0, stock: 0 };
      fetchProducts();
    }
  }
}

function editProduct(p) {
  editMode.value = true;
  currentId.value = p.id;
  form.value = { name: p.name, price: p.price, stock: p.stock };
}

function cancelEdit() {
  editMode.value = false;
  currentId.value = null;
  form.value = { name: "", price: 0, stock: 0 };
}

async function deleteProduct(id) {
  if (!confirm("Yakin hapus produk ini?")) return;
  let { error } = await supabase.from("products").delete().eq("id", id);
  if (!error) {
    alert("Produk berhasil dihapus");
    fetchProducts();
  }
}
</script>
