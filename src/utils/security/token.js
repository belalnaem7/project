import jwt from "jsonwebtoken";
import { roleEnum,userModel } from "../../DB/Models/User.model.js";
import * as DBService from "../../DB/db.service.js"

export const tokenTypeEunm = {access:"access" , refresh:"refresh"};
export const generateToken = ({
    payload, 
    signature = process.env.ACCESS_USER_TOKEN_SIGNATURE,
    options = {}
} = {}) =>{
    return  jwt.sign(payload , signature , options)
};

export const  decodeToken= ({
    token ,
    signature =process.env.ACCESS_USER_TOKEN_SIGNATURE
} = {}) =>{
    return jwt.verify(token , signature);

};    

export const getSignatures = (role = roleEnum.user)=>{
        const signatures ={
            access_token_signature:undefined , 
            refresh_token_signature:undefined
        };
    
        switch(role){
            case roleEnum.user:     //user
            case process.env.USER_KEY: //Bearer
                signatures.access_token_signature = process.env.ACCESS_USER_TOKEN_SIGNATURE;
                signatures.refresh_token_signature = process.env.REFRESH_USER_TOKEN_SIGNATURE;
                            
            break;
            case roleEnum.admin:  //admin
            case process.env.ADMIN_KEY:  //System
                signatures.access_token_signature = process.env.ACCESS_ADMIN_TOKEN_SIGNATURE;
                signatures.refresh_token_signature = process.env.REFRESH_ADMIN_TOKEN_SIGNATURE;
                            
            break;
            
        }
        return signatures;
};


export const authToken =async ({ token,signature,netx}) =>{

        const tokenData = decodeToken({
            token,
            signature 
        })

        const user = await DBService.findOne({
            model:userModel ,
            filter:{ _id:tokenData._id }
            });

        if(!user){
            return netx(new Error("user not found ,signup",{cause:404}))
        };
        return user
}