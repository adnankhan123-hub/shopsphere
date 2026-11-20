
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer";
import Main from "./components/maan";
import ProductDetails from "./Pages/ProductDetails.jsx";
import EditProduct from "./Pages/EditProduct.jsx";
import AddProduct from "./Pages/AddProduct";

import "./App.css";

function App() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [cart, setCart] = useState([]);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const response = await fetch(
                    "http://localhost:8080/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(data);
            } catch (error) {
                console.log("Error:", error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProducts();
    }, []);

    // Add product to cart
    const handleAddToCart = (product) => {
        setCart((previousCart) => [...previousCart, product]);

        alert(`${product.name} added to cart!`);
    };

    return (
        <BrowserRouter>
            <div className="app-container">
                <Header title="ShopSphere" />

                <Routes>
                    <Route
                        path="/"
                        element={
                            <Main
                                products={products}
                                loading={loading}
                                onAddToCart={handleAddToCart}
                            />
                        }
                    />

                    <Route
                        path="/products/:id"
                        element={<ProductDetails />}
                    />

                    <Route
                        path="/products/:id/edit"
                        element={<EditProduct />}
                    />

                    <Route
                        path="/products/add"
                        element={<AddProduct />}
                    />
                </Routes>

                <Footer companyName="ShopSphere" />
            </div>
        </BrowserRouter>
    );
}

export default App;
