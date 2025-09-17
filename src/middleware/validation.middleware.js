import { Types } from "mongoose";
import { asyncHandler } from "../utils/response.js";
import joi from"joi";


export const validation = (schema)=>{

    return asyncHandler(async(req,res,next)=>{
        const validationErros= [];
    for(const key of Object.keys(schema)){
        
        const validationResult = schema[key].validate( req[key] ,{abortEarly:false});

        if(validationResult.error){
            validationErros.push({key , validationErros:validationResult.error});
        }
    }
    if (validationErros.length){
        return res.status(400).json({
            err_message:"validation error",
            validationErros})
    }

    return next();
});
};


export const generalFields ={
       id: joi.custom((value,helpers)=>{
            if(Types.ObjectId.isValid(value)){
                return value;
            }
            return helpers.message("invalid object id")
        }),
        email:joi.string()
            .pattern(new RegExp(/^[a-zA-z0-9.]{3,32}@(gmail|outlooh|icloud)([.](com|net))?[.](com|net)$/))
            .messages({
                "string.pattern.base" : "not domain must be following the patern",
                "any.required":" you must be enter email",
            }),
        password:joi.string()
            .pattern(new RegExp(/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%^&*]).{8,16}$/))
            .messages({"string.pattern.base":"your pass must following pattern"}),
            
            confirmEmail:joi
            .string()
            .valid(joi.ref("password"))
            .required().
            messages({
                "any.only":"confirmPassword must the same passwors"
                
            }),
            
            phone: joi
            .string()
            .pattern(new RegExp(/^(01|\+201|00201)[0125][0-9]{8}$/))
            
            .messages({
                "string.pattern.base": "Phone must be a valid Egyptian number",
                "any.required": "Phone is required"
            }),
            gender:joi.string().valid("Male","Female").required(),
            
            fullName:joi.string()
                .pattern(new RegExp(/^[A-Z]{1}[a-z]{2,10}\s[A-z]{1}[a-z]{2,10}$/))
                .messages({"any.required":" you must be enter fullName","string.pattern.base":"your fullNaame must following pattern"}),

            name:joi.string()
                .pattern(new RegExp(/^[A-Z]{1}[a-z]{2,10}$/))
                .messages({"any.required":" you must be enter Name","string.pattern.base":"your Name must following pattern"}),
    };