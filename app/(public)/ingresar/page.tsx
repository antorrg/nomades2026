import LoginForm from './LoginForm';
import Link from 'next/link';
import { cookies } from 'next/headers';
import AlertLogin from './AlertLogin';

export const metadata = {
  title: 'Ingresar - Nomades',
  description: 'Iniciar sesión en la plataforma',
};

export default async function LoginPage() {
  const cookieStore = await cookies();
  const isAuthenticated = cookieStore.has("auth_token");

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <div className="w-full max-w-md card-custom p-8 glass">
        <div className="flex justify-between items-start mb-6">
          <img
            src="/nomadesFav.png"
            alt="Nomades Logo"
            width="95"
            height="57"
            className="mb-2"
          />
          <Link 
            href="/" 
            className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white transition-colors p-1"
            aria-label="Cerrar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 16 16">
              <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
            </svg>
          </Link>
        </div>
        <h1 className="text-2xl font-semibold mb-6 text-center">Inicie sesión</h1>
        {isAuthenticated ? <AlertLogin /> : <LoginForm />}
      </div>
    </div>
  );
}
