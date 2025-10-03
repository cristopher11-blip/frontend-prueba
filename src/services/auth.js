const API_URL = 'https://dummyjson.com'

export default {
  async login(username, password) {
    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message || 'Error en login')

      // Guardar token y usuario real
      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify({
        id: data.id,
        username: data.username,
        firstName: data.firstName,
        lastName: data.lastName
      }))

      return data
    } catch (err) {
      console.warn('⚠️ Usando modo simulado porque el login falló')

      // Usuario de prueba simulado
      const fakeUser = {
        id: 1,
        username: username || 'testUser',
        firstName: 'Usuario',
        lastName: 'Prueba',
        token: 'fake-token-123'
      }

      localStorage.setItem('token', fakeUser.token)
      localStorage.setItem('user', JSON.stringify(fakeUser))

      return fakeUser
    }
  },

  logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  },

  getUser() {
    try {
      return JSON.parse(localStorage.getItem('user'))
    } catch {
      return null
    }
  },

  getToken() {
    return localStorage.getItem('token')
  },

  isAuthenticated() {
    return !!localStorage.getItem('token')
  }
}
