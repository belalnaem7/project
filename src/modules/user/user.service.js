import { asyncHandler,successResponse } from "../../utils/response.js";
import { decrypt, encrypt } from "../../utils/security/encryption.js";
import { getSignatures } from "../../utils/security/token.js";
import { generateToken } from "../../utils/security/token.js";
import * as DBService from "../../DB/db.service.js"
import { userModel } from "../../DB/Models/User.model.js";

export const findUser = asyncHandler(async (req,res,next )=>{
    const {user } = req;
    user.phone = decrypt({cipherText:user.phone});
    return successResponse({res,status:201,data:user});
});

export const getUserProfile= asyncHandler(async (req,res,next )=>{
    const {userId } = req.params;
    const user = await DBService.findOne({model:userModel , filter:{_id:userId}});

    if(!user){
        return next(new Error("invalid user id",{cause:404}));
    }
    user.phone = decrypt({cipherText:user.phone});
    return successResponse({res,status:201,data:user});
}); 


export const refreshToken = asyncHandler(async (req,res,netx )=>{
    const { user} = req;
    const signatures = getSignatures(user.role);
     const access_token =  generateToken({
            payload:{_id:user._id},
            signature:signatures.access_token_signature,
            options:{expiresIn:process.env.ACCESS_TOKEN_EXPIRE_IN }
            });

    const refresh_token =  generateToken({
        payload:{_id:user._id},
        signature : signatures.refresh_token_signature,
        options:{expiresIn :process.env.REFRESH_TOKEN_EXPIRE_IN }
    });



    return successResponse({res,status:201,data:{ access_token,refresh_token}});
});


export const update = asyncHandler(async(req,res,next)=>{
    const { phone }  = req.body;

    if(phone){
        req.body.phone = encrypt({value:phone })
    }

    const result = await DBService.findOneAndUpdate({
        model:userModel ,
        filter:{_id:req.user._id},
        data:result,
    })

    return successResponse({res,status:200,massage:"Updated",data:result})


})