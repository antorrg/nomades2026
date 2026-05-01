import argon2 from 'argon2'

const defaultOptions = {
  type: argon2.argon2id,
  memoryCost: 19456,
  timeCost: 2,
  parallelism: 1
}

export class Hasher {
  constructor(private options = defaultOptions) {}

  async hash(password: string): Promise<string> {
    if (!password) throw new Error('Password required')
    return argon2.hash(password, this.options)
  }

  async compare(password: string, hash: string): Promise<boolean> {
    try {
      return await argon2.verify(hash, password)
    } catch {
      return false
    }
  }

  needsRehash(hash: string): boolean {
    return argon2.needsRehash(hash, this.options)
  }
}
const hasher = new Hasher()

export default hasher
// import argon2 from 'argon2'

// export class Hasher {
//   static async hash(password: string) {
//     return argon2.hash(password, {
//       type: argon2.argon2id
//     })
//   }

//   static async compare(password: string, hash: string) {
//     return argon2.verify(hash, password)
//   }
// }