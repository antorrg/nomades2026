
import { type LoggerServiceDb } from './LoggerServiceDb.js'

export class LoggerActions {
  protected service: LoggerServiceDb
  constructor (
    service: LoggerServiceDb
  ) {
    this.service = service
  }

  getAll = async (query?: any) => {
    const { info, results } = await this.service.getAll(query || {})
    return { info, results } 
  }

  getById = async (id: string) => {
    const results = await this.service.getById(id)
    return { message: 'OK', results }
  }

  update = async (id: string, data: any) => {
    const { message, results } = await this.service.update(id, data)
    return { message, results }
  }

  delete = async (id: string) => {
    const results = await this.service.delete(id)
    return { message: 'OK', results }
  }

  deleteAll = async () => {
    const response = await this.service.deleteAll()
    return { message: 'Logs limpiados correctamente', results: response }
  }
}
