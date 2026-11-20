
const mongoose = require("mongoose");
require("dotenv").config();

const Product = require("../models/Product");

async function initData() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        // Delete old products
        await Product.deleteMany({});
        console.log("Old products deleted");

        const products = [
            {
                name: "Wireless Headphones",
                description: "Bluetooth headphones with clear sound",
                price: 4500,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
                stock: 20
            },
            {
                name: "Smart Watch",
                description: "Smart watch with fitness tracking",
                price: 6500,
                category: "Electronics",
                image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
                stock: 15
            },
            {
                name: "Casual T-Shirt",
                description: "Comfortable cotton T-shirt",
                price: 1200,
                category: "Clothing",
                image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
                stock: 30
            },
            {
                name: "Travel Backpack",
                description: "Durable backpack for daily use",
                price: 2800,
                category: "Accessories",
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500",
                stock: 12
            }
        ];

        const result = await Product.insertMany(products);

        console.log("New products inserted:", result.length);
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

initData();
