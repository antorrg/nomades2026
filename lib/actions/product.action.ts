"use server";

import { withErrorHandler } from '../configs/Errors/ErrorHandler';
import { Auth } from '../shared/auth/Auth';
import * as productFeature from '../features/product/index';

const adminRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN];
const staffRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN, Auth.Roles.EMPLEADO];

export async function getAllProductsEnabledAction() {
    return await withErrorHandler(async () => await productFeature.getAllProductsEnabled(), 'getAllProductsEnabledAction');
}
export async function getProductByIdEnabledAction(data: any) {
    return await withErrorHandler(async () => await productFeature.getProductByIdEnabled(data), 'getProductByIdEnabledAction');
}
export async function getItemByIdEnabledAction(data: any) {
    return await withErrorHandler(async () => await productFeature.getItemByIdEnabled(data), 'getItemByIdEnabledAction');
}

export async function getAllProductsAction() {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await productFeature.getAllProducts();
    }, 'getAllProductsAction');
}
export async function getProductByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await productFeature.getProductById(data);
    }, 'getProductByIdAction');
}
export async function getItemByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await productFeature.getItemById(data);
    }, 'getItemByIdAction');
}

export async function createProductAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await productFeature.createProduct(data);
    }, 'createProductAction');
}
export async function updateProductAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await productFeature.updateProduct(data);
    }, 'updateProductAction');
}
export async function updateItemAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await productFeature.updateItem(data);
    }, 'updateItemAction');
}
export async function deleteProductAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await productFeature.deleteProduct(data);
    }, 'deleteProductAction');
}
export async function deleteItemAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await productFeature.deleteItem(data);
    }, 'deleteItemAction');
}
