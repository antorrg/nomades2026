import { z } from 'zod'

export const createImage = z.object({
    imageUrl: z.string().url('Debe ser una URL válida')
})

export const uuidValidate = z.object({
    id: z.string().uuid('El ID debe ser un UUID válido')
})

export const deleteByUrl = z.object({
    imageUrl: z.string().url('Debe ser una URL válida')
})
