import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database'
import { work as workSchema } from '../../models/schemas'

export const workRepository = new ScopedDrizzleRepository(db, workSchema, workSchema.id, workSchema.enabled, true)
