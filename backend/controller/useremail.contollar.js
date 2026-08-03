import asyncHandler from "express-async-handler";
import eventBus from "../events/eventBus.js";
import { USER_EVENTS } from "../events/eventConstant.js";



const Sentemail= asyncHandler(async(req,res)=>{
    const {email}=req.body;
    eventBus.emit(USER_EVENTS.USER_SUBCRIBE, email );
    res.status(200).json({message:"Email received successfully!", user:email})
})


                    


export {Sentemail}