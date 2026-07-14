import Razorpay from "razorpay"
import { config } from "../config/config.js"

const razorpay = new Razorpay({
    key_id: config.RAZORPAY_KEY_ID,
    key_secret: config.RAZORPAY_KEY_SECRET
})


export const createOrder = async ({ amount, currency = "INR" }) => {
    const options = {
        amount: amount * 100, // amount in the smallest currency unit
        currency,
    }

    const order = await razorpay.orders.create(options)

    return order
}

// order object

// {
//     "amount": 3000,
//     "amount_due": 3000,
//     "amount_paid": 0,
//     "attempts": 0,
//     "created_at": 1782662366,
//     "currency": "INR",
//     "entity": "order",
//     "id": "order_T76prRdjNQYXWH",
//     "notes": [],
//     "offer_id": null,
//     "receipt": null,
//     "status": "created"
// }