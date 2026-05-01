import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database.js'
import { work as workSchema } from '../../models/schemas.js'

export const workRepository = new ScopedDrizzleRepository(db, workSchema, workSchema.id, workSchema.enabled, true)
