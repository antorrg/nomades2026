import { describe, it, expect, beforeEach, vi } from 'vitest'
import { WorkService } from './WorkService'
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

const mockHandleSingleReuse = vi.fn()
const mockSyncImageOnUpdate = vi.fn()

function makeService() {
  return new WorkService(
    mockRepo as any,
    mockHandleSingleReuse,
    mockSyncImageOnUpdate
  )
}

describe('WorkService', () => {
  let service: WorkService

  beforeEach(() => {
    vi.clearAllMocks()
    service = makeService()
  })

  describe('save', () => {
    it('creates a work and reuses image if useImg is true', async () => {
      mockRepo.create.mockResolvedValue({ id: TEST_ID, picture: 'pic.jpg', title: 'T', text: 'Txt', enabled: true })
      mockHandleSingleReuse.mockResolvedValue('ok')

      const result = await service.save({ picture: 'pic.jpg', title: 'T', text: 'Txt', useImg: true })

      expect(mockRepo.create).toHaveBeenCalledOnce()
      expect(mockHandleSingleReuse).toHaveBeenCalledWith('pic.jpg')
      expect(result.id).toBe(TEST_ID)
    })
  })

  describe('update', () => {
    it('updates work and syncs old image', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, picture: 'old.jpg', title: 'T', text: 'Txt', enabled: true })
      mockRepo.update.mockResolvedValue({ id: TEST_ID, picture: 'new.jpg', title: 'T', text: 'Txt', enabled: true })

      const result = await service.update(TEST_ID, { picture: 'new.jpg', title: 'T2', text: 'Txt2', enabled: true, useImg: true, saver: false })

      expect(mockHandleSingleReuse).toHaveBeenCalledWith('new.jpg')
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('old.jpg', false)
      expect(result.picture).toBe('new.jpg')
    })

    it('throws NOT_FOUND if item does not exist', async () => {
      mockRepo.getById.mockResolvedValue(null)
      await expect(service.update('bad-id', { picture: '', title: '', text: '', enabled: true, useImg: false, saver: false }))
        .rejects.toMatchObject({ code: ErrorCode.NOT_FOUND })
    })
  })

  describe('delete', () => {
    it('deletes work and syncs image', async () => {
      mockRepo.getById.mockResolvedValue({ id: TEST_ID, picture: 'pic.jpg', title: 'T' })
      mockRepo.delete.mockResolvedValue(undefined)

      const result = await service.delete(TEST_ID, true)

      expect(mockRepo.delete).toHaveBeenCalledWith(TEST_ID)
      expect(mockSyncImageOnUpdate).toHaveBeenCalledWith('pic.jpg', true)
      expect(result).toContain('eliminado exitosamente')
    })
  })
})
