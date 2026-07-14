import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import productModel from "./src/models/product.model.js";
import userModel from "./src/models/user.model.js";
import mongoose from "mongoose";

dotenv.config();

const dummyClothes = [
    {
        title: "Classic White T-Shirt",
        description: "A premium cotton classic white t-shirt, perfect for everyday wear. Lightweight, breathable, and pre-shrunk.",
        price: { amount: 899, currency: "INR" },
        images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
        variants: [
            {
                stock: 50,
                attributes: { size: "M", color: "White" },
                images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
                price: { amount: 899, currency: "INR" }
            },
            {
                stock: 30,
                attributes: { size: "L", color: "White" },
                images: [{ url: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
                price: { amount: 899, currency: "INR" }
            }
        ]
    },
    {
        title: "Midnight Blue Denim Jacket",
        description: "Vintage-inspired denim jacket tailored for a modern fit. Features reinforced stitching and brass buttons.",
        price: { amount: 2499, currency: "INR" },
        images: [{ url: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
        variants: [
            {
                stock: 20,
                attributes: { size: "M", color: "Blue" },
                images: [{ url: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
                price: { amount: 2499, currency: "INR" }
            }
        ]
    },
    {
        title: "Charcoal Wool Trousers",
        description: "Elegant and comfortable wool trousers for formal and casual settings. Featuring a pleated front and tailored hem.",
        price: { amount: 3200, currency: "INR" },
        images: [{ url: "https://images.unsplash.com/photo-1594938298596-36f59c08ac14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
        variants: [
            {
                stock: 15,
                attributes: { size: "32", color: "Charcoal" },
                images: [{ url: "https://images.unsplash.com/photo-1594938298596-36f59c08ac14?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }]
            }
        ]
    },
    {
        title: "Oversized Beige Hoodie",
        description: "Stay warm and stylish with this ultra-soft oversized hoodie. Made from a heavy 400gsm cotton blend.",
        price: { amount: 1500, currency: "INR" },
        images: [{ url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
        variants: [
            {
                stock: 100,
                attributes: { size: "Free Size", color: "Beige" },
                images: [{ url: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }]
            }
        ]
    },
    {
        title: "Olive Cargo Pants",
        description: "Durable cotton cargo pants with 6 utility pockets. Relaxed fit through the thigh with adjustable ankle cuffs.",
        price: { amount: 1899, currency: "INR" },
        images: [{ url: "https://images.unsplash.com/photo-1624378439575-d1ead6bb19ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
        variants: [
            {
                stock: 40,
                attributes: { size: "30", color: "Olive" },
                images: [{ url: "https://images.unsplash.com/photo-1624378439575-d1ead6bb19ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }]
            },
            {
                stock: 35,
                attributes: { size: "32", color: "Olive" },
                images: [{ url: "https://images.unsplash.com/photo-1624378439575-d1ead6bb19ca?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }]
            }
        ]
    },
    {
        title: "Geometric Print Cuban Shirt",
        description: "A breezy rayon shirt with a bold geometric print and camp collar, perfect for summer.",
        price: { amount: 1199, currency: "INR" },
        images: [{ url: "https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
        variants: [
            {
                stock: 25,
                attributes: { size: "M", color: "Multi" },
                images: [{ url: "https://images.unsplash.com/photo-1603252109303-2751441dd157?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" }],
                price: { amount: 1199, currency: "INR" }
            }
        ]
    }
];

const seedDB = async () => {
    try {
        await connectDB();
        console.log("Database connected. Starting seeding...");

        let seller = await userModel.findOne({ role: "seller" });
        if (!seller) {
            console.log("No seller found. Creating a dummy seller...");
            seller = await userModel.create({
                email: "seller@dummy.com",
                fullname: "Dummy Seller",
                password: "password123",
                role: "seller"
            });
        }
        
        console.log("Using seller ID:", seller._id);

        const productsWithSeller = dummyClothes.map(p => ({
            ...p,
            seller: seller._id
        }));

        await productModel.insertMany(productsWithSeller);
        console.log("Successfully seeded 6 dummy products!");

        mongoose.connection.close();
    } catch (err) {
        console.error("Seeding failed:", err);
        process.exit(1);
    }
};

seedDB();
