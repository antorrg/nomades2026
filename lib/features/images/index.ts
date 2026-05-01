import { imageDbService } from '../../shared/dependencies'
import { Validator } from '../../shared/middlewares/Validator'
import * as sch from './imageSchema'

export async function getAllImages() {
    return await imageDbService.getAll()
}

export async function getImageById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await imageDbService.getById(id)
}

export async function saveImage(data: any) {
    const parsed = Validator.zodValidator(data, sch.createImage)
    return await imageDbService.save(parsed as any)
}

export async function deleteImageById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await imageDbService.deleteById(id)
}

export async function deleteImageByUrl(data: any) {
    const { imageUrl } = Validator.zodValidator(data, sch.deleteByUrl)
    return await imageDbService.deletebyUrl(imageUrl)
}
