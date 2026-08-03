import express from 'express';
import { checkPostcode } from "../controller/postalControler.js"
import { schemaValidation } from '../middlewares/schemaValidation.js';
import { postalCodeSchema } from '../schemas/postalSchema.js';

    const postalrouter = express.Router();

postalrouter.post('/check-postcode', schemaValidation(postalCodeSchema), checkPostcode);

export default postalrouter;