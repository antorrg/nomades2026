import { UuidHandler } from '../../../shared/utils/UuidHandler'

export class UserApplications{
  static Id(prop:string){
    if(!prop || typeof(prop) !== 'string'|| !UuidHandler.idValidator(prop)){
      throw new Error('Formato de id no valido')
    }
    return prop
  }

  static Email(prop:string){
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if(!prop || typeof(prop) !== 'string'|| !regexEmail.test(prop)){
      throw new Error('Formato de email no valido')
    }
    return prop.toLowerCase()
  }
  static Role(prop:string){
    if(!prop || typeof(prop) !== 'string') throw new Error('Rol no valido o ausente')
    const role = prop.trim().toUpperCase()
     const allowed = ['DUENO', 'ADMIN', 'EMPLEADO', 'USUARIO']
     if(!allowed.includes(role)){
      throw new Error('Rol no valido')
    }
    return role
  }
}

