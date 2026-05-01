import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database.js'
import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { eq, and  } from 'drizzle-orm'
import { item as itemSchema } from '../../models/schemas.js'
import { IItemRepository, IItem, ItemUpdate } from "./Product.interfaces.js";


class ItemRepository implements IItemRepository{
     private base: ScopedDrizzleRepository<typeof itemSchema, string, typeof db>;
         constructor(){
             this.base = new ScopedDrizzleRepository(db, itemSchema, itemSchema.itemId, itemSchema.enabled, true);
         }
        async getByFK(fk: string):Promise<IItem[]>{
        try {
            const items = await db
                .select()
                .from(itemSchema)
                .where(eq(itemSchema.productId, fk))
            
            return items as IItem[]
        } catch (error) {
           return processAndThrow(error, 'Error obteniendo items');
        }
       }
        async getByFKScoped(fk: string):Promise<IItem[]>{
        try {
            const items = await db
                .select()
                .from(itemSchema)
                .where(and(eq(itemSchema.productId, fk), eq(itemSchema.enabled, true)))
            
            return items as IItem[]
        } catch (error) {
           return processAndThrow(error, 'Error obteniendo items');
        }
       }
        
        async create(data: IItem): Promise<IItem>{
            const res = await this.base.create(data)
            return res as IItem 
        }
        async update(id: string, data: Partial<ItemUpdate>): Promise<IItem>{
            const res = await this.base.update(id, data)
            return res as IItem 
        }
        async delete(id: string): Promise<void>{
            const res = await this.base.delete(id)
            return res 
        }
        async getById(id: string): Promise<IItem | null>{
            const res = await this.base.getById(id)
            return res as IItem 
        }
        async getAll(): Promise<IItem[]>{
            const res = await this.base.getAll()
            return res as IItem[] 
        }
        async getAllScoped(): Promise<IItem[]>{
            const res = await this.base.getAllScoped()
            return res as IItem[] 
        }
        async getByIdScoped(id: string): Promise<IItem | null>{
            const res = await this.base.getByIdScoped(id)
            return res as IItem 
        }
}
export const itemRepository = new ItemRepository()
