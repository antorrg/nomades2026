"use server";

import { withErrorHandler } from '../configs/Errors/ErrorHandler';
import { Auth } from '../shared/auth/Auth';
import * as frontPageFeature from '../features/frontPage/index';

// Roles predefinidos para la gestión de FrontPages
const adminRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN];
const staffRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN, Auth.Roles.EMPLEADO];

/**
 * Operaciones Públicas (No requieren autenticación)
 */
export async function getAllFrontPagesEnabledAction() {
    return await withErrorHandler(async () => {
        return await frontPageFeature.getAllFrontPagesEnabled();
    }, 'getAllFrontPagesEnabledAction');
}

export async function getFrontPageByIdEnabledAction(data: any) {
    return await withErrorHandler(async () => {
        return await frontPageFeature.getFrontPageByIdEnabled(data);
    }, 'getFrontPageByIdEnabledAction');
}

/**
 * Operaciones Privadas (Requieren autenticación)
 */
export async function getAllFrontPagesAction() {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await frontPageFeature.getAllFrontPages();
    }, 'getAllFrontPagesAction');
}

export async function getFrontPageByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await frontPageFeature.getFrontPageById(data);
    }, 'getFrontPageByIdAction');
}

export async function createFrontPageAction(data: any) {
    return await withErrorHandler(async () => {
        // Solo admins y dueños pueden crear
        await Auth.verifySessionAndRole(adminRoles); 
        return await frontPageFeature.createFrontPage(data);
    }, 'createFrontPageAction');
}

export async function updateFrontPageAction(data: any) {
    return await withErrorHandler(async () => {
        // Solo admins y dueños pueden actualizar
        await Auth.verifySessionAndRole(adminRoles);
        return await frontPageFeature.updateFrontPage(data);
    }, 'updateFrontPageAction');
}

export async function deleteFrontPageAction(data: any) {
    return await withErrorHandler(async () => {
        // Solo admins y dueños pueden borrar
        await Auth.verifySessionAndRole(adminRoles);
        return await frontPageFeature.deleteFrontPage(data);
    }, 'deleteFrontPageAction');
}
