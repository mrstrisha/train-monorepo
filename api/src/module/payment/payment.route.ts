import { Router } from "express";
import paymentController from "./payment.controller.js";


export const paymentRoutes = Router();
paymentRoutes.get('/',paymentController.getAllPayments)