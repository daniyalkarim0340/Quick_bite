import Router from "express";
import { getCurrency, getRates, setCurrency } from "../controller/currencyController.js"
import { authMiddleware } from "../middlewares/authmiddleware.js"

const currencyRouter = Router();

// GET  /api/currency/rates  → live exchange rates (no auth, public)
currencyRouter.route('/rates').get(getRates);

// GET  /api/currency  → get current user's currency
currencyRouter.route('/').get(authMiddleware, getCurrency);

// PATCH /api/currency → update current user's currency
currencyRouter.route('/').patch(authMiddleware, setCurrency);

export default currencyRouter;