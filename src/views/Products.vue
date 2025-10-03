<template>
  <div style="max-width:900px; margin:40px auto;">

    <div style="display:flex; justify-content:space-between; align-items:center;">
    <h2>📦 Lista de Productos</h2>
    <button @click="logout">🚪 Cerrar sesión</button>
    </div>

    <!-- Loader -->
    <div v-if="loading" style="text-align:center; padding:20px;">
      <p>Cargando productos...</p>
    </div>

    <!-- Tabla de productos -->
    <table v-else border="1" cellspacing="0" cellpadding="8" width="100%">
     <thead>
  <tr>
    <th>ID</th>
    <th>Título</th>
    <th>Precio</th>
    <th>Categoría</th>
    <th>Acciones</th>
  </tr>
</thead>
<tbody>
  <tr v-for="p in products" :key="p.id">
    <td>{{ p.id }}</td>
    <td>{{ p.title }}</td>
    <td>\${{ p.price }}</td>
    <td>{{ p.category }}</td>
    <td>
      <button @click="$router.push('/products/' + p.id)">👁️ Ver</button>
      <button @click="$router.push('/edit/' + p.id)">✏️ Editar</button>
      <button @click="deleteProduct(p.id)">🗑️ Eliminar</button>
    </td>
  </tr>
</tbody>


    </table>

    <!-- Paginación -->
    <div style="margin-top:20px; text-align:center;">
      <button @click="prevPage" :disabled="page === 1">⬅ Anterior</button>
      <span style="margin:0 10px;">Página {{ page }}</span>
      <button @click="nextPage" :disabled="page >= totalPages">Siguiente ➡</button>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from "vue"
import auth from "../services/auth"
import { useRouter } from "vue-router"

export default {
  setup() {
    const products = ref([])
    const page = ref(1)
    const limit = 10
    const totalPages = ref(1)
    const loading = ref(false)
    const router = useRouter()

    const fetchProducts = async () => {
      loading.value = true
      try {
        const skip = (page.value - 1) * limit
        const res = await fetch(`https://dummyjson.com/products?limit=${limit}&skip=${skip}`)
        const data = await res.json()
        products.value = data.products
        totalPages.value = Math.ceil(data.total / limit)
      } catch (err) {
        console.error("Error cargando productos:", err)
      } finally {
        loading.value = false
      }
    }

    const nextPage = () => {
      if (page.value < totalPages.value) {
        page.value++
        fetchProducts()
      }
    }

    const prevPage = () => {
      if (page.value > 1) {
        page.value--
        fetchProducts()
      }
    }

    const deleteProduct = async (id) => {
      if (!confirm("¿Seguro que quieres eliminar este producto?")) return
      try {
        await fetch(`https://dummyjson.com/products/${id}`, { method: "DELETE" })
        products.value = products.value.filter(p => p.id !== id)
        alert("Producto eliminado ✅")
      } catch (err) {
        alert("Error al eliminar producto")
      }
    }

    // 🔑 Aquí va el logout
    const logout = () => {
      auth.logout()
      router.push("/login")
    }

    onMounted(fetchProducts)

    // 👇 retornamos logout junto a lo demás
    return { products, page, totalPages, loading, nextPage, prevPage, deleteProduct, logout }
  }
}
</script>

