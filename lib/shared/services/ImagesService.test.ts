import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ImagesService } from './ImagesService';
import { UuidHandler } from '../utils/UuidHandler';
import { processError } from '@/lib/configs/Errors/ErrorHandler';
import envConfig from '../../configs/envConfig';

// Mocks
vi.mock('../utils/UuidHandler', () => ({
    UuidHandler: {
        idCreator: vi.fn()
    }
}));

vi.mock('@/lib/configs/Errors/ErrorHandler', () => ({
    processError: vi.fn()
}));

describe('ImagesService', () => {
    let deleteImageDbMock: any;
    let saveImageDbMock: any;
    let deleteImageStorageMock: any;
    let imagesService: ImagesService;

    beforeEach(() => {
        vi.clearAllMocks();

        deleteImageDbMock = vi.fn().mockResolvedValue(undefined);
        saveImageDbMock = vi.fn().mockResolvedValue(undefined);
        deleteImageStorageMock = vi.fn().mockResolvedValue(undefined);

        imagesService = new ImagesService(
            deleteImageDbMock,
            saveImageDbMock,
            deleteImageStorageMock
        );
    });

    describe('handleImageReuse', () => {
        it('should call deleteImageDb with the correct url', async () => {
            const url = 'http://example.com/image.jpg';
            await imagesService.handleImageReuse(url);

            expect(deleteImageDbMock).toHaveBeenCalledTimes(1);
            expect(deleteImageDbMock).toHaveBeenCalledWith(url);
        });

        it('should call processError and throw if deleteImageDb fails', async () => {
            const url = 'http://example.com/image.jpg';
            const error = new Error('Database connection failed');
            deleteImageDbMock.mockRejectedValueOnce(error);

            await expect(imagesService.handleImageReuse(url)).rejects.toThrow('Database connection failed');

            expect(processError).toHaveBeenCalledTimes(1);
            expect(processError).toHaveBeenCalledWith(error, 'Error deleteImageDb');
        });
    });

    describe('syncImageOnUpdate', () => {
        it('should create an id and call saveImageDb when saver is === true', async () => {
            console.log('estoy en: ', process.env.NODE_ENV)
            //console.log('en app estoy en:', process.env.APP_ENV)
            console.log('esto es envConfig.isTest', envConfig.AppEnv)
            const url = 'http://example.com/new-image.jpg';
            const fakeId = '123e4567-e89b-12d3-a456-426614174000';
            vi.mocked(UuidHandler.idCreator).mockReturnValue(fakeId);

            await imagesService.syncImageOnUpdate(url, true);

            expect(UuidHandler.idCreator).toHaveBeenCalledTimes(1);
            expect(saveImageDbMock).toHaveBeenCalledTimes(1);
            expect(saveImageDbMock).toHaveBeenCalledWith({
                id: fakeId,
                imageUrl: url
            });
            expect(deleteImageStorageMock).not.toHaveBeenCalled();
        });

        it('should call deleteImageStorage when saver is falsy/false', async () => {
            const url = 'http://example.com/old-image.jpg';

            await imagesService.syncImageOnUpdate(url, false);

            expect(deleteImageStorageMock).toHaveBeenCalledTimes(1);
            expect(deleteImageStorageMock).toHaveBeenCalledWith(url);
            expect(saveImageDbMock).not.toHaveBeenCalled();
            expect(UuidHandler.idCreator).not.toHaveBeenCalled();
        });

        it('should fall back to deleteImageStorage if saver is truthy but not exact true boolean', async () => {
            const url = 'http://example.com/old-image.jpg';

            // pasamos un string 'true' y forzamos el tipo
            await imagesService.syncImageOnUpdate(url, 'true' as unknown as boolean);

            expect(deleteImageStorageMock).toHaveBeenCalledTimes(1);
            expect(deleteImageStorageMock).toHaveBeenCalledWith(url);
            expect(saveImageDbMock).not.toHaveBeenCalled();
            expect(UuidHandler.idCreator).not.toHaveBeenCalled();
        });

        it('should call processError and throw if saveImageDb fails', async () => {
            const url = 'http://example.com/image.jpg';
            const error = new Error('Database write failed');
            saveImageDbMock.mockRejectedValueOnce(error);

            await expect(imagesService.syncImageOnUpdate(url, true)).rejects.toThrow('Database write failed');

            expect(processError).toHaveBeenCalledTimes(1);
            expect(processError).toHaveBeenCalledWith(error, 'Error syncImageOnUpdate');
        });

        it('should call processError and throw if deleteImageStorage fails', async () => {
            const url = 'http://example.com/image.jpg';
            const error = new Error('Storage deletion failed');
            deleteImageStorageMock.mockRejectedValueOnce(error);

            await expect(imagesService.syncImageOnUpdate(url, false)).rejects.toThrow('Storage deletion failed');

            expect(processError).toHaveBeenCalledTimes(1);
            expect(processError).toHaveBeenCalledWith(error, 'Error syncImageOnUpdate');
        });
    });
});
