<template>
  <div style="max-width:600px; margin:40px auto; text-align:center;">
    <button @click="$router.push('/products')" style="margin-bottom:20px;">⬅ Volver</button>

    <div v-if="loading">Cargando producto...</div>

    <div v-else-if="product">
      <h2>{{ product.title }}</h2>
      <img :src="product.thumbnail" alt="imagen" style="max-width:300px; border:1px solid #ccc; margin:10px auto;" />
      <p><strong>Precio:</strong> ${{ product.price }}</p>
      <p><strong>Categoría:</strong> {{ product.category }}</p>
      <p><strong>Stock:</strong> {{ product.stock }}</p>
      <p><strong>Rating:</strong>  {{ product.rating }}</p>
      <p><strong>Descripción:</strong> {{ product.description }}</p>
    </div>

    <div v-else>
      <p>No se encontró el producto.</p>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue"
import { useRoute } from "vue-router"

export default {
  setup() {
    const route = useRoute()
    const product = ref(null)
    const loading = ref(true)

    const fetchProduct = async () => {
      try {
        const res = await fetch(`https://dummyjson.com/products/${route.params.id}`)
        product.value = await res.json()
      } catch (err) {
        console.error("Error cargando producto:", err)
      } finally {
        loading.value = false
      }
    }

    onMounted(fetchProduct)

    return { product, loading }
  }
}
</script>
