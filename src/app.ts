   // import express ,{express,NextFunction} from 'express'
   import express, { type Request, type Response, type NextFunction } from 'express';
import {errorhandler} from './middlewares/errorhandler.js'
import{userrouter} from './routers/user.router.js'
import { ApiError } from './utils/apierror.js';
import { routenotfound } from './middlewares/routenotfound.js';
const app = express();

function logrequest(req:Request,res:Response,next:NextFunction){
    console.log(req.url);
    next();
}
app.use(express.json());
app.use(express.text());
app.get('/health', logrequest,(_req,res)=> {
    res.json({
        status:'ok!',
        timestamp: new Date().toISOString()
    })
});
app.use('/api/users',userrouter);

app.use(routenotfound)
app.use(errorhandler);
export{
    app
};
