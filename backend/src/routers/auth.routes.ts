import { Router } from "express";
import { ForgotPassword, LoginUser, LogoutUser, RefreshAccessToken, RegisterUser, ResendVerificationCode, ResetPassword, VerifyEmail } from "../controllers/auth.controller";

const authRouter = Router();

authRouter.post("/auth/register", RegisterUser);
authRouter.post("/auth/login", LoginUser);
authRouter.post("/auth/forgot-password", ForgotPassword);
authRouter.post("/auth/verify-email", VerifyEmail);
authRouter.post("/auth/refresh-token", RefreshAccessToken);
authRouter.post("/auth/resend-verification-code", ResendVerificationCode);
authRouter.post("/auth/reset-password", ResetPassword);
authRouter.post("/auth/logout", LogoutUser);

export default authRouter;