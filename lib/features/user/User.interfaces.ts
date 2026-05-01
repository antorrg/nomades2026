import { User } from './User'

export type IUser = ReturnType<User['toDTO']>;
export interface IUserRepository {
  // CRUD Básico (Hablando siempre en Entidades de Dominio 'User')
  save(user: User): Promise<void>;
  update(userId: string, user: User): Promise<User>;
  getById(userId: string): Promise<User | null>;
  getAll(): Promise<IUser[]>;
  getByIdPublic(userId:string):Promise<IUser | null>
  delete(userId: string): Promise<void>;

  // Métodos específicos de User
  findByEmail(email: string): Promise<User | null>;
  getAllEnabled(): Promise<IUser[]>;
  getByIdEnabled(userId: string): Promise<IUser | null>;
}
