import {Router} from "express"
import {findallusers} from "../controllers/users.controllers.js"
 export const userrouter: Router = Router();
 userrouter.get('/',findallusers);