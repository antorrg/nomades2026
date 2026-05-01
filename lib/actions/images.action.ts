"use server";

import { withErrorHandler } from '../configs/Errors/ErrorHandler';
import { Auth } from '../shared/auth/Auth';
import * as imagesFeature from '../features/images/index';

const adminRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN];
const staffRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN, Auth.Roles.EMPLEADO];

export async function getAllImagesAction() {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await imagesFeature.getAllImages();
    }, 'getAllImagesAction');
}
export async function getImageByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await imagesFeature.getImageById(data);
    }, 'getImageByIdAction');
}

export async function saveImageAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await imagesFeature.saveImage(data);
    }, 'saveImageAction');
}
export async function deleteImageByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await imagesFeature.deleteImageById(data);
    }, 'deleteImageByIdAction');
}
export async function deleteImageByUrlAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await imagesFeature.deleteImageByUrl(data);
    }, 'deleteImageByUrlAction');
}
