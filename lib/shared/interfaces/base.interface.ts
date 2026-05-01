import { type AnyPgTable } from 'drizzle-orm/pg-core'
import { type InferInsertModel, type InferSelectModel } from 'drizzle-orm'


export type SelectModel<TTable extends AnyPgTable> =
  InferSelectModel<TTable>

export type InsertModel<TTable extends AnyPgTable> =
  InferInsertModel<TTable>

export interface IBaseRepository<
  TEntity,
  TCreate,
  TId = number|string
> {
  create(data: TCreate): Promise<TEntity>
  update(id: TId, data: Partial<TCreate>): Promise<TEntity>
  delete(id: TId): Promise<void>
  getById(id: TId): Promise<TEntity | null>
  getAll(): Promise<TEntity[]>
}
// opcional pero recomendable
export type UpdateModel<TTable extends AnyPgTable> =
  Partial<InsertModel<TTable>>