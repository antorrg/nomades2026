import envConfig from '../../configs/envConfig.js'
import hasher from '@/lib/shared/utils/Hasher.js'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler.js'
import { db, pool } from '../../configs/database.js'
import {eq } from 'drizzle-orm'
import { user as userSchema } from '../../models/schemas.js'


export const initialUser = async () => {
  const hasheredPass = await hasher.hash(envConfig.RootPass)
  const data = {
    userId: UuidHandler.idCreator(),
    email: envConfig.RootEmail,
    nickname: envConfig.RootEmail.split('@')[0],
    name: 'Propietario',
    password: hasheredPass,
    role: "DUENO",
    picture: envConfig.UserPicture,
    enabled: true
  }
  try {
    const [existingUser] = await db
        .select()
        .from(userSchema)
        .where(eq(userSchema.email, envConfig.RootEmail))
    if(existingUser){
        console.log('El usuario ya existe')
        return console.log(existingUser)
    }
    const user = await db
          .insert(userSchema)
          .values(data as any)
          .returning()
    console.log('The user was successfully created!!')
  return console.log(user)
  } catch (error) {
    console.error('Algo ocurrió al inicio: ', error)
  }
}
initialUser()
  .then(() => {
    console.log('Seed finalizado')
  })
  .catch((err) => {
    console.error(err)
    process.exitCode = 1
  })
  .finally(async () => {
    await pool.end()
  })