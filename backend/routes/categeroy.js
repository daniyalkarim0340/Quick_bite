import express from "express";
import { getCategories } from "../controller/categeroy.js";


const catergoryrouter = express.Router();


catergoryrouter.get("/", getCategories);

export default catergoryrouter;