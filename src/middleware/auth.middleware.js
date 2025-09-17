import { asyncHandler } from "../utils/response.js";

import { getSignatures , authToken, tokenTypeEunm } from "../utils/security/token.js";



export const auth =(tokenType = tokenTypeEunm.access)=>{
 
return asyncHandler(async (req,res,next )=>{
             
        const {authorization } = req.headers;

        if(!authorization){
            return next(new Error("you must login", {cause:403}));
        }
        const [ bearerKey , token ] = authorization.split(" ");
        
        

        let signature ;
        if(tokenType == tokenTypeEunm.access){
            const { access_token_signature } = getSignatures(bearerKey);
            signature = access_token_signature;
        }else{
            const { refresh_token_signature } = getSignatures(bearerKey);
            signature = refresh_token_signature;
        }

        if(!signature){
            return next(new Error("invalid bearer key",{cause:401}))
        }

        req.user = await authToken({token , signature , next })
        next();
    });

}



