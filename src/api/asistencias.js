import axios from './axios'

export async function getAsistencias() {
  const res = await axios.get('/asistencias', {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })
  return res.data
}

export async function createAsistencia(asistencia) {
  const res = await axios.post('/asistencias', asistencia, {
    headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
  })
  return res.data
}
