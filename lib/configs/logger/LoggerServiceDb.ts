import { throwError, processAndThrow } from '../Errors/ErrorHandler'
import { ErrorCode } from '../Errors/errorCode'
import { eq, ilike, desc, asc, count } from 'drizzle-orm'
import { type ILogger, type LoggerUpdate, type ILoggerService, type IPagesOptions, type IActionResponse, type IPaginatedResponse } from './Logger.interfaces.js'
import { db } from '../database.js'
import { log } from '../../models/schemas.js'

export class LoggerServiceDb implements ILoggerService<ILogger, LoggerUpdate> {

  constructor () {}

  /**
   * Parse Drizzle row → ILogger
   */
  private readonly parserFn = (u: any): ILogger => {
    return {
      logId: u.logId,
      levelName: u.levelName,
      levelCode: u.levelCode,
      message: u.message, 
      type: u.type ?? null,
      stack: u.stack ?? null, 
      contexts: u.context ?? [],
      pid: u.pid,
      time: Number(u.time),
      hostname: u.hostname,
      keep: u.keep,
      createdAt: u.createdAt?.toISOString(),
      updatedAt: u.updatedAt?.toISOString()
    }
  }

  /**
   * Get paginated results
   */
  async getAll (options: IPagesOptions<ILogger>): Promise<IPaginatedResponse> {
    try {
      const {
        searchField = '',
        search = null,
        sortBy = 'logId',
        order = 'DESC',
        page = 1,
        limit = 10
      } = options

      const offset = (page - 1) * limit

      let whereClause = undefined;
      const dbSearchField = searchField as string;
      const dbSortField = sortBy as string;

      if (search && dbSearchField && dbSearchField in log) {
        // @ts-ignore
        whereClause = ilike(log[dbSearchField], `%${search}%`);
      }

      // Query para obtener el total
      const totalQuery = await db
        .select({ count: count() })
        .from(log)
        .where(whereClause);
      
      const total = totalQuery[0].count;

      // Query para obtener los resultados
      const orderDirection = order.toUpperCase() === 'ASC' ? asc : desc;
      // @ts-ignore
      const sortColumn = log[dbSortField] ?? log.logId;

      const existingRecords = await db
        .select()
        .from(log)
        .where(whereClause)
        .orderBy(orderDirection(sortColumn))
        .limit(limit)
        .offset(offset);

      return {
        info: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit)
        },
        results: existingRecords.map(r => this.parserFn(r))
      }
    } catch (error) {
      return processAndThrow(error, `LoggerServiceDb getAll`) 
    }
  }

  /**
   * Get single log by ID
   */
  async getById (logId: string): Promise<ILogger> {
    try {
      const records = await db
        .select()
        .from(log)
        .where(eq(log.logId, logId))
        .limit(1)
      const record = records[0]

      if (!record) {
        throwError(`Log con logId ${logId} no encontrado`, ErrorCode.NOT_FOUND)
      }

      return this.parserFn(record)
    } catch (error) {
      return processAndThrow(error, `LoggerServiceDb getById`)
    }
  }

  /**
   * Update keep flag or other allowed fields
   */
  async update (logId: string, data: LoggerUpdate): Promise<IActionResponse> {
    try {
      const records = await db
        .update(log)
        .set(data as any)
        .where(eq(log.logId, logId))
        .returning()
      
      const record = records[0]

      if (!record) {
        throwError(`Log con logId ${logId} no encontrado`,  ErrorCode.NOT_FOUND)
      }

      return {
        message: 'Log actualizado correctamente',
        results: this.parserFn(record)
      }
    } catch (error) {
      return processAndThrow(error, `LoggerServiceDb update`)
    }
  }

  /**
   * Delete single log
   */
  async delete (logId: string): Promise<void> {
    try {
      const records = await db
        .delete(log)
        .where(eq(log.logId, logId))
        .returning()

      if (records.length === 0) {
        throwError(`Log con logId ${logId} no encontrado`, ErrorCode.NOT_FOUND)
      }

      return 'Log eliminado correctamente' as any
    } catch (error) {
      return processAndThrow(error, `Log deleted`)
    }
  }

  /**
   * Delete all logs except those marked as keep = true
   */
  async deleteAll (): Promise<string|void> {
    try {
      await db
        .delete(log)
        .where(eq(log.keep, false))

      return 'Logs eliminados correctamente'
    } catch (error) {
      return processAndThrow(error, `LoggerServiceDb deleteAll`)
    }
  }
}
