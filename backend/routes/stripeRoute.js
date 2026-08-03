import { Router } from "express";
import express from 'express'
import { createPaymentIntent, getPaymentStatus, handleWebhook } from "../controller/stripeController.js";
const stripeRouter = Router();


stripeRouter.route('/webhook').post(express.raw({ type: 'application/json', handleWebhook }));
stripeRouter.route('/create-payment-intent').post(createPaymentIntent);
stripeRouter.route('/payment-status/:paymentIntentId').get(getPaymentStatus);


export { stripeRouter }