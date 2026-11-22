import {Router} from "express"
import {findallusers,findbyid} from "../controllers/users.controllers.js"
 export const userrouter: Router = Router();
 userrouter.get('/',findallusers);
 userrouter.get('/:id',findbyid);