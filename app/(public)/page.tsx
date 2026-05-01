import type { Metadata } from 'next';
import { homedata } from '../../helpersDev/mocks';
import FrontPagePublic from '../../publicApp/features/home/FrontPagePublic';
import Carousel from '../../publicApp/features/home/Carousel';
import Marketing from '../../publicApp/features/home/Marketing';
import SocialNetworks from '../../publicApp/features/home/SocialNetworks';
import Footer from '../../publicApp/components/footer/Footer';

// Extraemos la metadata de los mocks tal como se solicitó
const homeInfo = homedata[0];

export const metadata: Metadata = {
  title: 'Nomades | Cabañas de pastores',
  description: homeInfo.info_header,
  openGraph: {
    title: 'Nomades | Cabañas de pastores',
    description: homeInfo.info_header,
    images: [homeInfo.picture],
  }
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-black transition-colors">
      {/* 1. Portada (Incluye el Navbar por dentro) */}
      <FrontPagePublic publicLand={homedata}/>
      
      <div className="flex-grow flex flex-col items-center w-full">
        {/* 2. Carrusel */}
        <section className="w-full py-12 md:py-20 bg-gray-50 dark:bg-gray-900/30">
          <Carousel />
        </section>
        
        {/* 3. Marketing */}
        <section className="w-full bg-white dark:bg-black">
          <Marketing />
        </section>
        
        {/* 4. Social Networks */}
        <section className="w-full bg-gray-50 dark:bg-gray-900/30 border-t border-gray-200 dark:border-gray-800">
          <SocialNetworks />
        </section>
      </div>
      
      {/* Footer al final de la página */}
      <Footer />
    </div>
  );
}
