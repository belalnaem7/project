import express from "express";
import connectDBl from "./DB/db.connection.js";
import authRouter from "./modules/auth/auth.controller.js";
import userRouter from "./modules/user/user.controller.js";
import { config } from "dotenv";
import path from "path";
import { globalErrHandling } from "./utils/response.js";
import cors from "cors";
import { sendEmail } from "./utils/security/send-email.service.js";

config({path:path.resolve("./src/config/.env.dev")});

// console.log(process.env.MOOD);


async function bootstrap(){

    const app = express();
    const port= process.env.PORT || 3001 ;
    app.use(express.json());

    // DB connection
    await connectDBl();
  
    

    app.use(cors({origin:"*",}))
    // API router
    app.use("/auth",authRouter)
    app.use("/user",userRouter)

    app.use(globalErrHandling)
app.listen(port, () => console.log(`Server Is Runing In Port ${port} `));
};

export default bootstrap;
