import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database.js'
import { home as frontPageSchema } from '../../models/schemas.js'

export const frontPageRepository = new ScopedDrizzleRepository(db, frontPageSchema , frontPageSchema.id , frontPageSchema.enabled , true)
