import nodemailer from "nodemailer";


export const sendEmail =async ({to, html, subject })=>{
    //transporter => smtp
    const transporter =  nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 587,
        secure:false,
        tls:{rejectUnauthorized:false},
        auth:{
            user:process.env.EMAIL,
            pass:process.env.PASS,
        },
    });

    const inFo = await transporter.sendMail({
        from:process.env.EMAIL,
        to,
        html,
        subject,
    });
    console.log(inFo);
    
};