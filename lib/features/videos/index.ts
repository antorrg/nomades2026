import { videoService } from '../../shared/dependencies'
import { Validator } from '../../shared/middlewares/Validator'
import * as sch from './videoSchema'

export async function getAllVideos() {
    return await videoService.getAll()
}

export async function getAllVideosEnabled() {
    return await videoService.getAllEnabled()
}

export async function getVideoById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await videoService.getById(id)
}

export async function getVideoByIdEnabled(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await videoService.getByIdEnabled(id)
}

export async function createVideo(data: any) {
    const parsed = Validator.zodValidator(data, sch.createVideo)
    return await videoService.save(parsed as any)
}

export async function updateVideo(data: any) {
    const parsed = Validator.zodValidator(data, sch.updateVideo)
    const { id, rest } = Validator.splitObjectProps(parsed, ['id'])
    return await videoService.update(id, rest as any)
}

export async function deleteVideo(data: any) {
    const { id } = Validator.zodValidator(data, sch.deleteVideo)
    return await videoService.delete(id)
}
