"use server";

import { throwError, withErrorHandler } from '../configs/Errors/ErrorHandler';
import { Auth } from '../shared/auth/Auth';
import * as userFeature from '../features/user/index';
import { ErrorCode } from '../configs/Errors/errorCode';

const adminRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN];
const staffRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN, Auth.Roles.EMPLEADO];

export async function getAllUsersAction() {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await userFeature.getAllUsers();
    }, 'getAllUsersAction');
}

export async function getUserByIdAction(userId: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await userFeature.getUserById(userId);
    }, 'getUserByIdAction');
}

export async function createUserAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await userFeature.createUser(data);
    }, 'createUserAction');
}

export async function updateUseProfileAction(data: any) {
    return await withErrorHandler(async () => {
        // Permitimos también a USUARIO (asumiendo que en las validaciones de negocio puede haber chequeos de ID propio)
        const dataAuth = await Auth.verifySessionAndRole([...staffRoles, Auth.Roles.USUARIO]);
        if(dataAuth.userId!== data.userId){throwError('Solo el propietario puede actualizar su perfil', ErrorCode.ACCESS_DENIED)}
        return await userFeature.updateUseProfile(data);
    }, 'updateUseProfileAction');
}

export async function changePasswordAction(data: any) {
    return await withErrorHandler(async () => {
        const dataAuth =await Auth.verifySessionAndRole([...staffRoles, Auth.Roles.USUARIO]);
        if(dataAuth.userId!== data.userId){throwError('Solo el propietario puede actualizar su contraseña', ErrorCode.ACCESS_DENIED)}
        return await userFeature.changePassword(data);
    }, 'changePasswordAction');
}

export async function resetPasswordAction(userId: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await userFeature.resetPassword(userId);
    }, 'resetPasswordAction');
}

export async function changeUserRoleAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await userFeature.changeUserRole(data);
    }, 'changeUserRoleAction');
}

export async function enableUserAction(userId: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await userFeature.enableUser(userId);
    }, 'enableUserAction');
}

export async function disableUserAction(userId: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await userFeature.disableUser(userId);
    }, 'disableUserAction');
}

export async function deleteUserAction(userId: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await userFeature.deleteUser(userId);
    }, 'deleteUserAction');
}