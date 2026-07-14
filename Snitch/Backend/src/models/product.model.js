import mongoose from 'mongoose';
import priceSchema from "./price.schema.js";

const productSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true,
        default: "Clothing"
    },
    description: {
        type: String,
        required: true
    },
    seller: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    price: {
        type: priceSchema,
        required: true
    },
    images: [
        {
            url: {
                type: String,
                required: true
            }
        }
    ],
    variants: [
        {
            images: [
                {
                    url: {
                        type: String,
                        required: true
                    }
                }
            ],
            stock: {
                type: Number,
                default: 0
            },
            attributes: {     //kiske basis pe alag hai - color, size? since we don't know variants kiske basis pe alag hai , so ek object bana lenge aur sbhi variants ko store kr lenge
                type: Map,
                of: String
            },
            price: {
                type: priceSchema,
            }
        },

    ]
}, { timestamps: true })


const productModel = mongoose.model('product', productSchema);

export default productModel;