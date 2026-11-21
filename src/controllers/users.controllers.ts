import{findallusers as findallusersservice} from '../services/users.service.js'
import {Request,Response} from "express"
 export async function findallusers(_req:Request,res:Response){
const response = await findallusersservice();
res.json(response);
 }