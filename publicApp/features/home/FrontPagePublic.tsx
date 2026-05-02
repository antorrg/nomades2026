import Link from 'next/link';
import type { LandingResults } from '../../../shared/types/landing';
import Navbar from '../../components/navbar/Navbar';
import { cookies } from 'next/headers';

type FrontPagePublicProps = {
  publicLand?: LandingResults[];
}

const FrontPagePublic = async ({ publicLand }: FrontPagePublicProps) => {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.has('auth_token');
  const mockFrontPage: LandingResults[] = [
    {
      id: 0,
      title: 'Aguarde un momento',
      picture: '/cabañaBackground.webp', // En Next.js, los assets estáticos van directamente referenciados a la raíz
      info_header: 'Nomades - Cabañas de pastores. Diseño, construcción y confort para tu espacio ideal.',
      description: 'Cargando...',
      enabled: true
    }
  ];

  const info = (!publicLand || publicLand.length === 0) ? mockFrontPage[0] : publicLand[0];
  const backgroundImageRender = info?.picture || '/cabañaBackground.webp';

  return (
    <div 
      className="min-h-screen flex flex-col w-full p-4 mx-auto bg-cover bg-center bg-no-repeat relative"
      style={{ backgroundImage: `url(${backgroundImageRender})` }}
    >
      {/* Capa oscura superpuesta para mejorar la legibilidad del texto sobre el fondo */}
      {/* <div className="absolute inset-0 bg-black/40 z-0"></div> */}

      {/* Contenido principal por encima de la capa oscura */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar isAuthenticated={isAuthenticated} />
        
        <main className="flex-1 flex flex-col items-start justify-end px-4 text-left mt-8 md:mt-12">
          <section className="w-full max-w-3xl">
            {/* Contenedor Glassmorphism reemplazando al antiguo caption-title */}
            <div className="bg-white/20 dark:bg-black/40 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20 dark:border-white/10 text-white transition-all">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mb-6 drop-shadow-lg tracking-tight">
                {info?.title}
              </h1>
              
              <p className="text-lg md:text-2xl mb-10 text-gray-100 drop-shadow-md font-medium">
                {info?.description}
              </p>
              
              <Link 
                href="/nuestro-trabajo"
                className="inline-block px-8 py-4 text-lg font-bold bg-white text-black dark:bg-black dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-800 hover:scale-105 transition-all duration-300 shadow-xl"
              >
                Nuestro trabajo...
              </Link>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default FrontPagePublic;