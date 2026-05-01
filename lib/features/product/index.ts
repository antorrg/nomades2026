import { productService } from '../../shared/dependencies'
import { Validator } from '../../shared/middlewares/Validator'
import * as sch from './productSchema'

export async function getAllProducts() {
    return await productService.getAll()
}

export async function getAllProductsEnabled() {
    return await productService.getAllEnabled()
}

export async function getProductById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await productService.getProductById(id)
}

export async function getProductByIdEnabled(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await productService.getProductByIdEnabled(id)
}

export async function getItemById(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await productService.getItemById(id)
}

export async function getItemByIdEnabled(data: any) {
    const { id } = Validator.zodValidator(data, sch.uuidValidate)
    return await productService.getItemByIdEnabled(id)
}

export async function createProduct(data: any) {
    const parsed = Validator.zodValidator(data, sch.createProduct)
    return await productService.productCreate(parsed as any)
}

export async function updateProduct(data: any) {
    const parsed = Validator.zodValidator(data, sch.updateProduct)
    const { id, rest } = Validator.splitObjectProps(parsed, ['id'])
    return await productService.productUpdate(id, rest as any)
}

export async function updateItem(data: any) {
    const parsed = Validator.zodValidator(data, sch.updateItem)
    const { id, rest } = Validator.splitObjectProps(parsed, ['id'])
    return await productService.itemUpdate(id, rest as any)
}

export async function deleteProduct(data: any) {
    const { id, saver } = Validator.zodValidator(data, sch.deleteProduct)
    return await productService.productDelete(id, saver)
}

export async function deleteItem(data: any) {
    const { id, saver } = Validator.zodValidator(data, sch.deleteItem)
    return await productService.itemDelete(id, saver)
}
