export interface IProduct {
  productId: string,
  picture: string,
  title: string,
  infoHeader: string,
  infoBody: string,
  enabled: boolean
  Items: IItem[]
}
export interface IItem {
  itemId: string,
  productId:string,
  picture:string,
  text: string,
  enabled: boolean
}
export type OnlyProductResponse = Omit<IProduct, 'Items'>

export type ItemUpdate = Partial<IItem>

export interface IItemRepository {
  create(data: IItem): Promise<IItem>
  update(id: string, data: ItemUpdate): Promise<IItem>
  delete(id: string): Promise<void>
  getById(id: string): Promise<IItem | null>
  getAll(): Promise<IItem[]>
  getByFK(fk: string):Promise<IItem[]>
  getAllScoped(): Promise<IItem[]>
  getByIdScoped(id: string): Promise<IItem | null>
}