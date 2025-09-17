import mongoose from "mongoose"




const connectDBl =async ()=>{
  try {

    const uri = process.env.CONNECTION_URI_LOCAL;
    await mongoose.connect(uri);
    console.log("Db connection Sucssesfly");
    
  } catch (error) {
    console.log("Db connection field",error.massage);
    
  }
}

export default connectDBl;