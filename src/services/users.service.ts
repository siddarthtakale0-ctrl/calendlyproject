import {getall,getbyid} from "../repositories/user.repository.js"
import { notFound } from "../utils/apierror.js";



export async function findallusers() {
 const users = await getall();
 return users;
}

 export async function findbyidservice(id:number){
    const user = await getbyid(id);
    if(!user){
        throw notFound("user not found");
    }
    return user;
 }