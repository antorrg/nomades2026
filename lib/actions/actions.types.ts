export interface SuccessResponse<T = unknown> {
  ok: true
  message: string
  data: T
}

export interface ErrorResponse {
  ok: false
  message: string
  data?: string
}

export type ServerActionResponse<T = unknown> = SuccessResponse<T> | ErrorResponse