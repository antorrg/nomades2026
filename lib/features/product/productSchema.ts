import { z } from 'zod'
import { zBoolean } from '../../shared/middlewares/Validator'

export const createProduct = z.object({
    picture: z.string(),
    title: z.string().min(2, 'El título es muy corto'),
    infoHeader: z.string().min(2, 'La info cabecera es muy corta'),
    infoBody: z.string().min(2, 'La info cuerpo es muy corta'),
    enabled: zBoolean,
    items: z.array(z.object({
        text: z.string().min(2, 'El texto del item es muy corto'),
        picture: z.string()
    }))
})

export const updateProduct = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    picture: z.string(),
    title: z.string().min(2, 'El título es muy corto'),
    infoHeader: z.string().min(2, 'La info cabecera es muy corta'),
    infoBody: z.string().min(2, 'La info cuerpo es muy corta'),
    enabled: zBoolean,
    useImg: zBoolean,
    saver: zBoolean
})

export const updateItem = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    picture: z.string(),
    text: z.string().min(2, 'El texto del item es muy corto'),
    enabled: zBoolean,
    useImg: zBoolean,
    saver: zBoolean
})

export const deleteProduct = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    saver: zBoolean
})

export const deleteItem = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    saver: zBoolean
})

export const uuidValidate = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido')
})
