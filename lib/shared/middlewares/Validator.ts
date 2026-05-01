import {z} from 'zod'
import { throwError } from '@/lib/configs/Errors/ErrorHandler';
import { ErrorCode } from '@/lib/configs/Errors/errorCode';
export class Validator {
      static splitObjectProps<T extends Record<string, any>, K extends keyof T = keyof T>(
    obj: T,
    propsToExtract: K[] = [] as unknown as K[]
  ): Pick<T, K> & { rest: Omit<T, K> } {
    const { rest, extracted } = (Object.entries(obj) as [string, any][]).reduce(
      (
        acc: { rest: Partial<Omit<T, K>>; extracted: Partial<Pick<T, K>> },
        [key, value]
      ) => {
        const k = key as unknown as K;
        if (propsToExtract.includes(k)) (acc.extracted as any)[k] = value;
        else (acc.rest as any)[key as Exclude<keyof T, K>] = value;
        return acc;
      },
      { rest: {} as Partial<Omit<T, K>>, extracted: {} as Partial<Pick<T, K>> }
    );

    return { rest: rest as Omit<T, K>, ...(extracted as Pick<T, K>) } as Pick<T, K> & {
      rest: Omit<T, K>;
    };
  }
  static zodValidator<T>(values: T, schema: z.ZodSchema<T>): T {
    const result = schema.safeParse(values)

    if (!result.success) {
      throwError(
        result.error.issues.map(issue => issue.message).join(', '),
        ErrorCode.VALIDATION_ERROR
      )
    }

    return result.data
  }
}

// shared/validators.ts
export const zBoolean = z.preprocess((val) => {
  if (typeof val === "string") {
    const v = val.toLowerCase().trim()
    if (v === "true") return true
    if (v === "false") return false
  }
  return val
}, z.boolean({
  error: "Debe ser true o false"
}))