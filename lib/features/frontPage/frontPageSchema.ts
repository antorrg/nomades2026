import { z } from 'zod'
import { zBoolean } from '../../shared/middlewares/Validator'

export const createFrontPage = z.object({
    picture: z.string(),
    title: z.string().min(2, 'El título es muy corto'),
    infoHeader: z.string().min(2, 'La info cabecera es muy corta'),
    description: z.string().min(2, 'La descripción es muy corta'),
    enabled: zBoolean,
    useImg: zBoolean
})

export const updateFrontPage = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    picture: z.string(),
    title: z.string().min(2, 'El título es muy corto'),
    infoHeader: z.string().min(2, 'La info cabecera es muy corta'),
    description: z.string().min(2, 'La descripción es muy corta'),
    enabled: zBoolean,
    useImg: zBoolean,
    saver: zBoolean
})

export const deleteFrontPage = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    saver: zBoolean
})

export const uuidValidate = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido')
})
