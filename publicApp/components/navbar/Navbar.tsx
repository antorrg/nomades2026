"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import "./navbar.css"
import ThemeSwitcher from "../shared/ThemeSwitcher"

interface NavbarProps {
  isAuthenticated?: boolean;
}

const Navbar = ({ isAuthenticated = false }: NavbarProps) => {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path

  return (
    <header className="mb-auto w-full">
      <div className="flex flex-col md:flex-row md:justify-between items-center py-4">
        <h1 className="text-2xl font-medium mb-4 md:mb-0 caption-nav colon-link flex items-center gap-1">
          <span>Nomades</span>
          <Link 
            href="/ingresar" 
            className="inline-block hover:opacity-70 transition-opacity"
          >
            :
          </Link>
          <span>Cabañas de pastores</span>
        </h1>
        
        <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6 caption-nav">
          <Link 
            href="/" 
            className={`font-bold py-1 transition-colors border-b-2 ${
              isActive("/") ? "border-current" : "border-transparent hover:border-gray-400"
            }`}
          >
            Inicio
          </Link>
          
          {isAuthenticated && (
            <Link 
              href="/admin" 
              className={`font-bold py-1 transition-colors border-b-2 bg-transparent ${
                isActive("/admin") ? "border-current" : "border-transparent hover:border-gray-400"
              }`}
            >
              Admin
            </Link>
          )}
          
          <Link 
            href="/videos" 
            className={`font-bold py-1 transition-colors border-b-2 ${
              isActive("/videos") ? "border-current" : "border-transparent hover:border-gray-400"
            }`}
          >
            Videos
          </Link>

          <Link 
            href="/contacto" 
            className={`font-bold py-1 transition-colors border-b-2 ${
              isActive("/contacto") ? "border-current" : "border-transparent hover:border-gray-400"
            }`}
          >
            Contacto
          </Link>
          
          <Link 
            href="/acerca" 
            className={`font-bold py-1 transition-colors border-b-2 ${
              isActive("/acerca") ? "border-current" : "border-transparent hover:border-gray-400"
            }`}
          >
            Acerca de
          </Link>
          
          <ThemeSwitcher />
        </nav>
      </div>
    </header>
  )
}

export default Navbar