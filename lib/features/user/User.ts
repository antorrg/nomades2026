import envConfig from "@/lib/configs/envConfig";
import { UuidHandler } from "../../shared/utils/UuidHandler";
import { UserApplications } from "./applications/UserApplications.js";

export interface UserProps {
  userId: string;
  email: string;
  password: string;
  role: string;
  name: string;
  nickname: string;
  picture:string;
  enabled: boolean;
}
export type UserCreate = {email:string, hashedPassword:string}
export type UserUpdate = Omit<UserProps, 'userId'|'email'|'password'| 'role'| 'enabled'>

export class User {
    protected readonly userId: string
    protected email: string
    protected password: string
    protected role: string
    protected name: string
    protected nickname: string
    protected picture: string
    protected enabled: boolean
  

  constructor({ userId, email, password, role, name, nickname, picture, enabled }: UserProps) {
    this.userId = UserApplications.Id(userId)
    this.email = UserApplications.Email(email)
    this.password = User.validatePasswordHash(password)
    this.role = UserApplications.Role(role)
    this.name = User.validateName(name)
    this.nickname = User.validateNickname(nickname)
    this.picture = User.validatePicture(picture)
    this.enabled = User.validateEnabled(enabled)
  }
  static validatePasswordHash(prop:string):string{
    if(typeof prop !== 'string' || prop.length < 20) throw new Error('Invalid password hash')
        return prop
  }
  static validateName(prop:string):string{
       if(typeof prop !== 'string') throw new Error('Invalid name')
        return prop
  }
  static validatePicture(prop:string):string{
       if(typeof prop !== 'string') throw new Error('Invalid name')
        return prop
  }
  static validateNickname(prop:string):string{
       if(typeof prop !== 'string') throw new Error('Invalid nickname')
        return prop
  }
  static validateEnabled(prop:boolean):boolean{
       if(typeof prop !== 'boolean') throw new Error('Invalid enabled')
        return prop
  }
  static register({email, hashedPassword}:UserCreate){
   if(!email || !hashedPassword) throw new Error('Missing parameters')
   return new User({
        userId: UuidHandler.idCreator(),
        email: UserApplications.Email(email),
        password: User.validatePasswordHash(hashedPassword),
        name: 'Falta completar',
        nickname: User.validateNickname(email?.split('@')[0] ?? 'Usuario'),
        picture: envConfig.UserPicture,
        role: 'USUARIO',
        enabled: true
    })
  }
  // Métodos de dominio (cambios de estado autorizados)
  disableUser() {
    this.enabled = false;
  }
  enabledUser(){
    this.enabled = true
  }

 changePassword(hashedPassword: string) {
    this.password = User.validatePasswordHash(hashedPassword);
  }

changeRole(role:string) {
    this.role = UserApplications.Role(role)
  }

updateProfile(user: UserUpdate){ 
    this.name = User.validateName(user.name)
    this.nickname = User.validateNickname(user.nickname)
    this.picture = User.validatePicture(user.picture)
  }
changeEmail(email:string) {
    this.email = UserApplications.Email(email)
  }

  // Mapeos para Infraestructura (DB) y Cliente (DTO)
  toPersistence() {
    return {
      userId: this.userId,
      email: this.email,
      password: this.password,
      role: this.role as any, // Cast por si el enum de Drizzle require formato especifico
      name: this.name,
      nickname: this.nickname,
      picture: this.picture,
      enabled: this.enabled
    }
  }

  toDTO() {
    return {
      userId: this.userId,
      email: this.email,
      role: this.role,
      name: this.name,
      nickname: this.nickname,
      picture: this.picture,
      enabled: this.enabled
    }
  }

}