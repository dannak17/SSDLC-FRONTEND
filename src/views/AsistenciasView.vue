<template>
  <div>
    <h1>Registro de Asistencias</h1>
    <form @submit.prevent="guardar">
      <input v-model="empleado_id" placeholder="ID Empleado" />
      <input v-model="fecha" type="date" />
      <input v-model="hora_entrada" type="time" />
      <input v-model="hora_salida" type="time" />
      <button type="submit">Guardar</button>
    </form>

    <h2>Lista</h2>
    <ul>
      <li v-for="a in asistencias" :key="a.id">
        {{ a.empleado_id }} - {{ a.fecha }} - {{ a.hora_entrada }} / {{ a.hora_salida }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { getAsistencias, createAsistencia } from '@/api/asistencias'

const asistencias = ref([])
const empleado_id = ref('')
const fecha = ref('')
const hora_entrada = ref('')
const hora_salida = ref('')

async function cargar() {
  asistencias.value = await getAsistencias()
}

async function guardar() {
  await createAsistencia({
    empleado_id: empleado_id.value,
    fecha: fecha.value,
    hora_entrada: hora_entrada.value,
    hora_salida: hora_salida.value
  })
  await cargar()
}

onMounted(cargar)
</script>
