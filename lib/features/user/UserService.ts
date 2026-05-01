import { User, UserProps,UserCreate, UserUpdate } from './User'
import { UserRepository } from './UserRepository'
import { IUser } from './User.interfaces'
import hasher from '../../shared/utils/Hasher'
import { throwError } from '../../configs/Errors/ErrorHandler'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { generatePassword } from './generateNewPassword'

export class UserService {
    private userRepository: UserRepository;
    private handleSingleReuse: (url:string) => Promise<string>
    private syncImageOnUpdate: (url:string, saver: boolean) => Promise<string>
    private notifier: (email: string, newPassword: string) => Promise<void>

    constructor(
        userRepository: UserRepository,
        handleSingleReuse: (url:string) => Promise<string>,
        syncImageOnUpdate: (url:string, saver: boolean) => Promise<string>,
        notifier: (email: string, newPassword: string) => Promise<void> = async (email, newPassword) => {
            console.log(`[Notifier] Nueva contraseña para ${email}: ${newPassword}`)
        }
    ) {
        this.userRepository = userRepository
        this.handleSingleReuse= handleSingleReuse
        this.syncImageOnUpdate= syncImageOnUpdate
        this.notifier = notifier
    }
        private mapToPublic (record:any):Omit<UserProps, 'password'> {
        return {
            userId: record.userId,
            email: record.email,
            role: record.role,
            name: record.name,
            nickname: record.nickname,
            picture: record.picture,
            enabled: record.enabled
        }
      }

    /**
     * Registra un nuevo usuario en el sistema.
     * Hashea la contraseña y delega la creación a la Entidad y al Repositorio.
     */
    async registerUser(data: { email: string; passwordRaw: string } ): Promise<IUser> {
        // 1. Hashear la contraseña (preocupación de infraestructura/aplicación)
        const hashedPassword = await hasher.hash(data.passwordRaw);

        // 2. Crear la Entidad de Dominio (esto genera el UUID y valida reglas)
        const newUser = User.register({
            email: data.email,
            hashedPassword
        });

        // 3. Guardar en la base de datos (El repositorio valida si el email ya existe)
        await this.userRepository.save(newUser);

        // 4. Retornamos el DTO
        return newUser.toDTO();
    }

    /**
     * Actualiza el perfil básico del usuario.
     */
    async updateProfile(userId: string, updateData: UserUpdate, useImg:boolean, saver:boolean): Promise<IUser> {
        let newPictureUrl: string | undefined
        let oldPictureUrl: string | undefined
        let execFunction: boolean = false

        if(useImg === true){
            newPictureUrl = updateData.picture
        }
        
        // 1. Buscar el usuario existente
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throwError('Usuario no encontrado', ErrorCode.NOT_FOUND);
        }
        const oldUser = user!.toDTO()
        UserService.#protectProtocol(oldUser.role)

        let userImage = oldUser.picture
        if(userImage !== updateData.picture){
            oldPictureUrl = userImage
            execFunction = true
        }

        // 2. Modificar el estado a través de los métodos de dominio
        user!.updateProfile(updateData);

        // 3. Guardar los cambios (usamos update para estar seguros de que no es creación)
        const updatedUser = await this.userRepository.update(userId, user!);
        
