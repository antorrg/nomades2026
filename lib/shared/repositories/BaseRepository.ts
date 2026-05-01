import { eq, and } from 'drizzle-orm'
import {
  type AnyPgTable,
  type PgColumn,
  type PgDatabase,
} from 'drizzle-orm/pg-core'

import {
  type IBaseRepository,
  type InsertModel,
  type SelectModel,
  type UpdateModel,
} from '../interfaces/base.interface'


export class DrizzleBaseRepository<
  TTable extends AnyPgTable,
  TId,
  TDb extends PgDatabase<any>
> implements IBaseRepository<
  SelectModel<TTable>,
  InsertModel<TTable>,
  TId
> {
  protected readonly db: TDb//PgDatabase<any>
  protected readonly table: TTable
  protected readonly idColumn: PgColumn

  constructor(
    db: TDb,//PgDatabase<any>,
    table: TTable,
    idColumn: PgColumn
  ) {
    this.db = db
    this.table = table
    this.idColumn = idColumn
  }

  async create(data: InsertModel<TTable>): Promise<SelectModel<TTable>> {
    const [created] = await this.db
      .insert(this.table)
      .values(data)
      .returning()

    return created as SelectModel<TTable>
  }

  async update(
    id: TId,
    data: UpdateModel<TTable>
  ): Promise<SelectModel<TTable>> {
    const [updated] = await this.db
      .update(this.table)
      .set(data as any)
      .where(eq(this.idColumn, id))
      .returning()

    if (!updated) {
      throw new Error('Entity not found')
    }

    return updated as SelectModel<TTable>
  }

  async delete(id: TId): Promise<void> {
    const deleted = await this.db
      .delete(this.table)
      .where(eq(this.idColumn, id))
      .returning()

    if (deleted.length === 0) {
      throw new Error('Entity not found')
    }
  }

  async getById(
    id: TId
  ): Promise<SelectModel<TTable> | null> {
    const [result] = await this.db
      .select()
      .from(this.table as any)
      .where(eq(this.idColumn, id))
      .limit(1)

    return (result as SelectModel<TTable>) ?? null
  }

  async getAll(): Promise<SelectModel<TTable>[]> {
    return this.db.select().from(this.table as any) as any
  }
}

/**
 * Extiende DrizzleBaseRepository con dos métodos de consulta filtrados
 * por una columna/valor arbitrarios, configurados en el constructor.
 *
 * Uso típico: filtrar por `enabled = true` para vistas públicas.
 */
export class ScopedDrizzleRepository<
  TTable extends AnyPgTable,
  TId,
  TDb extends PgDatabase<any>
> extends DrizzleBaseRepository<TTable, TId, TDb> {
  private readonly scopeColumn: PgColumn
  private readonly scopeValue: unknown

  constructor(
    db: TDb,
    table: TTable,
    idColumn: PgColumn,
    scopeColumn: PgColumn,
    scopeValue: unknown
  ) {
    super(db, table, idColumn)
    this.scopeColumn = scopeColumn
    this.scopeValue = scopeValue
  }

  async getAllScoped(): Promise<SelectModel<TTable>[]> {
    return this.db
      .select()
      .from(this.table as any)
      .where(eq(this.scopeColumn, this.scopeValue)) as any
  }

  async getByIdScoped(id: TId): Promise<SelectModel<TTable> | null> {
    const [result] = await this.db
      .select()
      .from(this.table as any)
      .where(and(eq(this.idColumn, id), eq(this.scopeColumn, this.scopeValue)))
      .limit(1)

    return (result as SelectModel<TTable>) ?? null
  }
}
