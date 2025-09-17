import bcrypt from "bcryptjs";



export const generateHash = ({plainText , saltRound = +process.env.SALT_ROUND} = {}) => {
    return bcrypt.hashSync(plainText , saltRound)
}


export const compareHash = ({plainText , hash } = {}) => {
    return bcrypt.compareSync(plainText , hash)
}