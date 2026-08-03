import express from 'express';
import { getCountries, getCitiesByCountry } from '../controller/locationController.js';
const locationRoutes= express.Router();


// GET /api/location/countries
locationRoutes.get('/countries', getCountries);

// GET /api/location/cities/PK (or any country ISO code)
locationRoutes.get('/cities/:countryIso', getCitiesByCountry);

export default locationRoutes;