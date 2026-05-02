import { z } from 'zod'
import {zBoolean} from '../../shared/middlewares/Validator'
import { uuidv7 } from 'zod/mini'

export const createUser = z.object({
    email: z.email('Formato de email inválido'),
    password: z.string().min(7, 'La contraseña es demasiado corta (min 8)'),
})
export const updateProfile = z.object({
    userId: z.uuidv7(),
    useImg: zBoolean,
    saver: zBoolean,
    name: z.string().min(4, 'El nombre es demasiado corto (min 4)'),
    nickname: z.string().min(4, 'El apodo es demasiado corto (min 4)'),
    picture: z.string()
})
export const changePassword = z.object({
    userId: z.uuidv7(),
    password: z.string().min(7, 'La contraseña es demasiado corta (min 8)'),
    newPassword: z.string().min(7, 'La contraseña es demasiado corta (min 8)'),
})
export const changeRole = z.object({
    userId: uuidv7(),
    role: z.string()
})
export const enableDisable = z.object({
    userId: uuidv7(),
})
export const uuidValidate = z.object({
     userId: uuidv7(),
})