import { model, Schema } from "mongoose";

export const otpTyps = {
    confirm_email : "confirm_email",
}

const otpSchema  = new Schema({
       otp:{
            code:{
                type:String,
            },
            type:{
                type:String,
                eunm:[...Object.values(otpTyps)],
            }
        },
        email:{
            type:String,
            require:true
        }

});


export const otpModel = model("Otp" , otpSchema)