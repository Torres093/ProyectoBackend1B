import {Schema, model} from "mongoose"
const userSchema = Schema({
    name: {type: String},
    email: {type: String},
    password: {type: String}, 
    isVerified: {type: Boolean}, 
    logingAttemps: {type: Number}, 
    timeOut: {type: Number} 

})
export default models ("users", userSchema)