"use server";

import { withErrorHandler } from '../configs/Errors/ErrorHandler';
import { Auth } from '../shared/auth/Auth';
import * as videosFeature from '../features/videos/index';

const adminRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN];
const staffRoles = [Auth.Roles.DUENO, Auth.Roles.ADMIN, Auth.Roles.EMPLEADO];

export async function getAllVideosEnabledAction() {
    return await withErrorHandler(async () => await videosFeature.getAllVideosEnabled(), 'getAllVideosEnabledAction');
}
export async function getVideoByIdEnabledAction(data: any) {
    return await withErrorHandler(async () => await videosFeature.getVideoByIdEnabled(data), 'getVideoByIdEnabledAction');
}

export async function getAllVideosAction() {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await videosFeature.getAllVideos();
    }, 'getAllVideosAction');
}
export async function getVideoByIdAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(staffRoles);
        return await videosFeature.getVideoById(data);
    }, 'getVideoByIdAction');
}

export async function createVideoAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await videosFeature.createVideo(data);
    }, 'createVideoAction');
}
export async function updateVideoAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await videosFeature.updateVideo(data);
    }, 'updateVideoAction');
}
export async function deleteVideoAction(data: any) {
    return await withErrorHandler(async () => {
        await Auth.verifySessionAndRole(adminRoles);
        return await videosFeature.deleteVideo(data);
    }, 'deleteVideoAction');
}
