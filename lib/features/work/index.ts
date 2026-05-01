import { workService } from '../../shared/dependencies'
import { Validator } from '../../shared/middlewares/Validator'
import * as sch from './workSchema'

export async function getAllWorks() {
    return await workService.getAll()
}

export async function getAllWorksEnabled() {
    return await workService.getAllEnabled()
}

export async function getWorkById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await workService.getById(id)
}

export async function getWorkByIdEnabled(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await workService.getByIdEnabled(id)
}

export async function createWork(data: any) {
    const parsed = Validator.zodValidator(data, sch.createWork)
    return await workService.save(parsed)
}

export async function updateWork(data: any) {
    const parsed = Validator.zodValidator(data, sch.updateWork)
    const { id,rest } = Validator.splitObjectProps(parsed, ['id'])
    return await workService.update(id, rest as any)
}

export async function deleteWork(data: any) {
    const { id, saver } = Validator.zodValidator(data, sch.deleteWork)
    return await workService.delete(id, saver)
}
