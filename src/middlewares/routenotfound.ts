import { NextFunction } from "express";
import { Request,Response } from "express";
import { notFound } from "../utils/apierror.js";
export const routenotfound =(_req:Request,_res:Response,next:NextFunction)=>{
    next(notFound('route not found'));
}