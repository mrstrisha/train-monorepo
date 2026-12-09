import { ObjectId } from "mongodb";
import { db } from "../../config/db.js";

export interface payment {
  _id: ObjectId;
  name: string;
  number: string;
  origin: string;
  destination: string;
  departureTime: string;
  arrivalTime: string;
  timezone: "Asia/Dhaka";
  fare: {
    amountMinor: number;
    currency: "BDT";
  };
  capacity: 100;
  confirmedCount: number;
  createdAt: string;
  updatedAt: string;
}
export const paymentsCollection = db.collection<payment>('payment');