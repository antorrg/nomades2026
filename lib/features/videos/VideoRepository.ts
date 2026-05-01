import { ScopedDrizzleRepository } from "@/lib/shared/repositories/BaseRepository";
import { db } from '../../configs/database.js'
import { media as mediaSchema } from '../../models/schemas.js'

export const videoRepository = new ScopedDrizzleRepository(db, mediaSchema , mediaSchema.id , mediaSchema.enabled , true)
