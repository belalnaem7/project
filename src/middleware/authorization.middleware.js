

export const isValid= (roles) => {

    return (req,res,next) => {
        if(roles.includes(req.user.role)) return next()

        else return next(new Error("You are not allowed to do this",{cause:403}));
    };
}