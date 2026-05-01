import envConfig from './envConfig.js'
import { drizzle } from 'drizzle-orm/node-postgres'
import pg from 'pg'

const { Pool } = pg


const pool = new Pool({
  connectionString: envConfig.DatabaseUrl
})

const db = drizzle(pool)

// Inicio y validacion
function getNameDb(dbUri:string):string {
  return dbUri.split('/').slice(-1).join()
}

async function startUp(){//valida conexión db
  try {
    await pool.query('SELECT 1')
    console.log(`🟢 Database "${getNameDb(envConfig.DatabaseUrl)}" ready`)
  } catch (error) {
    console.error(`❌ Database "${getNameDb(envConfig.DatabaseUrl)}" can't connect`)
    process.exit(1)
  }

}
export {
  pool,
  db,
  startUp
}