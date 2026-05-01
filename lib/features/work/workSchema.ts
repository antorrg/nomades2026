import { z } from 'zod'
import { zBoolean } from '../../shared/middlewares/Validator'

export const createWork = z.object({
    useImg: zBoolean,
    picture: z.string(),
    title: z.string().min(2, 'El título es demasiado corto (min 2)'),
    text: z.string().min(2, 'El texto es demasiado corto (min 2)'),
})

export const updateWork = z.object({
    id: z.string().uuid('Formato de id inválido'),
    useImg: zBoolean,
    saver: zBoolean,
    enabled: zBoolean,
    picture: z.string(),
    title: z.string().min(2, 'El título es demasiado corto (min 2)'),
    text: z.string().min(2, 'El texto es demasiado corto (min 2)'),
})

export const deleteWork = z.object({
    id: z.string().uuid('Formato de id inválido'),
    saver: zBoolean,
})

export const uuidValidate = z.object({
    id: z.string().uuid('Formato de id inválido'),
})
