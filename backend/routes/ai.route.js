// routes/aiRoutes.js
import express from "express";
import {handleChat} from "../controller/aichatbot.js";

const Airouter = express.Router();

// This mounts your controller at the POST endpoint
Airouter.post("/",handleChat);

export default Airouter;