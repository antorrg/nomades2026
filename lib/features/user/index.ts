import {userService } from '../../shared/dependencies'
import {Validator} from '../../shared/middlewares/Validator'
import { UserUpdate } from './User'
import * as sch from './userSchema'

export async function getAllUsers (){
        const result = await userService.getAllUsers()
        return result

}
export async function getUserById(userId: any){
        const result = await userService.getUserById(Validator.zodValidator(userId, sch.uuidValidate))
        return result
}
export async function createUser(data:any){
        const result = await userService.registerUser(Validator.zodValidator(data, sch.createUser))
        return result
}
export async function updateUseProfile(data:any){
        const dataParsed = Validator.zodValidator(data, sch.updateProfile)
        const {userId, useImg, saver, rest} = Validator.splitObjectProps(dataParsed, ['userId', 'saver', 'useImg'])
        const result = await userService.updateProfile(userId, rest as UserUpdate, useImg, saver)
        return result
}
export async function changePassword(data:any){
        const value = Validator.zodValidator(data, sch.changePassword)
        const result = await userService.changePassword(value.userId, value.password, value.newPassword)
        return result
}
export async function resetPassword(userId:any){
        const result = await userService.resetPassword(Validator.zodValidator(userId, sch.uuidValidate))
        return result
}
export async function changeUserRole(data:any){
        const value = Validator.zodValidator(data, sch.changeRole)
        const result = await userService.changeRoleUser(value.userId, value.role)
        return result
}
export async function enableUser(userId:any){
        const result = await userService.enableUser(Validator.zodValidator(userId, sch.uuidValidate))
        return result
}
export async function disableUser(userId:any){
        const result = await userService.disableUser(Validator.zodValidator(userId, sch.uuidValidate))
        return result
}
export async function deleteUser(userId: any){
        const result = await userService.deleteUser(Validator.zodValidator(userId, sch.uuidValidate))
        return result
}
