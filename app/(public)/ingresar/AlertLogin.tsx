"use client";

import { useRouter } from 'next/navigation';
import { useActionState } from 'react';
import { logoutAction } from '@/lib/actions/AuthActions';

export default function AlertLogin() {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(logoutAction as any, null);

  return (
    <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-800 p-4 rounded shadow-sm w-full">
      <div className="flex items-center mb-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-exclamation-triangle-fill mr-2" viewBox="0 0 16 16">
          <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
        </svg>
        <h3 className="text-lg font-bold">¡¡Advertencia!!</h3>
      </div>
      <p className="mb-2">
        Su sesión ya está iniciada. ¿Desea cerrar sesión?
      </p>
      <p className="mb-4 text-sm">
        Si es así pulse <strong>"Cerrar sesión"</strong>, para mantenerla pulse <strong>"Volver"</strong>.
      </p>
      <hr className="border-yellow-300 mb-4" />
      <div className="flex flex-row justify-between items-center">
        <button 
          onClick={() => router.push('/')} 
          type="button"
          className="px-4 py-2 text-sm bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded transition-colors"
        >
          Volver al Inicio
        </button>
        <form action={formAction}>
          <button 
            type="submit"
            disabled={isPending}
            className="px-4 py-2 text-sm bg-yellow-500 hover:bg-yellow-600 text-white rounded transition-colors flex items-center"
          >
            {isPending ? (
              <span className="inline-block h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
            ) : null}
            Cerrar sesión
          </button>
        </form>
      </div>
    </div>
  );
}
