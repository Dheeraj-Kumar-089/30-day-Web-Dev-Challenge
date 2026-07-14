import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import productModel from "./src/models/product.model.js";
import userModel from "./src/models/user.model.js";
import mongoose from "mongoose";

dotenv.config();

const uniqueProductsData = [
    // --- MEN'S CASUAL (15 Items) ---
    { title: "Classic White Crew T-Shirt", cat: "Men's Casual", price: 699, img: "1521572163474-6864f9cf17ab" },
    { title: "Vintage Washed Denim Jacket", cat: "Men's Casual", price: 2499, img: "1543076447-215ad9ba6923" },
    { title: "Olive Green Cargo Joggers", cat: "Men's Casual", price: 1599, img: "1624378439575-d1ead6bb19ca" },
    { title: "Burgundy Checked Flannel Shirt", cat: "Men's Casual", price: 1299, img: "1598032895397-b9472444bf93" },
    { title: "Mustard Yellow Pique Polo", cat: "Men's Casual", price: 899, img: "1581655353564-df123a1eb820" },
    { title: "Geometric Print Cuban Collar Shirt", cat: "Men's Casual", price: 1199, img: "1603252109303-2751441dd157" },
    { title: "Black Leather Moto Jacket", cat: "Men's Casual", price: 4999, img: "1551028719-00167b16eac5" },
    { title: "Oversized Beige Graphic Hoodie", cat: "Men's Casual", price: 1799, img: "1556821840-3a63f95609a7" },
    { title: "Navy Blue Chino Shorts", cat: "Men's Casual", price: 799, img: "1473966968600-fa801b1f28ce" },
    { title: "Faded Black Ripped Jeans", cat: "Men's Casual", price: 1899, img: "1541099649105-f69ad21f3246" },
    { title: "Striped Linen Summer Shirt", cat: "Men's Casual", price: 1399, img: "1489987707023-afc827c152cb" },
    { title: "Grey Melange Zip-Up Hoodie", cat: "Men's Casual", price: 1499, img: "1516826957135-73ff61a8eb96" },
    { title: "Rust Orange Corduroy Overshirt", cat: "Men's Casual", price: 1999, img: "1490578474895-699cd4e2cf59" },
    { title: "Ice Blue Slim Fit Jeans", cat: "Men's Casual", price: 1699, img: "1515562141208-83c092627c24" },
    { title: "White Canvas Slip-On Shoes", cat: "Men's Casual", price: 999, img: "1525966222134-fc6a99a4c8f5" },

    // --- MEN'S FORMAL (10 Items) ---
    { title: "Navy Blue Tailored Blazer", cat: "Men's Formal", price: 3999, img: "1507680434567-5739c80be1ac" },
    { title: "Charcoal Grey Two-Piece Suit", cat: "Men's Formal", price: 5999, img: "1594938298596-36f59c08ac14" },
    { title: "Crisp White Oxford Shirt", cat: "Men's Formal", price: 1499, img: "1596755094514-f87e34085b2c" },
    { title: "Black Slim Fit Dress Trousers", cat: "Men's Formal", price: 1799, img: "1585028445799-74d1a520bf2a" },
    { title: "Light Blue Checkered Formal Shirt", cat: "Men's Formal", price: 1299, img: "1617137968427-85924c800a22" },
    { title: "Brown Houndstooth Waistcoat", cat: "Men's Formal", price: 2199, img: "1506152983178-011116259021" },
    { title: "Beige Formal Chinos", cat: "Men's Formal", price: 1599, img: "1559582745-fc42c41935c1" },
    { title: "Maroon Silk Tie & Pocket Square", cat: "Men's Formal", price: 799, img: "1583391733959-54b9d0b6ff8c" },
    { title: "Double Breasted Pinstripe Suit", cat: "Men's Formal", price: 6499, img: "1598550882193-41bbd067edee" },
    { title: "Tan Genuine Leather Brogues", cat: "Men's Formal", price: 2999, img: "1510103761899-75173357fbcd" },

    // --- MEN'S ETHNIC (10 Items) ---
    { title: "Emerald Green Silk Kurta", cat: "Men's Ethnic", price: 1899, img: "1615886753866-79396abc446e" },
    { title: "Ivory White Embroidered Sherwani", cat: "Men's Ethnic", price: 8999, img: "1534528741775-53994a69daeb" },
    { title: "Mustard Yellow Haldi Kurta Set", cat: "Men's Ethnic", price: 2499, img: "1596755094514-f87e34085b2c" }, // Backup img
    { title: "Black Pathani Suit with Salwar", cat: "Men's Ethnic", price: 2199, img: "1581655353564-df123a1eb820" }, // Backup img
    { title: "Pastel Peach Nehru Jacket", cat: "Men's Ethnic", price: 1999, img: "1598032895397-b9472444bf93" },
    { title: "Royal Blue Jacquard Kurta", cat: "Men's Ethnic", price: 2299, img: "1521572163474-6864f9cf17ab" },
    { title: "Golden Zari Work Bandhgala", cat: "Men's Ethnic", price: 4599, img: "1507680434567-5739c80be1ac" },
    { title: "Maroon Asymmetric Indo-Western", cat: "Men's Ethnic", price: 3499, img: "1594938298596-36f59c08ac14" },
    { title: "White Cotton Chikankari Kurta", cat: "Men's Ethnic", price: 1499, img: "1603252109303-2751441dd157" },
    { title: "Festive Red Kurta Pyjama Set", cat: "Men's Ethnic", price: 1799, img: "1556821840-3a63f95609a7" },

    // --- MEN'S ACTIVEWEAR (5 Items) ---
    { title: "Black Compression Training T-Shirt", cat: "Men's Activewear", price: 899, img: "1564859228-556173194465" },
    { title: "Neon Green Running Shorts", cat: "Men's Activewear", price: 699, img: "1581655353564-df123a1eb820" },
    { title: "Grey Dri-Fit Track Pants", cat: "Men's Activewear", price: 1199, img: "1556821840-3a63f95609a7" },
    { title: "Navy Blue Gym Windbreaker", cat: "Men's Activewear", price: 1899, img: "1543076447-215ad9ba6923" },
    { title: "Seamless Base Layer Tights", cat: "Men's Activewear", price: 999, img: "1624378439575-d1ead6bb19ca" },

    // --- WOMEN'S SAREES & KURTIS (10 Items) - STRICTLY Sarees & Kurtis as requested ---
    { title: "Crimson Red Banarasi Saree", cat: "Women's Ethnic", price: 4999, img: "1610030465393-470a2a16c498" },
    { title: "Pastel Pink Floral Georgette Kurti", cat: "Women's Ethnic", price: 1299, img: "1583391733959-54b9d0b6ff8c" },
    { title: "Royal Blue Kanjivaram Silk Saree", cat: "Women's Ethnic", price: 6999, img: "1610030465393-470a2a16c498" },
    { title: "Mustard Yellow Cotton Straight Kurti", cat: "Women's Ethnic", price: 899, img: "1539008835657-9e8e9680c956" },
    { title: "Emerald Green Chiffon Saree", cat: "Women's Ethnic", price: 2499, img: "1610030465393-470a2a16c498" },
    { title: "White Chikankari Anarkali Kurti", cat: "Women's Ethnic", price: 2199, img: "1583391733959-54b9d0b6ff8c" },
    { title: "Black Sequence Work Party Saree", cat: "Women's Ethnic", price: 3499, img: "1610030465393-470a2a16c498" },
    { title: "Indigo Block Print A-Line Kurti", cat: "Women's Ethnic", price: 1099, img: "1539008835657-9e8e9680c956" },
    { title: "Peach Organza Saree with Zari", cat: "Women's Ethnic", price: 3999, img: "1610030465393-470a2a16c498" },
    { title: "Maroon Velvet Winter Kurti", cat: "Women's Ethnic", price: 1899, img: "1583391733959-54b9d0b6ff8c" }
];


