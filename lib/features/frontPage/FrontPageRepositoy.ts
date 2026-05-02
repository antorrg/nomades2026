import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database'
import { home as frontPageSchema } from '../../models/schemas'

export const frontPageRepository = new ScopedDrizzleRepository(db, frontPageSchema , frontPageSchema.id , frontPageSchema.enabled , true)
