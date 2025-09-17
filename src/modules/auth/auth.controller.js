import { Router } from "express";
import * as authService from "./auth.service.js"
import * as validetor from "./auth.validation.js"
import { validation } from "../../middleware/validation.middleware.js";
const authRouter = Router();

authRouter.post("/signup",validation(validetor.signup),authService.signup)

authRouter.post("/login",authService.login)

authRouter.post("/request-confirm-email",authService.requestConfirmEmail)

authRouter.post("/google-login",authService.signupWithGoogle)




export default authRouter;
