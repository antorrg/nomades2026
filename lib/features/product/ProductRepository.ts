import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database.js'
import { product as productSchema } from '../../models/schemas.js'

export const productRepository = new ScopedDrizzleRepository(db, productSchema, productSchema.productId, productSchema.enabled, true)
