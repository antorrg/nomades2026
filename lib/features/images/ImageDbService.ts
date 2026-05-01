import { imagesRepository } from './ImageRepository'
import { IImage } from './Image.interfaces'
import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

type imageRepositoryType = typeof imagesRepository 

export class ImageDbService {
    private repository:imageRepositoryType

    constructor(
        repository: imageRepositoryType,

    ) {
        this.repository = repository
    }

    private mapToPublic(record: any): IImage {
        return {
        id: record.id,
        imageUrl: record.imageUrl
        }
    }

    async save(data: { imageUrl:string}): Promise<IImage> {
        try {
            const id = UuidHandler.idCreator()
            const newElement = await this.repository.create({ id, imageUrl:data.imageUrl })
            return this.mapToPublic(newElement)
        } catch (error) {
            return processAndThrow(error, 'Error creando imagen')
        }
    }

    async getById(id: string): Promise<IImage | null> {
        try {
            const item = await this.repository.getById(id)
            return item? this.mapToPublic(item) : null
        } catch (error) {
            return processAndThrow(error, `Error buscando imagen ${id}`)
        }
    }

    async getAll(): Promise<IImage[]> {
        try {
            const item = await this.repository.getAll()
            return item.map(i => this.mapToPublic(i))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo imagen')
        }
    }

    async deleteById(id: string ): Promise<string> {
        try {
            const itemFound = await this.repository.getById(id)
            if (!itemFound) throwError('Imagen no encontrada', ErrorCode.NOT_FOUND)

            const message = itemFound!.imageUrl

            await this.repository.deleteById(id)

            return `Item con título: ${message} eliminado exitosamente`
        } catch (error) {
            return processAndThrow(error, `Error eliminando imagen ${id}`)
        }
    }
    async deletebyUrl (url:string):Promise<string>{
        try{
        await this.repository.deleteByUrl(url)
        return 'Imagen borrada exitosamente'
        }catch(error){
              return processAndThrow(error, `Error eliminando imagen`)
        }
    }

}