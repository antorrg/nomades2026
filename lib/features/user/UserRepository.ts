import { throwError, processAndThrow } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { eq  } from 'drizzle-orm'
import { db } from '../../configs/database.js'
import { user as userSchema } from '../../models/schemas.js'
import { IUserRepository, IUser } from './User.interfaces'
import { ScopedDrizzleRepository } from '@/lib/shared/repositories/BaseRepository'
import { User} from './User'

export class UserRepository implements IUserRepository {
    private base: ScopedDrizzleRepository<typeof userSchema, string, typeof db>;

    constructor(){
        this.base = new ScopedDrizzleRepository(db, userSchema, userSchema.userId, userSchema.enabled, true);
    }

    // ==========================================
    // HELPER: Mapeo de Base de Datos a Dominio
    // ==========================================
    private mapToDomain(record: any): User {
        if (!record) return null as any;
        return new User({
            userId: record.userId,
            email: record.email,
            password: record.password,
            role: record.role,
            name: record.name,
            nickname: record.nickname,
            picture: record.picture,
            enabled: record.enabled
        });
    }
    private mapToPublic(record: any): IUser {
        return {
            userId: record.userId,
            email: record.email,
            role: record.role,
            name: record.name,
            nickname: record.nickname,
            picture: record.picture,
            enabled: record.enabled
        };
    }


    // ==========================================
    // CRUD BÁSICO
    // ==========================================

    async save(userDomain: User): Promise<void> {
        try {
            const data = userDomain.toPersistence();
            const [existingUser] = await db
                .select()
                .from(userSchema)
                .where(eq(userSchema.email, data.email))
                .limit(1);
            
            if (existingUser) { 
                throwError('Este email de usuario ya esta en uso', ErrorCode.DUPLICATE_VALUE);
            }
            
            // Si no existe, creamos
            await this.base.create(data as any);
        } catch (error) {
           return processAndThrow(error, 'Error guardando usuario');
        }
    }

    async getById(id: string): Promise<User | null> {
        try {
            const record = await this.base.getById(id);
            return record ? this.mapToDomain(record) : null;
        } catch (error) {
            return processAndThrow(error, `Error buscando usuario por id ${id}`);
        }
    }

    async getByIdPublic(id: string): Promise<IUser | null> {
        try {
            const record = await this.base.getById(id);
            return record ? this.mapToPublic(record) : null;
        } catch (error) {
            return processAndThrow(error, `Error buscando usuario público por id ${id}`);
        }
    }

    async getAll(): Promise<IUser[]> {
        try {
            const records = await this.base.getAll();
            return records.map(record => this.mapToPublic(record));
        } catch (error) {
           return processAndThrow(error, 'Error obteniendo todos los usuarios');
        }
    }
    async update(id:string, userDomain: User):Promise<User>{
        try {
            const data = userDomain.toPersistence()
            const updated = await this.base.update(data.userId, data)         
            return this.mapToDomain(updated) as User ?? undefined
        } catch (error) {
           return processAndThrow(error, 'Error actualizando usuario')
        }

    }

    async delete(id: string): Promise<void> {
        try {
            await this.base.delete(id);
        } catch (error) {
            processAndThrow(error, `Error eliminando usuario ${id}`);
        }
    }

    // ==========================================
    // MÉTODOS ESPECÍFICOS
    // ==========================================

    async findByEmail(email: string): Promise<User | null> {
        try {
            const [result] = await db
                .select()
                .from(userSchema)
                .where(eq(userSchema.email, email))
                .limit(1);
            
            return result ? this.mapToDomain(result) : null;
        } catch (error) {
           return processAndThrow(error, `Error buscando usuario por email ${email}`);
        }
    }

    async getAllEnabled(): Promise<IUser[]> {
        try {
            const records = await this.base.getAllScoped();
            return records.map(record => this.mapToPublic(record));
        } catch (error) {
           return processAndThrow(error, 'Error obteniendo usuarios habilitados');
        }
    }

    async getByIdEnabled(userId: string): Promise<IUser | null> {
        try {
            const result = await this.base.getByIdScoped(userId);
            return result ? this.mapToPublic(result) : null;
        } catch (error) {
            return processAndThrow(error, `Error buscando usuario habilitado por id ${userId}`);
        }
    }
}
