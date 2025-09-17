import joi from"joi";
import { generalFields } from "../../middleware/validation.middleware.js";



export const login = {
    body:joi.object({}).keys({
        email:generalFields.email.required(),
        password:generalFields.password.required(),
    }),
    
}


export const signup = {

    body:login.body.append({
        fullName:generalFields.fullName.required(),
        confirmPassword:generalFields.confirmEmail.required(),
        age:joi.number().positive().integer().min(18).max(60).required(),

        gender:generalFields.gender.required(),
        }),
        phone:generalFields.phone.required()

  
    };
