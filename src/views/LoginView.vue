<template>
  <div>
    <h1>Login</h1>
    <input v-model="email" type="email" placeholder="Correo" />
    <input v-model="password" type="password" placeholder="Contraseña" />
    <button @click="handleLogin">Ingresar</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { login, getUser } from '@/api/auth'

// Datos del formulario
const email = ref('')
const password = ref('')

async function handleLogin() {
  try {
    const data = await login(email.value, password.value)
    console.log('Login exitoso:', data)

    const user = await getUser()
    console.log('Usuario autenticado:', user)
  } catch (err) {
    console.error('Error en login', err)
  }
}
</script>
