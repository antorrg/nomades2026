import { frontPageService } from '../../shared/dependencies'
import { Validator } from '../../shared/middlewares/Validator'
import * as sch from './frontPageSchema'

export async function getAllFrontPages() {
    return await frontPageService.getAll()
}

export async function getAllFrontPagesEnabled() {
    return await frontPageService.getAllEnabled()
}

export async function getFrontPageById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await frontPageService.getById(id)
}

export async function getFrontPageByIdEnabled(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await frontPageService.getByIdEnabled(id)
}

export async function createFrontPage(data: any) {
    const parsed = Validator.zodValidator(data, sch.createFrontPage)
    return await frontPageService.save(parsed as any)
}

export async function updateFrontPage(data: any) {
    const parsed = Validator.zodValidator(data, sch.updateFrontPage)
    const { id, rest } = Validator.splitObjectProps(parsed, ['id'])
    return await frontPageService.update(id, rest as any)
}

export async function deleteFrontPage(data: any) {
    const { id, saver } = Validator.zodValidator(data, sch.deleteFrontPage)
    return await frontPageService.delete(id, saver)
}
