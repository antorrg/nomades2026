import { videoRepository } from './VideoRepository'
import { IVideo } from './Video.interfaces'
import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

type VideoRepositoryType = typeof videoRepository 

export class VideoService {
    private repository:VideoRepositoryType

    constructor(
        repository: VideoRepositoryType
    ) {
        this.repository = repository
    }

    private mapToPublic(record: any): IVideo {
        return {
            id: record.id,
            type: record.type,
            url: record.url,
            title: record.title,
            text: record.text,
            enabled: record.enabled
        }
    }

    async save(data: {type: "facebook" | "instagram" | "youtube"; title: string; url: string; text:string, enabled: boolean}): Promise<IVideo> {
        try {
            const id = UuidHandler.idCreator()
            const newElement = await this.repository.create({ id, type: data.type, title: data.title, url: data.url, text:data.text, enabled:data.enabled })
            return this.mapToPublic(newElement)
        } catch (error) {
            return processAndThrow(error, 'Error creando video')
        }
    }

    async update(
        id: string,
        data: { type: "facebook" | "instagram" | "youtube"; title: string; url: string; text:string, enabled: boolean }
    ): Promise<IVideo> {
        try {

            const item = await this.repository.update(id, {
                type: data.type,
                title: data.title,
                url: data.url,
                text: data.text,
                enabled: data.enabled,
            })


            return this.mapToPublic(item)
        } catch (error) {
            return processAndThrow(error, `Error actualizando video ${id}`)
        }
    }

    async getById(id: string): Promise<IVideo | null> {
        try {
            const item = await this.repository.getById(id)
            return item? this.mapToPublic(item) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando video ${id}`)
        }
    }

    async getAll(): Promise<IVideo[]> {
        try {
            const item = await this.repository.getAll()
            return item.map(i => this.mapToPublic(i))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo videos')
        }
    }

    async delete(id: string): Promise<string> {
        try {
            const itemFound = await this.repository.getById(id)
            if (!itemFound) throwError('Item no encontrado', ErrorCode.NOT_FOUND)

            const message = itemFound!.title

            await this.repository.delete(id)

            return `Video con título: ${message} eliminado exitosamente`
        } catch (error) {
            return processAndThrow(error, `Error eliminando video ${id}`)
        }
    }

    async getAllEnabled(): Promise<IVideo[]> {
        try {
            const items = await this.repository.getAllScoped()
            return items.map(i => this.mapToPublic(i))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo videos habilitados')
        }
    }

    async getByIdEnabled(id: string): Promise<IVideo | null> {
        try {
            const item = await this.repository.getByIdScoped(id)
            return item ? this.mapToPublic(item) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando video habilitado ${id}`)
        }
    }
}