<template>
  <div style="max-width:400px; margin:40px auto; text-align:center;">
    <h2>Página de Login</h2>
    <form @submit.prevent="onSubmit">
      <input v-model="username" placeholder="Usuario" /><br /><br />
      <input type="password" v-model="password" placeholder="Contraseña" /><br /><br />
      <button>Entrar</button>
      <p v-if="error" style="color:red">{{ error }}</p>
    </form>
  </div>
</template>

<script>
import { ref } from 'vue'
import auth from '../services/auth'
import { useRouter } from 'vue-router'

export default {
  setup() {
    const username = ref('')
    const password = ref('')
    const error = ref(null)
    const router = useRouter()

    const onSubmit = async () => {
      try {
        await auth.login(username.value, password.value)
        router.push('/products')
      } catch (err) {
        error.value = err.message
      }
    }

    return { username, password, error, onSubmit }
  }
}
</script>
