"use client"

import React, { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Link from 'next/link';
import { type ProductsResponse } from '../../../shared/types/product';
import { productdata } from '../../../helpersDev/mocks';

export type ProducTypes = {
  products?: ProductsResponse[]
}

const MyCarousel = ({ products }: ProducTypes) => {
  // Inicializamos embla carousel con soporte para loop y auto-play (cambia cada 5 segundos)
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Si no hay productos de la API, usamos los mocks de helpersDev/mocks.ts
  const info = (!products || products.length === 0) ? (productdata as unknown as ProductsResponse[]) : products;

  return (
    <div className="relative w-full overflow-hidden group" ref={emblaRef}>
      <div className="flex touch-pan-y">
        {info?.map((item, index) => (
          <div className="relative flex-[0_0_100%] min-w-0" key={item.id || index}>
            {/* Imagen del producto */}
            <img
              className="block w-full h-[60vh] sm:h-[70vh] md:h-[80vh] object-cover"
              src={item.picture!}
              alt={item.title!}
              loading={index === 0 ? "eager" : "lazy"}
            />
            
            {/* Overlay semitransparente para que el texto sea siempre legible */}
            <div className="absolute inset-0 bg-black/40"></div>
            
            {/* Contenido (Título, Descripción, Botón) */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 text-white z-10">
              <div className="caption-title flex flex-col items-center max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg text-white">{item.title}</h2>
                <p className="text-lg md:text-xl mb-8 drop-shadow-md text-gray-100">{item.info_header}</p>
                
                <Link 
                  href={`/detalle/${item.id}`} 
                  className="inline-block font-bold py-3 px-8 rounded-md bg-white text-black dark:bg-black dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors shadow-lg"
                >
                  Vea mas...
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Botón Anterior */}
      <button
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/30 hover:bg-black/60 text-white rounded-full transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-20 backdrop-blur-sm border border-white/20"
        onClick={scrollPrev}
        aria-label="Anterior"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </button>

      {/* Botón Siguiente */}
      <button
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-black/30 hover:bg-black/60 text-white rounded-full transition-all opacity-0 group-hover:opacity-100 focus:opacity-100 z-20 backdrop-blur-sm border border-white/20"
        onClick={scrollNext}
        aria-label="Siguiente"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </button>
    </div>
  );
};

export default MyCarousel;
