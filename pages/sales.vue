<template>
  <div class="p-6 space-y-6">
    <h1 class="text-2xl font-bold">Transaksi Penjualan</h1>

    <!-- Produk -->
    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
      <ProductCard
        v-for="p in products"
        :key="p.id"
        :product="p"
        @add="addProduct"
      />
    </div>

    <!-- Tambah Jasa -->
    <div class="flex gap-2">
      <input v-model="customName" type="text" placeholder="Nama Jasa"
        class="border p-2 rounded w-1/2" />
      <input v-model.number="customPrice" type="number" placeholder="Harga"
        class="border p-2 rounded w-1/4" />
      <button @click="addCustom" class="bg-green-500 text-white px-4 py-2 rounded">
        Tambah Jasa
      </button>
    </div>

    <!-- Keranjang -->
    <SalesCart :items="cart" @remove="removeItem" />

    <!-- Discount & Status -->
    <div class="flex justify-between items-center bg-gray-50 p-4 rounded shadow">
      <div class="flex items-center gap-4">
        <label>Diskon (Rp)</label>
        <input v-model.number="discount" type="number" class="border p-2 rounded w-32" />
        <label>Status</label>
        <select v-model="status" class="border p-2 rounded">
          <option value="lunas">Lunas</option>
          <option value="belum lunas">Belum Lunas</option>
        </select>
      </div>
      <div class="text-right">
        <p class="text-lg font-bold">Total: Rp {{ formatCurrency(totalAfterDiscount) }}</p>
      </div>
    </div>

    <!-- Simpan -->
    <button @click="checkout" class="bg-purple-600 text-white px-6 py-3 rounded w-full">
      Simpan Transaksi
    </button>
  </div>
</template>

<script setup>
import ProductCard from "@/components/ProductCard.vue";
import SalesCart from "@/components/SalesCart.vue";
import { useSupabase } from "@/composables/useSupabase";

const supabase = useSupabase()
const products = ref([]);
const cart = ref([]);
const discount = ref(0);
const status = ref("belum lunas");
const customName = ref("");
const customPrice = ref(0);

onMounted(async () => {
  let { data, error } = await supabase.from("products").select("*");
  if (!error) products.value = data;
});

const addProduct = (product) => {
  cart.value.push({
    product_id: product.id,
    item_name: product.name,
    price: product.price,
    quantity: 1,
  });
};

const addCustom = () => {
  if (!customName.value || !customPrice.value) return;
  cart.value.push({
    product_id: null,
    item_name: customName.value,
    price: customPrice.value,
    quantity: 1,
  });
  customName.value = "";
  customPrice.value = 0;
};

const removeItem = (i) => {
  cart.value.splice(i, 1);
};

const total = computed(() =>
  cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
);
const totalAfterDiscount = computed(() => total.value - discount.value);

const formatCurrency = (num) =>
  new Intl.NumberFormat("id-ID").format(num);

const checkout = async () => {
  if (cart.value.length === 0) return alert("Keranjang kosong!");

  const { data: sale, error: saleError } = await supabase
    .from("sales")
    .insert([
      {
        customer_name: "Umum",
        total: totalAfterDiscount.value,
        discount: discount.value,
        status: status.value,
      },
    ])
    .select()
    .single();

  if (saleError) return alert("Gagal simpan transaksi");

  for (let item of cart.value) {
    await supabase.from("sales_items").insert([
      {
        sale_id: sale.id,
        product_id: item.product_id,
        item_name: item.item_name,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.price * item.quantity,
      },
    ]);
  }

  alert("Transaksi berhasil disimpan!");
  cart.value = [];
  discount.value = 0;
};
</script>
