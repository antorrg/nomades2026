import { ErrorCode, type ErrorCodeType } from './errorCode';
import {responder } from '../../shared/utils/responder'

export interface ServerActionError {
  ok: false,
  message: string,
  data?: string
}
export interface AppError {
  code: ErrorCodeType
  message: string
  contexts: string[]
}

class CustomError extends Error {
  public log: boolean
  constructor(log: boolean = false) {
    super()
    this.log = log
    Object.setPrototypeOf(this, CustomError.prototype)
  }

  throwError = (message: string, code: ErrorCodeType): never => {
    const error = new Error(message) as Error & {
      code: ErrorCodeType
      contexts: string[]
    }
    error.code = code ?? ErrorCode.INTERNAL_ERROR
    error.contexts = []
    throw error
  }

  processError(err: unknown, context: string): AppError {
    let normalized: AppError

    if (err instanceof Error) {
      normalized = {
        code: (err as any).code ?? ErrorCode.INTERNAL_ERROR,
        message: err.message,
        contexts: Array.isArray((err as any).contexts)
          ? (err as any).contexts
          : []
      }
    } else {
      normalized = {
        code: ErrorCode.INTERNAL_ERROR,
        message: String(err),
        contexts: []
      }
    }

    const last = normalized.contexts.at(-1)
    if (last !== context) {
      normalized.contexts.push(context)
    }

    return normalized
  }

  processAndThrow = (err: unknown, context: string): never => {
    const error = err instanceof Error ? err : new Error(String(err)) as any;
    
    if (!error.code) error.code = ErrorCode.INTERNAL_ERROR;
    if (!Array.isArray(error.contexts)) error.contexts = [];
    
    if (error.contexts.at(-1) !== context) {
      error.contexts.push(context);
    }
    
    throw error;
  }

  #toServerActionResponse(err: AppError): ServerActionError {
    // return {
    //   ok: false,
    //   message: err.message,
    //   data: `[${err.code}]`
    // }
    return responder(false, err.message, `[${err.code}]`)
  }

  async withErrorHandler<T>(
    fn: () => Promise<T>,
    context: string
  ): Promise<T | ServerActionError> {
    try {
      return await fn()
    } catch (err: any) {
      // Rethrow Next.js redirects
      if (err?.digest?.includes?.('NEXT_REDIRECT')) {
        throw err;
      }

      const appError = this.processError(err, context)
      return this.#toServerActionResponse(appError)
    }
  }
}

const errorHandler = new CustomError(true)

export function throwError(message: string, code: ErrorCodeType): never {
  errorHandler.throwError(message, code)
  throw new Error('unreachable')
}

export function processError(err: unknown, context: string): AppError {
  return errorHandler.processError(err, context)
}

export function processAndThrow(err: unknown, context: string): never {
  errorHandler.processAndThrow(err, context)
  throw new Error('unreachable')
}

export const withErrorHandler = errorHandler.withErrorHandler.bind(errorHandler);