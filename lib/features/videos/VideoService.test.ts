import { describe, it, expect, beforeEach, vi } from 'vitest'
import { VideoService } from './VideoService'
import { ErrorCode } from '../../configs/Errors/errorCode'
import { UuidHandler } from '@/lib/shared/utils/UuidHandler'

const TEST_ID = UuidHandler.idCreator()

const mockRepo = {
  create: vi.fn(),
  update: vi.fn(),
  getById: vi.fn(),
  getAll: vi.fn(),
  delete: vi.fn(),
  getAllScoped: vi.fn(),
  getByIdScoped: vi.fn(),
}

function makeService() {
  return new VideoService(mockRepo as any)
}

describe('VideoService', () => {
  let service: VideoService

  beforeEach(() => {
    vi.clearAllMocks()
    service = makeService()
  })

  describe('save', () => {
    it('creates a video successfully', async () => {
      const data = { type: 'youtube' as const, title: 'Test Video', url: 'http://youtube.com/v', text: 'Desc', enabled: true }
      mockRepo.create.mockResolvedValue({ id: TEST_ID, ...data })

      const result = await service.save(data)

      expect(mockRepo.create).toHaveBeenCalledOnce()
      expect(result.id).toBe(TEST_ID)
      expect(result.type).toBe('youtube')
    })
  })

  describe('update', () => {
    it('updates a video successfully', async () => {
      const data = { type: 'facebook' as const, title: 'Updated Video', url: 'http://facebook.com/v', text: 'Desc2', enabled: false }
      mockRepo.update.mockResolvedValue({ id: TEST_ID, ...data })

      const result = await service.update(TEST_ID, data)

      expect(mockRepo.update).toHaveBeenCalledWith(TEST_ID, data)
      expect(result.type).toBe('facebook')
    })
  })

  describe('delete', () => {
    it('deletes video successfully', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, title: 'Test Video' })
      mockRepo.delete.mockResolvedValue(undefined)

      const result = await service.delete(TEST_ID)

      expect(mockRepo.delete).toHaveBeenCalledWith(TEST_ID)
      expect(result).toContain('eliminado exitosamente')
    })

    it('throws NOT_FOUND if video does not exist', async () => {
      mockRepo.getById.mockResolvedValue(null)
      await expect(service.delete('bad-id')).rejects.toMatchObject({ code: ErrorCode.NOT_FOUND })
    })
  })

  describe('getAll', () => {
    it('returns all videos mapped', async () => {
      mockRepo.getAll.mockResolvedValue([{ id: TEST_ID, type: 'youtube', title: 'T', url: 'U', text: 'Txt', enabled: true }])
      const result = await service.getAll()
      expect(result).toHaveLength(1)
      expect(result[0].id).toBe(TEST_ID)
    })
  })
})
