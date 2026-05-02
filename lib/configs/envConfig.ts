

// Función helper para forzar strings (o lanzar error si es obligatorio)
const getRequiredEnv = (key: string): string => {
    const value = process.env[key];
    if (!value) {
        throw new Error(`❌ ERROR: La variable de entorno ${key} es obligatoria y no está definida.`);
    }
    return value;
};

// Función para valores opcionales con fallback
const getStringEnv = (key: string, defaultValue: string = ''): string => {
    return process.env[key] ?? defaultValue;
};

const getNumberEnv = (key: string, defaultValue: number): number => {
    const parsed = Number(process.env[key]);
    return isNaN(parsed) ? defaultValue : parsed;
};

const envConfig = {
    // Next.js inyecta NODE_ENV automáticamente ('development' | 'production' | 'test')
    Status: process.env.NODE_ENV || 'development',

    // Tu propia variable para definir entornos personalizados (fallback a development)
    AppEnv: getStringEnv('APP_ENV', 'unit'),

    // Aquí validamos que DATABASE_URL exista sí o sí para que la app no arranque si falta
    DatabaseUrl: getRequiredEnv('DATABASE_URL'),
    UserPicture: getStringEnv('USER_PICTURE'),
    RootEmail:getStringEnv('ROOT_EMAIL'),
    RootPass:getStringEnv('ROOT_PASSWORD')
} as const;

export default envConfig;
