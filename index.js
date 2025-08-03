import express from 'express'
import cors from 'cors'
import router from './routes.js'
import dotenv from 'dotenv'

// Cargar variables de entorno
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000  // Puerto 3000 por defecto

// Middlewares
app.use(cors())
app.use(express.json())
app.use(router) // Sin prefijo '/api'

// Middleware de manejo de errores
app.use((err, req, res, next) => {
  const code = err.code || 500
  const message = err.message || 'Error interno del servidor'
  res.status(code).json({ message })
})

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor encendido en puerto ${PORT}`)
})
