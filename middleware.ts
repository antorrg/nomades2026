import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Obtener la cookie de autenticación
  const token = request.cookies.get('auth_token')?.value;

  // Verificar si la ruta empieza con /admin
  const isAdminRoute = request.nextUrl.pathname.startsWith('/admin');

  if (isAdminRoute && !token) {
    // Si intenta acceder a una ruta protegida sin token,
    // redirigirlo inmediatamente a la página de login
    const loginUrl = new URL('/ingresar', request.url);
    return NextResponse.redirect(loginUrl);
  }

  // Opcional: Si el usuario ya está logueado e intenta ir a /ingresar,
  // podríamos redirigirlo al /admin (aunque ya tenemos el AlertLogin que lo ataja).
  /*
  const isLoginRoute = request.nextUrl.pathname === '/ingresar';
  if (isLoginRoute && token) {
    return NextResponse.redirect(new URL('/admin', request.url));
  }
  */

  return NextResponse.next();
}

// Configurar sobre qué rutas debe ejecutarse este middleware
export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - assets in public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|css|js)).*)',
  ],
};
