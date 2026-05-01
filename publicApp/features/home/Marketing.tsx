import Link from 'next/link';
import { type ProductsResponse } from '../../../shared/types/product';
import { productdata } from '../../../helpersDev/mocks';

export type ProducTypes = {
  products?: ProductsResponse[]
}

const Marketing = ({ products }: ProducTypes) => {
  const info = (!products || products.length === 0) ? (productdata as unknown as ProductsResponse[]) : products;

  return (
    <section className="container mx-auto px-4 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {info?.map((item) => (
          <div className="flex flex-col items-center text-center max-w-sm" key={item.id}>
            <img 
              className={`w-full max-w-[22rem] aspect-square object-cover object-center rounded-2xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1 ${!item.enabled ? 'opacity-50 grayscale' : ''}`}  
              src={item.picture!} 
              alt={item.title || 'Imagen de producto'}
              loading="lazy"
              decoding="async" 
            />
            <h3 className="text-2xl font-medium mt-6 mb-2 text-gray-900 dark:text-white">
              {item.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              {item.info_header}
            </p>
            <div>
              <Link 
                href={`/detalle/${item.id}`}
                className="inline-block px-5 py-2.5 text-sm font-medium border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors shadow-sm"
              >
                Ver detalles
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Marketing;