import {Request,Response,NextFunction} from "express"

export function errorhandler(_err:Error,_req:Request,res:Response,next:NextFunction){

res.json({
    message:"something went wrong",
})

}