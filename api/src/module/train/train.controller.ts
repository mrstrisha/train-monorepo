import type { Request, Response } from "express"
import trainServices from "./train.services.js";

const getAllTrains = async(req:Request,res:Response)=>{
    const train = await trainServices.loadAllTrains();
    res.send({data:train})
}

export default {
   getAllTrains
};