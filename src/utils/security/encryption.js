import CryptoJS from "crypto-js"



export const encrypt = ({value, key =process.env.ENCRYPT_KEY}= {}) => {
    return CryptoJS.AES.encrypt(value, key).toString()
}    


export const decrypt = ({
    cipherText,
    key = process.env.ENCRYPT_KEY,

    }={}) =>{
        return CryptoJS.AES.decrypt(cipherText, key).toString(CryptoJS.enc.Utf8);
    }