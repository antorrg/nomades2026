import { describe, it, expect, beforeEach, vi } from 'vitest'
import { ImageDbService } from './ImageDbService'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

const TEST_ID = UuidHandler.idCreator()

const mockRepo = {
  create: vi.fn(),
  getById: vi.fn(),
  getAll: vi.fn(),
  deleteById: vi.fn(),
  deleteByUrl: vi.fn(),
}

function makeService() {
  return new ImageDbService(mockRepo as any)
}

describe('ImageDbService', () => {
  let service: ImageDbService

  beforeEach(() => {
    vi.clearAllMocks()
    service = makeService()
  })

  describe('save', () => {
    it('creates an image record successfully', async () => {
      mockRepo.create.mockResolvedValue({ id: TEST_ID, imageUrl: 'http://image.com/pic.jpg' })

      const result = await service.save({ imageUrl: 'http://image.com/pic.jpg' })

      expect(mockRepo.create).toHaveBeenCalledOnce()
      expect(result.id).toBe(TEST_ID)
    })
  })

  describe('deleteById', () => {
    it('deletes image by id successfully', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, imageUrl: 'http://image.com/pic.jpg' })
      mockRepo.deleteById.mockResolvedValue(undefined)

      const result = await service.deleteById(TEST_ID)

      expect(mockRepo.deleteById).toHaveBeenCalledWith(TEST_ID)
      expect(result).toContain('eliminado exitosamente')
    })

    it('throws NOT_FOUND if image does not exist', async () => {
      mockRepo.getById.mockResolvedValue(null)
      await expect(service.deleteById('bad-id')).rejects.toMatchObject({ code: ErrorCode.NOT_FOUND })
    })
  })

  describe('deletebyUrl', () => {
    it('deletes image by url', async () => {
      mockRepo.deleteByUrl.mockResolvedValue(undefined)

      const result = await service.deletebyUrl('http://image.com/pic.jpg')

      expect(mockRepo.deleteByUrl).toHaveBeenCalledWith('http://image.com/pic.jpg')
      expect(result).toContain('exitosa')
    })
  })

  describe('getAll', () => {
    it('returns all images mapped', async () => {
      mockRepo.getAll.mockResolvedValue([{ id: TEST_ID, imageUrl: 'pic.jpg' }])
      const result = await service.getAll()
      expect(result).toHaveLength(1)
      expect(result[0].id).toBe(TEST_ID)
    })
  })
})
