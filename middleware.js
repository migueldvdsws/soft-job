import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export const reportarConsulta = (req, res, next) => {
  console.log(`Consulta recibida: ${req.method} ${req.url}`)
  next()
}

export const verificarToken = (req, res, next) => {
  try {
    const Authorization = req.header('Authorization')
    if (!Authorization) throw { code: 401, message: 'Token no proporcionado' }

    const token = Authorization.split('Bearer ')[1]
    const { email } = jwt.verify(token, process.env.SECRET_KEY)
    req.email = email
    next()
  } catch (error) {
    next({ code: 401, message: 'Token inválido o expirado' })
  }
}
