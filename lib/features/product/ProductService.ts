import { productRepository } from './ProductRepository'
import { itemRepository } from './ItemRepository'
import { IProduct, IItem, ItemUpdate, OnlyProductResponse} from './Product.interfaces'
import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'
import * as mapers from './DTOs'

type ProductRepositoryType = typeof productRepository 
type ItemRepositoryType = typeof itemRepository

export class ProductService {
    private productRepository: ProductRepositoryType
    private itemRepository: ItemRepositoryType
    private handleSingleReuse: (url: string) => Promise<string>
    private syncImageOnUpdate: (url: string, saver: boolean) => Promise<string>

    constructor(
        productRepository: ProductRepositoryType,
        itemRepository: ItemRepositoryType,
        handleSingleReuse: (url: string) => Promise<string>,
        syncImageOnUpdate: (url: string, saver: boolean) => Promise<string>,
    ) {
        this.productRepository = productRepository
        this.itemRepository = itemRepository
        this.handleSingleReuse = handleSingleReuse
        this.syncImageOnUpdate = syncImageOnUpdate
    }


    async productCreate(data: { picture: string; title: string; infoHeader: string; infoBody:string, enabled: boolean, items: [{text:string, picture:string}]}): Promise<IProduct> {
        try {
            const productId = UuidHandler.idCreator()
            const newElement = await this.productRepository.create({ productId, picture: data.picture, title: data.title, infoHeader: data.infoHeader, infoBody:data.infoBody, enabled:data.enabled })

            const newProduct = mapers.mapToProduct(newElement)

             const newItems = await Promise.all(data.items.map(item => (this.itemRepository.create({itemId :UuidHandler.idCreator(), productId, enabled:true,  ...item}))))
             
            return {...newProduct, Items: newItems.map(i => mapers.mapToItem(i))}

        } catch (error) {
            return processAndThrow(error, 'Error creando frontPage')
        }
    }

    async productUpdate(
        id: string,
        data: {  picture: string; title: string; infoHeader: string; infoBody:string, enabled: boolean, useImg: boolean, saver:boolean }
    ): Promise<OnlyProductResponse> {
        try {
            const productFound = await this.productRepository.getById(id)
            if (!productFound) throwError('Producto no encontrado', ErrorCode.NOT_FOUND)

            let newPictureUrl: string | undefined
            let oldPictureUrl: string | undefined
            let pictureChanged = false

            if (data.useImg) {
                newPictureUrl = data.picture
            }
            if (productFound!.picture !== data.picture) {
                oldPictureUrl = productFound!.picture ?? undefined
                pictureChanged = true
            }

            const product = await this.productRepository.update(id, {
                picture: data.picture,
                title: data.title,
                infoHeader: data.infoHeader,
                infoBody: data.infoBody,
                enabled: data.enabled,
            })

            if (data.useImg && newPictureUrl) {
                await this.handleSingleReuse(newPictureUrl)
            }
            if (pictureChanged && oldPictureUrl !== undefined) {
                await this.syncImageOnUpdate(oldPictureUrl, data.saver)
            }

           return mapers.mapToProduct(product)
        } catch (error) {
            return processAndThrow(error, `Error actualizando item ${id}`)
        }
    }
    async itemUpdate(
        id: string,
        data: {  picture: string; text: string; enabled: boolean, useImg: boolean, saver:boolean }
    ): Promise<IItem> {
        try {
            const itemFound = await this.itemRepository.getById(id)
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

            const item = await this.itemRepository.update(id, {
                picture: data.picture,
                text:data.text,
                enabled: data.enabled,
            })

            if (data.useImg && newPictureUrl) {
                await this.handleSingleReuse(newPictureUrl)
            }
            if (pictureChanged && oldPictureUrl !== undefined) {
                await this.syncImageOnUpdate(oldPictureUrl, data.saver)
            }

            return mapers.mapToItem(item)
        } catch (error) {
            return processAndThrow(error, `Error actualizando item ${id}`)
        }
    }
    async  productDelete(id: string, saver: boolean = false): Promise<string> {
        try {
            const productFound = await this.productRepository.getById(id)
            if (!productFound) throwError('Producto no encontrado', ErrorCode.NOT_FOUND)
                const message = productFound!.title
                const oldPictureUrl = productFound!.picture ?? undefined
                
            const itemsToDelete = await this.itemRepository.getByFK(id)
            const oldPicturesArray = itemsToDelete.map(i => i.picture)


            await this.productRepository.delete(id)
            await Promise.all(itemsToDelete.map(i => {this.itemRepository.delete(i.itemId)}))

            if (oldPictureUrl) {
                await this.syncImageOnUpdate(oldPictureUrl, saver)
            }
            if(oldPicturesArray.length>0){
                await Promise.allSettled(oldPicturesArray!.map(p => {this.syncImageOnUpdate(p, saver)}))
            }

            return `Product con título: ${message} eliminado exitosamente`
        } catch (error) {
            return processAndThrow(error, `Error eliminando work ${id}`)
        }
    }
    async itemDelete(id: string, saver: boolean = false): Promise<string> {
        try {
            const workFound = await this.itemRepository.getById(id)
            if (!workFound) throwError('Item no encontrado', ErrorCode.NOT_FOUND)

            const oldPictureUrl = workFound!.picture ?? undefined

            await this.itemRepository.delete(id)

            if (oldPictureUrl) {
                await this.syncImageOnUpdate(oldPictureUrl, saver)
            }

            return `Item eliminado exitosamente`
        } catch (error) {
            return processAndThrow(error, `Error eliminando work ${id}`)
        }
    }

    async getProductById(id: string): Promise<IProduct | null> {
        try {
            const product = await this.productRepository.getById(id)
            const items = await this.itemRepository.getByFK(id)
            const productFound = mapers.mapToProduct(product)
            const itemsParsed = items.map(i => mapers.mapToItem(i, true))
            return {
                ...productFound,
                Items: itemsParsed
            }
        } catch (error) {
            return processAndThrow(error, `Error buscando item ${id}`)
        }
    }
        async getItemById(id: string): Promise<IItem | null> {
        try {
            const item = await this.itemRepository.getById(id)
            return mapers.mapToItem(item)
        } catch (error) {
            return processAndThrow(error, `Error buscando item ${id}`)
        }
    }

    async getAll(): Promise<OnlyProductResponse[]> {
        try {
            const products = await this.productRepository.getAll()
            return products.map(p => mapers.mapToProduct(p))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo productos')
        }
    }

    async getAllEnabled(): Promise<OnlyProductResponse[]> {
        try {
            const products = await this.productRepository.getAllScoped()
            return products.map(p => mapers.mapToProduct(p))
        } catch (error) {
            return processAndThrow(error, 'Error obteniendo productos')
        }
    }

    async getProductByIdEnabled(id: string): Promise<IProduct | null> {
        try {
            const product = await this.productRepository.getByIdScoped(id)
            const items = await this.itemRepository.getByFKScoped(id)
            const productFound = mapers.mapToProduct(product)
            const itemsParsed = items.map(i => mapers.mapToItem(i, true))
            return {
                ...productFound,
                Items: itemsParsed
            }
        } catch (error) {
            return processAndThrow(error, `Error buscando item ${id}`)
        }
    }
    async getItemByIdEnabled(id: string): Promise<IItem| null> {
        try {
            const item = await this.itemRepository.getByIdScoped(id)
            return mapers.mapToItem(item)
        } catch (error) {
            return processAndThrow(error, `Error buscando item ${id}`)
        }
    }
}