import { model, Schema } from "mongoose";


export const genderEnum = {male :"Male" , female : "Female"}
export const roleEnum = {user:"user" , admin :"admin"}
export const providers = {
    SYSTEM:"system",
    GOOGLE:"google"
}

const userSchema  = new Schema(
    {
        firstName:{
            type:String,
            require:true,
            minLength:2,
            maxLength:[20,"firstName must be grater than 20"],
        },
        lastName:{
            type:String,
            require:true,
            minLength:2,
            maxLength:[20,"lastName must be grater than 20"],
        },
        email:{
            type:String,
            require:true,
            unique:true,
        },
        password:{
            type:String,
            require:function (){
                if(this.provider == providers.SYSTEM) return true
                else return false;
            },
        },
        gender:{
            type:String,
            enum:Object.values(genderEnum),
            default:genderEnum.male,
        },
        role:{
            type:String,
            enum:Object.values(roleEnum),
            default:roleEnum.user,
        },
        confirmed:{
            type:Boolean,
            default: function (){
                if(this.provider == providers.SYSTEM) return false
                else return true;
            },
        },
        provider:{
            type:String,
            enum:[...Object.values(providers)],

        },
        phone:{
            type :String,
            require:false,
        },

    },
    {
        timestamps:true,
        toObject:{
            virtuals:true
        },
        toJSON:{
            virtuals:true
        }
    }
);

userSchema.virtual("fullName").set(function(value){
    const[firstName , lastName] = value.split(" ");
    this.set({firstName , lastName });
}).get(function(){
    return this.firstName + " " + this.lastName
});


export const userModel = model("User",userSchema);