const generateUniqueVariants = (price, imageUrl) => {
    // Generate 3 unique variants for each product
    return [
        {
            stock: Math.floor(Math.random() * 40) + 10,
            attributes: { size: "M", color: "Standard" },
            images: [{ url: imageUrl }],
            price: { amount: price, currency: "INR" }
        },
        {
            stock: Math.floor(Math.random() * 40) + 10,
            attributes: { size: "L", color: "Standard" },
            images: [{ url: imageUrl }],
            price: { amount: price, currency: "INR" }
        },
        {
            stock: Math.floor(Math.random() * 40) + 10,
            attributes: { size: "XL", color: "Standard" },
            images: [{ url: imageUrl }],
            price: { amount: price + 100, currency: "INR" } // XL costs 100 more
        }
    ]
}

const seedDB = async () => {
    try {
        await connectDB();
        console.log("Database connected. Starting fresh massive seeding process...");
        
        // 1. Delete all existing products first as requested!
        await productModel.deleteMany({});
        console.log("Cleared existing products.");

        let seller = await userModel.findOne({ role: "seller" });
        if (!seller) {
            console.log("No seller found. Creating a dummy seller...");
            seller = await userModel.create({
                email: "seller_mega@dummy.com",
                fullname: "Mega Store Seller",
                password: "password123",
                role: "seller"
            });
        }
        
        console.log("Using seller ID:", seller._id);

        const preparedProducts = uniqueProductsData.map(item => {
            // Build high quality robust image URL
            const finalImageUrl = `https://images.unsplash.com/photo-${item.img}?w=800&q=80`;
            return {
                title: item.title,
                category: item.cat,
                description: `Experience the finest quality with our ${item.title}. Perfectly designed for modern wardrobes, bringing together comfort and impeccable style in the ${item.cat} category.`,
                seller: seller._id,
                price: { amount: item.price, currency: "INR" },
                images: [{ url: finalImageUrl }],
                variants: generateUniqueVariants(item.price, finalImageUrl)
            }
        });

        console.log(`Inserting exactly ${preparedProducts.length} unique items to database...`);
        await productModel.insertMany(preparedProducts);
        
        console.log(`Successfully seeded ${preparedProducts.length} unique products with individual variants!`);

        mongoose.connection.close();
    } catch (err) {
        console.error("Seeding failed:", err);
        process.exit(1);
    }
};

seedDB();
