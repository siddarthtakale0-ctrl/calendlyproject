import{findallusers as findallusersservice,findbyidservice} from '../services/users.service.js'
import {Request,Response} from "express"
 export async function findallusers(_req:Request,res:Response){
const response = await findallusersservice();
res.json(response);
 }
 export async function findbyid(_req:Request,res:Response) {
    const {id} = _req.params;
    const response = await findbyidservice(Number(id));
    res.json(response);
 }
 export async function createuser(req: Request, res: Response) {
   console.log(req.body);
  res.json({});
}