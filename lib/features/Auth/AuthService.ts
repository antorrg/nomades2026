import { processAndThrow } from "@/lib/configs/Errors/ErrorHandler";
import { Auth } from '../../shared/auth/Auth';

type UserPayload = { userId: string, email: string, role: string };
type UserLogin = (email: string, password: string) => Promise<UserPayload>;

export class AuthService {
    private userLogin: UserLogin;
    
    constructor(userLogin: UserLogin) {
        this.userLogin = userLogin;
    }

    async authenticate(email: string, password: string) {
        try {
            const user = await this.userLogin(email, password);
            // generateToken expects { id, email, role }
            const token = Auth.generateToken({ id: user.userId, email: user.email, role: user.role }, '1h');
            return { user, token };
        } catch (error) {
            processAndThrow(error, 'Error durante la autenticación');
        }
    }
}
