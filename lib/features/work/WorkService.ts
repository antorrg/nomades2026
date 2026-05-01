import { workRepository } from './WorkRepository'
import { IWork } from './Work.interfaces'
import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

type WorkRepositoryType = typeof workRepository

export class WorkService {
    private workRepository: WorkRepositoryType
    private handleSingleReuse: (url: string) => Promise<string>
    private syncImageOnUpdate: (url: string, saver: boolean) => Promise<string>

    constructor(
        workRepository: WorkRepositoryType,
        handleSingleReuse: (url: string) => Promise<string>,
        syncImageOnUpdate: (url: string, saver: boolean) => Promise<string>,
    ) {
        this.workRepository = workRepository
        this.handleSingleReuse = handleSingleReuse
        this.syncImageOnUpdate = syncImageOnUpdate
    }

    private mapToPublic(record: any): IWork {
        return {
            id: record.id,
            picture: record.picture,
            title: record.title,
            text: record.text,
            enabled: record.enabled,
        }
    }

    async save(data: { picture: string; title: string; text: string; useImg: boolean }): Promise<IWork> {
        try {
            const id = UuidHandler.idCreator()
            const work = await this.workRepository.create({ id, picture: data.picture, title: data.title, text: data.text })
            if (data.useImg) {
                await this.handleSingleReuse(data.picture)
            }
            return this.mapToPublic(work)
        } catch (error) {
            return processAndThrow(error, 'Error creando work')
        }
    }

    async update(
        id: string,
        data: { picture: string; title: string; text: string; enabled: boolean; useImg: boolean; saver: boolean }
    ): Promise<IWork> {
        try {
            const workFound = await this.workRepository.getById(id)
            if (!workFound) throwError('Item no encontrado', ErrorCode.NOT_FOUND)

            let newPictureUrl: string | undefined
            let oldPictureUrl: string | undefined
            let pictureChanged = false

            if (data.useImg) {
                newPictureUrl = data.picture
            }
            if (workFound!.picture !== data.picture) {
                oldPictureUrl = workFound!.picture ?? undefined
                pictureChanged = true
            }

            const work = await this.workRepository.update(id, {
                picture: data.picture,
                title: data.title,
                text: data.text,
                enabled: data.enabled,
            })

            if (data.useImg && newPictureUrl) {
                await this.handleSingleReuse(newPictureUrl)
            }
            if (pictureChanged && oldPictureUrl !== undefined) {
                await this.syncImageOnUpdate(oldPictureUrl, data.saver)
            }

            return this.mapToPublic(work)
        } catch (error) {
            return processAndThrow(error, `Error actualizando work ${id}`)
        }
    }

    async getById(id: string): Promise<IWork | null> {
        try {
            const work = await this.workRepository.getById(id)
            return work ? this.mapToPublic(work) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando work ${id}`)
        }
    }

    async getAll(): Promise<IWork[]> {
        try {
            const works = await this.workRepository.getAll()
            return works.map(w => this.mapToPublic(w))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo works')
        }
    }

    async delete(id: string, saver: boolean = false): Promise<string> {
        try {
            const workFound = await this.workRepository.getById(id)
            if (!workFound) throwError('Item no encontrado', ErrorCode.NOT_FOUND)

            const message = workFound!.title
            const oldPictureUrl = workFound!.picture ?? undefined

            await this.workRepository.delete(id)

            if (oldPictureUrl) {
                await this.syncImageOnUpdate(oldPictureUrl, saver)
            }

            return `Item con título: ${message} eliminado exitosamente`
        } catch (error) {
            return processAndThrow(error, `Error eliminando work ${id}`)
        }
    }

    async getAllEnabled(): Promise<IWork[]> {
        try {
            const works = await this.workRepository.getAllScoped()
            return works.map(w => this.mapToPublic(w))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo works habilitados')
        }
    }

    async getByIdEnabled(id: string): Promise<IWork | null> {
        try {
            const work = await this.workRepository.getByIdScoped(id)
            return work ? this.mapToPublic(work) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando work habilitado ${id}`)
        }
    }
}