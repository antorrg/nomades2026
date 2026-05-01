  import crypto from 'crypto'
  
  export const generatePassword = (length:number = 12):string => {
    const lower = 'abcdefghijklmnopqrstuvwxyz'
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    const digits = '0123456789'
    // const symbols = '!@#$%^&*()-_=+[]{};:,.<>/?'

    const all = lower + digits + upper// + symbols

    let password = ''

    // 1. Garantizar al menos una mayúscula
    password += upper[crypto.randomInt(upper.length)]

    // 2. Completar el resto hasta el largo deseado
    for (let i = 1; i < length; i++) {
      password += all[crypto.randomInt(all.length)]
    }

    // 3. Mezclar el resultado para que la mayúscula no quede siempre al principio
    return password
      .split('')
      .sort(() => crypto.randomInt(2) - 1)
      .join('')
  }