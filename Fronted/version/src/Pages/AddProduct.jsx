
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./addProduct.css";

function AddProduct() {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        stock: "",
        description: "",
        image: "",
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await fetch(
                "http://localhost:8080/products",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({
                        ...formData,
                        price: Number(formData.price),
                        stock: Number(formData.stock),
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to add product"
                );
            }

            alert("Product added successfully!");
            navigate("/");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="add-product-container">
            <div className="add-product-card">
                <button
                    type="button"
                    className="add-back-button"
                    onClick={() => navigate("/")}
                >
                    ← Back to Products
                </button>

                <h1>Add New Product</h1>
                <p className="add-subtitle">
                    Enter the information for your new product.
                </p>

                {error && (
                    <p className="add-error">{error}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="add-form-group">
                        <label htmlFor="name">Product Name</label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="e.g. Wireless Headphones"
                            required
                        />
                    </div>

                    <div className="add-form-row">
                        <div className="add-form-group">
                            <label htmlFor="price">Price (Rs.)</label>
                            <input
                                id="price"
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>

                        <div className="add-form-group">
                            <label htmlFor="stock">Stock</label>
                            <input
                                id="stock"
                                type="number"
                                name="stock"
                                value={formData.stock}
                                onChange={handleChange}
                                min="0"
                                required
                            />
                        </div>
                    </div>

                    <div className="add-form-group">
                        <label htmlFor="category">Category</label>
                        <input
                            id="category"
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            placeholder="e.g. Electronics"
                            required
                        />
                    </div>

                    <div className="add-form-group">
                        <label htmlFor="description">Description</label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe your product..."
                            rows="4"
                        />
                    </div>

                    <div className="add-form-group">
                        <label htmlFor="image">Image URL</label>
                        <input
                            id="image"
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    <div className="add-form-actions">
                        <button
                            type="button"
                            className="add-cancel-button"
                            onClick={() => navigate("/")}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="add-submit-button"
                            disabled={loading}
                        >
                            {loading ? "Adding..." : "Add Product"}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}

export default AddProduct;
