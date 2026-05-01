import { ImagesService, fakeDeleteImageStorage } from './services/ImagesService';
import { imagesRepository } from '../features/images/ImageRepository';
import { ImageDbService } from '../features/images/ImageDbService';
//*======================================================
//* Repositorios y servicios que comparten dependencias
//*======================================================
import { UserRepository } from '../features/user/UserRepository';
import { UserService } from '../features/user/UserService';
import { frontPageRepository } from '../features/frontPage/FrontPageRepositoy';
import { FrontPageService } from '../features/frontPage/FrontPageService';
import { workRepository } from '../features/work/WorkRepository';
import { WorkService } from '../features/work/WorkService';
import { productRepository } from '../features/product/ProductRepository';
import { itemRepository } from '../features/product/ItemRepository';
import { ProductService } from '../features/product/ProductService';
import { videoRepository } from '../features/videos/VideoRepository';
import { VideoService } from '../features/videos/VideoService';
import { AuthService } from '../features/Auth/AuthService';

/**
 * Definir funcion de borrado de imagenes segun entorno
 */
const deleteExternalFunction = process.env.NODE_ENV === 'test'? fakeDeleteImageStorage : fakeDeleteImageStorage

export const imagesService = new ImagesService(
    imagesRepository.deleteByUrl.bind(imagesRepository), 
    async (data) => { await imagesRepository.create(data); },
    deleteExternalFunction
);

export const imageDbService = new ImageDbService(imagesRepository);
// 1. Instanciar Repositorios
export const userRepository = new UserRepository();

// 2. Instanciar Servicios (Inyectando el repositorio)
export const userService = new UserService(
    userRepository,
    (url)=>imagesService.handleImageReuse(url), 
    (url, saver)=>imagesService.syncImageOnUpdate(url, saver),
);
export const frontPageService = new FrontPageService(
    frontPageRepository,
    (url) => imagesService.handleImageReuse(url),
    (url, saver) => imagesService.syncImageOnUpdate(url, saver),    
)
export const workService = new WorkService(
    workRepository,
    (url) => imagesService.handleImageReuse(url),
    (url, saver) => imagesService.syncImageOnUpdate(url, saver),
);
export const productService = new ProductService(
    productRepository,
    itemRepository,
    (url) => imagesService.handleImageReuse(url),
    (url, saver) => imagesService.syncImageOnUpdate(url, saver),
)
export const videoService = new VideoService(
    videoRepository
)
 export const authService = new AuthService(async (email, password) => await userService.login(email, password));
// De esta forma, si otras features necesitan usar a userService o userRepository,
// simplemente lo importan desde este archivo.
