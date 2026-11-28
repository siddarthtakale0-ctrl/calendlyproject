import {Router} from "express"
import {findallusers,findbyid,createuser} from "../controllers/users.controllers.js"
 export const userrouter: Router = Router();
 userrouter.get('/',findallusers);
 userrouter.get('/:id',findbyid);
 userrouter.post('/',createuser);