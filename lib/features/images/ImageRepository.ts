import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { eq } from 'drizzle-orm'
import { db } from '../../configs/database.js'
import { image as imagesSchema } from '../../models/schemas.js'
import { DrizzleBaseRepository } from '@/lib/shared/repositories/BaseRepository'


export class ImagesRepository {
  private readonly baseRepository: DrizzleBaseRepository<
    typeof imagesSchema,
    string,
    typeof db
  >

  constructor() {
    this.baseRepository = new DrizzleBaseRepository(
      db,
      imagesSchema,
      imagesSchema.id
    )
  }

  async deleteByUrl(imageUrl: string): Promise<void> {
    try {
      const [imageFound] = await db
        .select({ id: imagesSchema.id })
        .from(imagesSchema)
        .where(eq(imagesSchema.imageUrl, imageUrl))
        .limit(1)

      if (!imageFound) {
        throwError('Imagen no hallada', ErrorCode.NOT_FOUND)
        return
      }

      return await this.baseRepository.delete(imageFound.id)
    } catch (error) {
      processAndThrow(error, 'error borrando imagen')
    }
  }
  async create(data:{id:string, imageUrl:string}){
    return await this.baseRepository.create(data)
  }
  async getAll(){
   return await this.baseRepository.getAll()
  }
  async getById(id:string){
    return await this.baseRepository.getById(id)
  }
  async deleteById(id:string){
    return await this.baseRepository.delete(id)
  }
}
export const imagesRepository = new ImagesRepository()