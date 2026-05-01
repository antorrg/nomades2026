"use server";

import { withErrorHandler } from '../configs/Errors/ErrorHandler';
import { Auth } from '../shared/auth/Auth';
import * as workFeature from '../features/work/index';

const adminRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN];
const staffRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN, Auth.Roles.EMPLEADO];

export async function getAllWorksEnabledAction() {
    return await withErrorHandler(async () => await workFeature.getAllWorksEnabled(), 'getAllWorksEnabledAction');
}
export async function getWorkByIdEnabledAction(data: any) {
    return await withErrorHandler(async () => await workFeature.getWorkByIdEnabled(data), 'getWorkByIdEnabledAction');
}

export async function getAllWorksAction() {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await workFeature.getAllWorks();
    }, 'getAllWorksAction');
}
export async function getWorkByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await workFeature.getWorkById(data);
    }, 'getWorkByIdAction');
}

export async function createWorkAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await workFeature.createWork(data);
    }, 'createWorkAction');
}
export async function updateWorkAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await workFeature.updateWork(data);
    }, 'updateWorkAction');
}
export async function deleteWorkAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await workFeature.deleteWork(data);
    }, 'deleteWorkAction');
}
