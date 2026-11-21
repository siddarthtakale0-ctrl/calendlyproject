import {getall} from "../repositories/user.repository.js"



export async function findallusers() {
 const users = await getall();
 return users;
}