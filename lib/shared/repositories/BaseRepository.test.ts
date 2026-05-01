import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { pgTable, text, serial } from 'drizzle-orm/pg-core'
import { sql } from 'drizzle-orm'
import { db, pool } from '../../configs/database'
import { DrizzleBaseRepository } from './BaseRepository'

// 1. Definimos un esquema ficticio exclusivamente para este test
const testSchema = pgTable('test_entity', {
  id: serial('id').primaryKey(),
  name: text('name').notNull()
})

// 2. Extendemos el BaseRepository genérico pasando nuestro esquema de test
class TestRepository extends DrizzleBaseRepository<
  typeof testSchema,
  number,
  typeof db
> {
  constructor() {
    super(db, testSchema, testSchema.id)
  }
}

describe('DrizzleBaseRepository (Integration)', () => {
  const repository = new TestRepository()

  // 3. Setup de la base de datos (Opción 2: ejecutar SQL al vuelo)
  beforeAll(async () => {
    // Creamos la tabla antes de arrancar los tests
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS "test_entity" (
        "id" serial PRIMARY KEY,
        "name" text NOT NULL
      );
    `)
  })

  // Limpiamos al terminar
  afterAll(async () => {
    // Borramos la tabla
    await db.execute(sql`DROP TABLE IF EXISTS "test_entity" CASCADE;`)
    
    // Opcional: Cerrar el pool si no hay más tests corriendo, para que vitest salga limpiamente
    await pool.end()
  })

  // 4. Casos de prueba
  it('debería crear una nueva entidad', async () => {
    const created = await repository.create({ name: 'Entidad de prueba' })
    
    expect(created).toBeDefined()
    expect(created.id).toBeTypeOf('number')
    expect(created.name).toBe('Entidad de prueba')
  })

  it('debería poder obtener una entidad por su id', async () => {
    // Creamos otra entidad para asegurar que la obtenemos
    const created = await repository.create({ name: 'Para buscar' })
    
    const found = await repository.getById(created.id)
    
    expect(found).toBeDefined()
    expect(found?.name).toBe('Para buscar')
  })

  it('debería traer todas las entidades', async () => {
    const all = await repository.getAll()
    expect(Array.isArray(all)).toBe(true)
    expect(all.length).toBeGreaterThanOrEqual(2) // Las 2 que creamos antes
  })

  it('debería actualizar una entidad existente', async () => {
    const created = await repository.create({ name: 'A actualizar' })
    
    const updated = await repository.update(created.id, { name: 'Actualizado' })
    
    expect(updated.name).toBe('Actualizado')
    
    // Confirmamos desde la db
    const found = await repository.getById(created.id)
    expect(found?.name).toBe('Actualizado')
  })

  it('debería borrar una entidad y arrojar error si se intenta actualizar luego', async () => {
    const created = await repository.create({ name: 'Para borrar' })
    
    // Borramos
    await repository.delete(created.id)
    
    // Verificamos que ya no existe (getById devuelve null)
    const found = await repository.getById(created.id)
    expect(found).toBeNull()

    // Verificamos que falle si intentamos hacer update (el BaseRepository lanza error)
    await expect(repository.update(created.id, { name: 'Falla' }))
      .rejects.toThrow('Entity not found')
  })
})
