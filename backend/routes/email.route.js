import { Router } from "express";
import { Sentemail } from "../controller/useremail.contollar.js";
import { schemaValidation } from "../middlewares/schemaValidation.js";
import { subscribeSchema } from "../schemas/subscribe.scheema.js";


const subscribeRoute = Router();

subscribeRoute.post("/subscribe",schemaValidation(subscribeSchema),Sentemail)


export default subscribeRoute;