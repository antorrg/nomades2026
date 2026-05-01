import { processError, throwError } from "@/lib/configs/Errors/ErrorHandler"
import { UuidHandler } from "../utils/UuidHandler"
import { ErrorCode } from "@/lib/configs/Errors/errorCode"

export interface IImagesService {
   handleImageReuse(url: string): Promise<string>
   syncImageOnUpdate(url: string, saver: boolean): Promise<string>
}

export type DataSaved = {
    id: string
    imageUrl: string
}

export class ImagesService implements IImagesService {
    constructor(
        private readonly deleteImageDb: (url: string) => Promise<void>,
        private readonly saveImageDb: (data: DataSaved) => Promise<void>,
        private readonly deleteImageStorage: (url: string) => Promise<void>,
    ) {}

    /**
     * Solo borra urls de database
     */
     handleImageReuse = async(url: string): Promise<string> =>{
        try {
            await this.deleteImageDb(url)
            return `Imagen borrada exitosamente`
        } catch (error) {
            processError(error, 'Error deleteImageDb')
            throw error // Relanzar el error para que quien llame al servicio sepa que falló
        }
    }

    /**
     * Gestiona urls, borra o guarda en db
     */
    syncImageOnUpdate = async(url: string, saver: boolean): Promise<string> =>{
        try {
            let message:string
            if (saver === true) {
                const data = {
                    id: UuidHandler.idCreator(),
                    imageUrl: url
                }
                await this.saveImageDb(data)
                message = 'guardada'
            } else {
                await this.deleteImageStorage(url)
                message = 'borrada'
            }
            return `Imagen ${message} exitosamente`
        } catch (error) {
            processError(error, 'Error syncImageOnUpdate')
            throw error // Relanzar el error para que quien llame al servicio sepa que falló
        }
    }
}
export const fakeDeleteImageStorage = async (url: string) => {
   console.log(`[TEST] Simulando borrado de: ${url}`);
   return Promise.resolve();
};

//const service = new ImagesService(realDbDelete, realDbSave, fakeDeleteImageStorage);
