import { Writable } from 'stream'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler.js'
import { db } from '../../../configs/database.js'
import { log } from '../../../models/schemas.js'

function dbTransport () {
  return async function saveToDb (logObject: Record<string, any>) {
    try {
      // Si el transport envía strings, parseamos. Si es objeto, lo usamos directo.
      const obj = typeof logObject === 'string'
        ? JSON.parse(logObject)
        : logObject

      // Filtramos logs de error / fatal (>= 50)
      if (obj?.level >= 50) {
        await db.insert(log).values({
          logId: UuidHandler.idCreator(),
          ...normalizedLog(obj)
        })
      }
    } catch (error) {
      console.error('Error guardando log en DB:', error)
    }
  }
}

export function dbWritableStream () {
  const handler = dbTransport()

  return new Writable({
    objectMode: true,
    async write (chunk, enc, next) {
      try {
        await handler(chunk)
        next()
      } catch (err: any) {
        next(err)
      }
    }
  })
}
const pinoLevels: Record<number, string> = {
  10: 'Trace',
  20: 'Debug',
  30: 'Info',
  40: 'Warn',
  50: 'Error',
  60: 'Fatal'
};

export function levelToText(level: number) {
  return pinoLevels[level] ?? 'unknown';
}
const normalizedLog = (logObj:any)=>({
  levelName: levelToText(logObj.level),//string
  levelCode: logObj.level,//number
  message: logObj.msg, //string
  type: logObj.err?.type ?? null,
  stack: logObj.err?.stack ?? null, //varchar
  context: logObj.err?.contexts ?? [],//varchar array
  pid: logObj.pid,//number
  time: logObj.time,//number
  hostname: logObj.hostname //string
});