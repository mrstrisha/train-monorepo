import { Router } from "express";
import { trainRouter } from "../module/train/train.routes.js";
import { availabilityrouter } from "../module/availability/availability.route.js";
import {paymentRoutes} from "../module/payment/payment.route.js";
 export const router = Router();
router.use('/trainRouter' , trainRouter);
router.use('/ availabilityrouter', availabilityrouter);
router.use('/paymentRoutes',paymentRoutes);