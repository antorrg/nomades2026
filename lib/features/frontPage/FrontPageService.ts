import { frontPageRepository } from './FrontPageRepositoy'
import { IFrontPage } from './FrontPage.interfaces'
import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

type FrontPageRepositoryType = typeof frontPageRepository 

export class FrontPageService {
    private repository:FrontPageRepositoryType
    private handleSingleReuse: (url: string) => Promise<string>
    private syncImageOnUpdate: (url: string, saver: boolean) => Promise<string>

    constructor(
        repository: FrontPageRepositoryType,
        handleSingleReuse: (url: string) => Promise<string>,
        syncImageOnUpdate: (url: string, saver: boolean) => Promise<string>,
    ) {
        this.repository = repository
        this.handleSingleReuse = handleSingleReuse
        this.syncImageOnUpdate = syncImageOnUpdate
    }

    private mapToPublic(record: any): IFrontPage {
        return {
        id: record.id,
        picture: record.picture,
        title: record.title,
        infoHeader: record.info_header,
        description: record.description,
        enabled: record.enabled
        }
    }

    async save(data: { picture: string; title: string; infoHeader: string; description:string, enabled: boolean, useImg: boolean }): Promise<IFrontPage> {
        try {
            const id = UuidHandler.idCreator()
            const newElement = await this.repository.create({ id, picture: data.picture, title: data.title, infoHeader: data.infoHeader, description:data.description, enabled:data.enabled })
            if (data.useImg) {
                await this.handleSingleReuse(data.picture)
            }
            return this.mapToPublic(newElement)
        } catch (error) {
            return processAndThrow(error, 'Error creando frontPage')
        }
    }

    async update(
        id: string,
        data: {  picture: string; title: string; infoHeader: string; description:string, enabled: boolean, useImg: boolean, saver:boolean }
    ): Promise<IFrontPage> {
        try {
            const itemFound = await this.repository.getById(id)
            if (!itemFound) throwError('Item no encontrado', ErrorCode.NOT_FOUND)

            let newPictureUrl: string | undefined
            let oldPictureUrl: string | undefined
            let pictureChanged = false

            if (data.useImg) {
                newPictureUrl = data.picture
            }
            if (itemFound!.picture !== data.picture) {
                oldPictureUrl = itemFound!.picture ?? undefined
                pictureChanged = true
            }

            const item = await this.repository.update(id, {
                picture: data.picture,
                title: data.title,
                infoHeader: data.infoHeader,
                description: data.description,
                enabled: data.enabled,
            })

            if (data.useImg && newPictureUrl) {
                await this.handleSingleReuse(newPictureUrl)
            }
            if (pictureChanged && oldPictureUrl !== undefined) {
                await this.syncImageOnUpdate(oldPictureUrl, data.saver)
            }

            return this.mapToPublic(item)
        } catch (error) {
            return processAndThrow(error, `Error actualizando item ${id}`)
        }
    }

    async delete(id: string, saver: boolean = false): Promise<string> {
        try {
            const itemFound = await this.repository.getById(id)
            if (!itemFound) throwError('FrontPage no encontrada', ErrorCode.NOT_FOUND)

            const oldPictureUrl = itemFound!.picture ?? undefined

            await this.repository.delete(id)

            if (oldPictureUrl) {
                await this.syncImageOnUpdate(oldPictureUrl, saver)
            }

            return `FrontPage eliminada exitosamente`
        } catch (error) {
            return processAndThrow(error, `Error eliminando frontPage ${id}`)
        }
    }

    async getById(id: string): Promise<IFrontPage | null> {
        try {
            const item = await this.repository.getById(id)
            return item? this.mapToPublic(item) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando item ${id}`)
        }
    }

    async getAll(): Promise<IFrontPage[]> {
        try {
            const item = await this.repository.getAll()
            return item.map(i => this.mapToPublic(i))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo item')
        }
    }

    async getAllEnabled(): Promise<IFrontPage[]> {
        try {
            const items = await this.repository.getAllScoped()
            return items.map(i => this.mapToPublic(i))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo works habilitados')
        }
    }

    async getByIdEnabled(id: string): Promise<IFrontPage | null> {
        try {
            const item = await this.repository.getByIdScoped(id)
            return item ? this.mapToPublic(item) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando item habilitado ${id}`)
        }
    }
}