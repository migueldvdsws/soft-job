import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export const generarHash = (password) => bcrypt.hashSync(password)
export const compararHash = (password, hash) => bcrypt.compareSync(password, hash)

export const generarToken = (payload) => jwt.sign(payload, process.env.SECRET_KEY)