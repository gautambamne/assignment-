import type{ Request, Response , NextFunction} from "express"
import { verifyAccessToken } from "../utils/jwt.utils"
import ApiError from "../advices/ApiError"
import ApiResponse from "../advices/ApiResponse"

declare global{
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const AuthMiddleware = (req: Request, res: Response, next: NextFunction): void =>{
    try {
        const authHeader = req.headers.authorization;
        const cookieToken = req.cookies.accessToken;

        let token: string | null = null;

        if(authHeader && authHeader.startsWith('Bearer ')){
            token = authHeader.substring(7); //remove bearer from prefix
        }
        else if(cookieToken){
            token = cookieToken;
        }

        if(!token){
            res.status(401).json(new ApiResponse(null, new ApiError(401, 'Unauthorized: No token provided')));
            return;
        }

        const user = verifyAccessToken(token);
        if(!user){
            res.status(401).json(new ApiResponse(null, new ApiError(401, 'Unauthorized: Invalid token')));
            return;
        }

        req.user = user;
        next();
        
    } catch (error) {
            console.error('Auth middleware error:', error);
            res.status(500).json(
            new ApiResponse(null, new ApiError(500, 'Internal server error during authentication'))
        );
    }
}