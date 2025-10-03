<template>
  <div style="max-width:500px; margin:40px auto;">
    <button @click="$router.push('/products')">⬅ Volver</button>
    <h2>{{ isEdit ? "Editar Producto" : "Crear Producto" }}</h2>

    <form @submit.prevent="onSubmit" style="display:flex; flex-direction:column; gap:10px;">
      <input v-model="title" placeholder="Título" required />
      <textarea v-model="description" placeholder="Descripción" required></textarea>
      <input v-model.number="price" type="number" placeholder="Precio" required />
      <input v-model="category" placeholder="Categoría" required />
      <input v-model.number="stock" type="number" placeholder="Stock" required />

      <button type="submit" :disabled="loading">
        {{ loading ? "Guardando..." : (isEdit ? "Actualizar" : "Crear") }}
      </button>
    </form>

    <p v-if="message" style="color:green;">{{ message }}</p>
    <p v-if="error" style="color:red;">{{ error }}</p>
  </div>
</template>

<script>
import { ref, onMounted } from "vue"
import { useRoute, useRouter } from "vue-router"

export default {
  setup() {
    const route = useRoute()
    const router = useRouter()
    const isEdit = ref(!!route.params.id)
    const title = ref("")
    const description = ref("")
    const price = ref(0)
    const category = ref("")
    const stock = ref(0)
    const loading = ref(false)
    const message = ref(null)
    const error = ref(null)

    // Si es edición, precargar datos
    const fetchProduct = async () => {
      if (isEdit.value) {
        const res = await fetch(`https://dummyjson.com/products/${route.params.id}`)
        const data = await res.json()
        title.value = data.title
        description.value = data.description
        price.value = data.price
        category.value = data.category
        stock.value = data.stock
      }
    }

    const onSubmit = async () => {
      loading.value = true
      error.value = null
      try {
        const payload = {
          title: title.value,
          description: description.value,
          price: price.value,
          category: category.value,
          stock: stock.value,
        }

        let res, data
        if (isEdit.value) {
          res = await fetch(`https://dummyjson.com/products/${route.params.id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        } else {
          res = await fetch("https://dummyjson.com/products/add", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        }

        data = await res.json()
        message.value = isEdit.value ? "Producto actualizado ✅" : "Producto creado ✅"

        setTimeout(() => {
          router.push("/products")
        }, 1500)
      } catch (err) {
        error.value = "Error al guardar producto"
      } finally {
        loading.value = false
      }
    }

    onMounted(fetchProduct)

    return { isEdit, title, description, price, category, stock, loading, message, error, onSubmit }
  },
}
</script>