        if(useImg && newPictureUrl){
            await this.handleSingleReuse(newPictureUrl)
        }
        if(execFunction && oldPictureUrl !== undefined) await this.syncImageOnUpdate(oldPictureUrl, saver)
        return updatedUser.toDTO();
    }

    /**
     * Cambia la contraseña de un usuario existente.
     */
    async changePassword(userId: string, password:string, newPasswordRaw: string): Promise<IUser> {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throwError('Usuario no encontrado', ErrorCode.NOT_FOUND);
        }
        const oldUser = user!.toPersistence()
        UserService.#protectProtocol(oldUser.role)
        const passwordMatch = await hasher.compare(password, oldUser.password)
        if(!passwordMatch){ throwError('Contraseña invalida', ErrorCode.INVALID_INPUT)}

        const newHashedPassword = await hasher.hash(newPasswordRaw);
        
        user!.changePassword(newHashedPassword);

        const updatedUser = await this.userRepository.update(userId, user!);
        return updatedUser.toDTO();
    }
    /**
     * Crea un password nuevo aleatorio
     */
        async resetPassword(userId:string): Promise<IUser> {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throwError('Usuario no encontrado', ErrorCode.NOT_FOUND);
        }
        const userFound = user!.toPersistence()
        UserService.#protectProtocol(userFound.role)
        const newPasswordRaw = generatePassword()

        await this.notifier(userFound.email, newPasswordRaw)
        
        const newHashedPassword = await hasher.hash(newPasswordRaw);
        user!.changePassword(newHashedPassword);

        const updatedUser = await this.userRepository.update(userId, user!);
        return updatedUser.toDTO();
    }

    /**
     * Deshabilita un usuario.
     */
    async disableUser(userId: string): Promise<IUser> {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throwError('Usuario no encontrado', ErrorCode.NOT_FOUND);
        }
        const oldUser = user!.toPersistence()
        UserService.#protectProtocol(oldUser.role)

        user!.disableUser();

        const updatedUser = await this.userRepository.update(userId, user!);
        return updatedUser.toDTO();
    }

    /**
     * Habilita un usuario.
     */
    async enableUser(userId: string): Promise<IUser> {
        const user = await this.userRepository.getById(userId);
        if (!user) {
            throwError('Usuario no encontrado', ErrorCode.NOT_FOUND);
        }
        const oldUser = user!.toPersistence()
        UserService.#protectProtocol(oldUser.role)
        user!.enabledUser();

        const updatedUser = await this.userRepository.update(userId, user!);
        return updatedUser.toDTO();
    }
       /**
     * Cambia el rol de usuario.
     */
    async changeRoleUser(userId: string, role:string): Promise<IUser> {
        const allowedNewRole =  ['ADMIN', 'EMPLEADO', 'USUARIO']
         if(!allowedNewRole.includes(role)){throwError('Rol no valido', ErrorCode.ROLE_NOT_ALLOWED)}

        const user = await this.userRepository.getById(userId);
        if (!user) {
            throwError('Usuario no encontrado', ErrorCode.NOT_FOUND);
        }
        const oldUser = user!.toPersistence()
        UserService.#protectProtocol(oldUser.role)
        user!.changeRole(role);

        const updatedUser = await this.userRepository.update(userId, user!);
        return updatedUser.toDTO();
    }
    /**
     * Elimina a un usuario
     */
    async deleteUser(userId:string, saver:boolean= false){
        const user = await this.userRepository.getById(userId)
        if(!user) throwError('Usuario no encontrado', ErrorCode.NOT_FOUND)
        const userForDelete = user!.toDTO()
        UserService.#protectProtocol(userForDelete.role)
        let oldPictureUrl = userForDelete.picture
        let message = userForDelete.email
        await this.userRepository.delete(userId)
        await this.syncImageOnUpdate(oldPictureUrl, saver)
        return `Usuarion con email: ${message} eliminado exitosamente`
    }
    /**
     * Compara el password y enabled y da acceso al usuario
     */
    async login(email: string, password: string): Promise<IUser> {
        const user = await this.userRepository.findByEmail(email);
        if (!user) { throwError('Usuario no encontrado', ErrorCode.ACCESS_DENIED); }
        if (user!.toDTO().enabled === false) { throwError('Usuario bloqueado', ErrorCode.ACCESS_DENIED); }
        
        const passwordMatch = await hasher.compare(password, user!.toPersistence().password);
        if (!passwordMatch) { throwError('Contraseña invalida', ErrorCode.INVALID_INPUT); }
        
        return user!.toDTO();
    }
    /**
     * 
     * Entrega un array de usuarios
     */
    async getAllUsers(){
        const users = await this.userRepository.getAll()
        return users.map(user => this.mapToPublic(user))
    }
    async getUserById(userId:string){
        const user = await this.userRepository.getByIdPublic(userId)
        return user
    }
    static #protectProtocol(role: string):void {
        if(role === 'DUENO')throwError('No se puede editar a un propietario', ErrorCode.ACCESS_DENIED)
    }
}
