import commonAPI from "./commonApi"
import { server_url } from "./serverUrl"


// register API
export const registerAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/register`,reqBody)
}

// login API
export const loginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/login`,reqBody)
}

// google login API
export const googleLoginAPI= async(reqBody)=>{
    return await commonAPI("POST",`${server_url}/google-login`,reqBody)
}