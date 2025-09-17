import joi from "joi";

import { generalFields } from "../../middleware/validation.middleware.js";




export const getUserProfile = {
    params:  joi.object({}).keys({
        userId: generalFields.id.required(),
})
}


export const update = {
    body: joi.object().keys({
        firstName :generalFields.name ,
        lastName: generalFields.name, 
        phone : generalFields.phone, 
        gender: generalFields.gender,
})}