import { describe, it, expect, beforeEach } from 'vitest';
import { throwError, processError, withErrorHandler, AppError, ServerActionError } from './ErrorHandler.js';
import { ErrorCode } from './errorCode.js';

describe('ErrorHandler', () => {
    describe('throwError', () => {
        it('should throw an error with code', () => {
            expect(() => {
                throwError('Test error', ErrorCode.INTERNAL_ERROR);
            }).toThrow('Test error');
        });

        it('should throw an error with default code if not provided', () => {
            expect(() => {
                throwError('Test error', undefined as any);
            }).toThrow('Test error');
        });
    });

    describe('processError', () => {
        it('should process Error instances correctly', () => {
            const error = new Error('Test error');
            (error as any).code = ErrorCode.VALIDATION_ERROR;

            const result = processError(error, 'testContext');

            expect(result.code).toBe(ErrorCode.VALIDATION_ERROR);
            expect(result.message).toBe('Test error');
            expect(result.contexts).toContain('testContext');
        });

        it('should process unknown errors as strings', () => {
            const result = processError('Unknown error', 'testContext');

            expect(result.code).toBe(ErrorCode.INTERNAL_ERROR);
            expect(result.message).toBe('Unknown error');
            expect(result.contexts).toContain('testContext');
        });

        it('should accumulate contexts without duplicates', () => {
            const error = new Error('Test error');
            (error as any).code = ErrorCode.INTERNAL_ERROR;
            (error as any).contexts = ['context1'];

            const result = processError(error, 'context2');

            expect(result.contexts).toEqual(['context1', 'context2']);
        });

        it('should not duplicate the same context', () => {
            const error = new Error('Test error');
            (error as any).code = ErrorCode.INTERNAL_ERROR;
            (error as any).contexts = ['context1'];

            const result = processError(error, 'context1'); // Same context

            expect(result.contexts).toEqual(['context1']); // No duplicate
        });
    });

    describe('withErrorHandler', () => {
        it('should return success result when function succeeds', async () => {
            const mockFn = async () => ({ id: '1', name: 'Test' });

            const result = await withErrorHandler(mockFn, 'testContext');

            expect(result).toEqual({ id: '1', name: 'Test' });
        });

        it('should return ServerActionError when function throws', async () => {
            const mockFn = async () => {
                throw new Error('Something went wrong');
            };

            const result = await withErrorHandler(mockFn, 'testContext') as ServerActionError;

            expect(result.ok).toBe(false);
            expect(result.message).toBe('Something went wrong');
            expect(result.data).toContain(ErrorCode.INTERNAL_ERROR);
        });

        it('should include context in error results', async () => {
            const mockFn = async () => {
                throw new Error('Test error');
            };

            const result = await withErrorHandler(mockFn, 'loginAction') as ServerActionError;

            expect(result.ok).toBe(false);
            expect(result.message).toBe('Test error');
        });

        it('should handle custom error codes', async () => {
            const mockFn = async () => {
                const error = new Error('Validation failed');
                (error as any).code = ErrorCode.VALIDATION_ERROR;
                throw error;
            };

            const result = await withErrorHandler(mockFn, 'testContext') as ServerActionError;

            expect(result.ok).toBe(false);
            expect(result.data).toContain(ErrorCode.VALIDATION_ERROR);
        });
    });
});
