

"use client"

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const urlFace = "#"; // Reemplazar con la URL real
  const urlInstagram = "#"; // Reemplazar con la URL real
  
  const handleWhatsApp = () => {
    // Lógica para WhatsApp
  };

  return (
    <footer className="text-gray-500 py-12 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="flex flex-col md:flex-row gap-6 mb-8 md:mb-0">
            <a 
              href={urlFace} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-500 transition-colors font-medium"
            >
              <i className="bi bi-facebook text-blue-600 mr-3 text-2xl"></i>
              Facebook
            </a>
            
            <a 
              href={urlInstagram} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center text-gray-600 dark:text-gray-400 hover:text-pink-600 dark:hover:text-pink-500 transition-colors font-medium"
            >
              <i className="bi bi-instagram text-pink-600 mr-3 text-2xl"></i>
              Instagram
            </a>
            
            <button 
              onClick={handleWhatsApp} 
              className="flex items-center text-gray-600 dark:text-gray-400 hover:text-green-500 dark:hover:text-green-400 transition-colors font-medium cursor-pointer"
            >
              <i className="bi bi-whatsapp text-green-500 mr-3 text-2xl"></i>
              WhatsApp
            </button>
          </div>

          <button
            className="w-14 h-14 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-900 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300 transition-all shadow-sm hover:shadow-md hover:-translate-y-1"
            aria-label="Volver a inicio de pagina"
            style={{cursor:'pointer'}}
            onClick={scrollToTop}
          >
            <i className="bi bi-chevron-up text-2xl"></i>
          </button>
          
        </div>
      </div>
    </footer>
  )
}

export default Footer