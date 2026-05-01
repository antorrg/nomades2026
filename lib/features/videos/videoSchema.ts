import { z } from 'zod'
import { zBoolean } from '../../shared/middlewares/Validator'

const videoTypeEnum = z.enum(["facebook", "instagram", "youtube"])

export const createVideo = z.object({
    type: videoTypeEnum,
    title: z.string().min(2, 'El título es muy corto'),
    url: z.string().url('Debe ser una URL válida'),
    text: z.string().min(2, 'El texto es muy corto'),
    enabled: zBoolean
})

export const updateVideo = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido'),
    type: videoTypeEnum,
    title: z.string().min(2, 'El título es muy corto'),
    url: z.string().url('Debe ser una URL válida'),
    text: z.string().min(2, 'El texto es muy corto'),
    enabled: zBoolean
})

export const deleteVideo = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido')
})

export const uuidValidate = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido')
})
