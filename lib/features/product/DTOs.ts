import { IProduct, IItem, OnlyProductResponse} from './Product.interfaces'

export const mapToFrontPage = (value: any): Omit<OnlyProductResponse, 'infoHeader'| 'enabled'> =>{
    return {
        productId:value.productId,
        title: value.title,
        infoBody: value.infoBody,
        picture:value.picture
    }
}
export const mapToProduct = (value: any): OnlyProductResponse =>{
    return {
        productId:value.productId,
        title: value.title,
        infoHeader: value.infoHeader,
        infoBody: value.infoBody,
        picture:value.picture,
        enabled: value.enabled

    }
}
export const mapToItem = (value: any, isShort: boolean = false): IItem =>{
    return {
        itemId: value.itemId,
        productId: value.productId,
        picture: value.picture,
        text: (!isShort)? value.text: truncateText(value.text, 4),
        enabled:value.enabled
    }
}


export const mockProduct: OnlyProductResponse[] = [{
    productId: 'null',
    title: 'No hay datos',
    infoHeader: 'No hay datos',
    infoBody: 'No hay datos',
    picture: 'No imagen',
    enabled: true
}]

function truncateText  (text:string , wordLimit = 10): string {
  const words = text.split(' ') // Ejemplo de uso
  if (words.length <= wordLimit) { //   const text = "Texto de ejemplo";
    return text
  } //   const ejemplo = truncateText(text, 12);
  const truncatedWords = words.slice(0, wordLimit)
  return truncatedWords.join(' ') + '...'
}