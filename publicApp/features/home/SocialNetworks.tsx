import Link from "next/link";

const SocialNetworks = () => {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
        
        {/* Contenido de texto (Equivalente al col-md-7) */}
        <div className="md:w-7/12 flex flex-col items-start text-left space-y-6">
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight text-gray-900 dark:text-white">
            Síganos en las redes...
          </h2>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-2xl">
            Puede vernos también en Facebook e Instagram. Descubra nuestros últimos trabajos, proyectos en proceso y manténgase al día con nuestras novedades.
          </p>
          <div className="pt-2">
            <Link 
              href='/videos'
              className="inline-block px-6 py-3 text-base font-medium border border-gray-300 text-gray-700 dark:border-gray-600 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all shadow-sm hover:shadow-md"
            >
              Ver videos...
            </Link>
          </div>
        </div>

        {/* Imagen (Equivalente al col-md-5) */}
        <div className="md:w-5/12 w-full mt-8 md:mt-0">
          <div className="relative group overflow-hidden rounded-2xl shadow-xl">
            <img
              className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
              src="/nomadesFace.png"
              alt="Nomades en Facebook"
              width={600}
              height={400}
              loading="lazy"
              decoding="async"
            />
            {/* Efecto de brillo/superposición al pasar el cursor (opcional pero muy moderno) */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 rounded-2xl"></div>
          </div>
        </div>
        
      </div>
    </section>
  );
};

export default SocialNetworks;
