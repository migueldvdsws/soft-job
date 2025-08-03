import express from 'express'
import { pool } from './db.js'
import { generarHash, compararHash, generarToken } from './utils.js'
import { verificarToken, reportarConsulta } from './middleware.js'

const router = express.Router()

router.use(reportarConsulta)

router.post('/usuarios', async (req, res, next) => {
  try {
    const { email, password, rol, lenguage } = req.body
    if (!email || !password || !rol || !lenguage) throw { code: 400, message: 'Todos los campos son obligatorios' }

    const passwordHash = generarHash(password)
    const consulta = 'INSERT INTO usuarios (email, password, rol, lenguage) VALUES ($1, $2, $3, $4)'
    await pool.query(consulta, [email, passwordHash, rol, lenguage])
    res.status(201).send({ message: 'Usuario registrado' })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    const consulta = 'SELECT * FROM usuarios WHERE email = $1'
    const { rows, rowCount } = await pool.query(consulta, [email])

    if (rowCount === 0) throw { code: 401, message: 'Email no registrado' }
    const usuario = rows[0]

    const passwordEsValida = compararHash(password, usuario.password)
    if (!passwordEsValida) throw { code: 401, message: 'Contraseña incorrecta' }

    const token = generarToken({ email })
    res.send({ token })
  } catch (error) {
    next(error)
  }
})

router.get('/usuarios', verificarToken, async (req, res, next) => {
  try {
    const consulta = 'SELECT email, rol, lenguage FROM usuarios WHERE email = $1'
    const { rows } = await pool.query(consulta, [req.email])
    res.send(rows)
  } catch (error) {
    next(error)
  }
})

export default router
