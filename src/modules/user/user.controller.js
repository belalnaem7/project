import { Router } from "express";
import * as userService from "./user.service.js"
import { auth } from "../../middleware/auth.middleware.js";
import { tokenTypeEunm } from "../../utils/security/token.js";
import { isValid } from "../../middleware/authorization.middleware.js";
import { endPoint } from "./user.endpoint.js";
import { validation } from "../../middleware/validation.middleware.js";
import * as validtor from "./user.validation.js"
const userRouter = Router();

userRouter.get(
    "/findUser",
    auth(),
    isValid(endPoint.findUSer),
    userService.findUser
);


userRouter.post("/refresh-token",
    auth(tokenTypeEunm.refresh),
    userService.refreshToken
);
userRouter.patch("/",auth(),validation(validtor.update),userService.update)

userRouter.get(
    "/:userId",
    validation(validtor.getUserProfile),
    userService.getUserProfile
);


export default userRouter;
