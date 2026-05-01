import type { ServerActionResponse, SuccessResponse, ErrorResponse } from "@/lib/actions/actions.types"

// Overload: cuando ok es true, data es requerido
export function responder<T>(ok: true, message: string, data: T): SuccessResponse<T>

// Overload: cuando ok es false, data es opcional
export function responder(ok: false, message: string, data?: string): ErrorResponse

// Overload: con ok booleano (para casos dinámicos)
export function responder<T = unknown>(ok: boolean, message: string, data?: T | string): ServerActionResponse<T>

// Implementación
export function responder<T = unknown>(
    ok: boolean = true, 
    message: string, 
    data: T | string | undefined = undefined
): ServerActionResponse<T> {
    return { ok: ok as any, message, data: data as any } as ServerActionResponse<T>
}