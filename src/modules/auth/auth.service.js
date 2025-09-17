import { providers,  userModel } from "../../DB/Models/User.model.js";
import { asyncHandler, successResponse } from "../../utils/response.js";
import * as DBService from "../../DB/db.service.js"
import {generateHash } from "../../utils/security/hash.js";
import {  encrypt } from "../../utils/security/encryption.js";
import { compareSync } from "bcryptjs";
import { generateToken, getSignatures } from "../../utils/security/token.js";
import { OAuth2Client } from "google-auth-library";
import { sendEmail } from "../../utils/security/send-email.service.js";
import { otpModel, otpTyps } from "../../DB/Models/Otp.model.js";


export const signup = asyncHandler(async(req , res,next)=>{

    const {fullName , email ,gender , password , phone} = req.body;





    // const checkOtp = await DBService.findOne({
    //     model:otpModel,
    //     filter:{code:otp,type:otpTyps.confirm_email}
    // });

    // if(!checkOtp){
    //     return next(new Error("Worng OTP " ,{cause:400}))
    // }

    if(await DBService.findOne({model:userModel,filter:{email} }))
        return  res.status(409).json({massge:"email alredy exist"});

    const user = await DBService.create({
        model:userModel ,
        data:[
            {
                fullName ,
                email ,
                gender ,
                password:generateHash({plainText:password }),
                phone:encrypt({value: phone}),
                // role:roleEnum.admin,
            }
        ]
        });



    return successResponse({res,status:201,data:user});
 
});


export const requestConfirmEmail = asyncHandler(async (req,res,next)=>{
    
    const {email } = req.body;

    const otp = Math.floor(Math.random * 10000 + 99999).toString();

    await DBService.create({
        model:otpModel,
        data:{code:otp , type:otpTyps.confirm_email,email}
    });

    await sendEmail({
        to:email, 
        html:`  <h1>  Hello From Sarha</h1>` ,
        subject:`Your OTP is ${otp}`,
    });

    return successResponse({res , status:200 , massage:"OTP send"})
});



export const login = asyncHandler(async (req,res,next) =>{

    const { email , password} = req.body;
    const user = await userModel.findOne({ email })
    if(!email || !compareSync (password , user.password)){
        return next(new Error( " invalid info ",{ cause:400}))
    };

    const signatures = getSignatures(user.role)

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

    return successResponse({res , status:200 , data:{access_token , refresh_token},massge:"login"})
})

const validateIdTokenFromGoogle = async(idToken)=>{
    const client = new OAuth2Client();
    const ticket = await client.verifyIdToken({
        idToken,
        audience:process.env.CLIENT_ID ,
    });


    const payload = ticket.getPayload();

    return payload;
    
};

export const signupWithGoogle = asyncHandler(async(req,res,next)=>{
    const { idToken } =req.body;
    const payload =await validateIdTokenFromGoogle(idToken);
    const { name , email } = payload;

    const [ firstName , lastName ] = name.split(" ");

    const userExist = await DBService.findOne({
        model:userModel,
        filter:{ email },
    });
    if(!userExist){
        userExist = await DBService.create({
            model:userModel,
            data:{
                firstName ,
                lastName ,
                email,
                provider:providers.GOOGLE,
            },
        });
    }
   
    const signatures = getSignatures(userExist.role)

    const access_token =  generateToken({
        payload:{_id:userExist._id},
        signature:signatures.access_token_signature,
        options:{expiresIn:process.env.ACCESS_TOKEN_EXPIRE_IN }
        });

    const refresh_token =  generateToken({
        payload:{_id:userExist._id},
        signature : signatures.refresh_token_signature,
        options:{expiresIn :process.env.REFRESH_TOKEN_EXPIRE_IN }
    });

    


    return successResponse({
        res ,
        status:200 ,
        data:{access_token , refresh_token},
        massge:"login",
    });
}
);

 


