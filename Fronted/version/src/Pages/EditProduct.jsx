
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./editProduct.css";

function EditProduct() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        price: "",
        category: "",
        stock: "",
        description: "",
        image: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch the existing product
    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:8080/products/${id}`
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message || "Failed to fetch product"
                    );
                }

                setFormData({
                    name: data.name || "",
                    price: data.price ?? "",
                    category: data.category || "",
                    stock: data.stock ?? "",
                    description: data.description || "",
                    image: data.image || "",
                });
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    // Update form values when the user types
    function handleChange(event) {
        const { name, value } = event.target;

        setFormData((previousData) => ({
            ...previousData,
            [name]: value,
        }));
    }

    // Save updated product
    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setSaving(true);
            setError("");
            setSuccess("");

            const updatedProduct = {
                ...formData,
                price: Number(formData.price),
                stock: Number(formData.stock),
            };

            const response = await fetch(
                `http://localhost:8080/products/${id}`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(updatedProduct),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to update product"
                );
            }

            setSuccess("Product updated successfully!");

            // Open the updated product details
            setTimeout(() => {
                navigate(`/products/${id}`);
            }, 800);
        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <p className="edit-message">
                Loading product information...
            </p>
        );
    }

    if (error && !formData.name) {
        return (
            <div className="edit-message">
                <p>{error}</p>
                <button onClick={() => navigate("/")}>
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <div className="edit-product-container">
            <div className="edit-product-card">
                <button
                    type="button"
                    className="edit-back-button"
                    onClick={() => navigate(`/products/${id}`)}
                >
                    ← Back to Product
                </button>

                <h1>Edit Product</h1>
                <p className="edit-subtitle">
                    Update your product information below.
                </p>

                {error && (
                    <p className="edit-error">{error}</p>
                )}

                {success && (
                    <p className="edit-success">{success}</p>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="edit-form-group">
                        <label htmlFor="name">
                            Product Name
                        </label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="edit-form-row">
                        <div className="edit-form-group">
                            <label htmlFor="price">
                                Price (Rs.)
                            </label>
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

                        <div className="edit-form-group">
                            <label htmlFor="stock">
                                Stock Quantity
                            </label>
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

                    <div className="edit-form-group">
                        <label htmlFor="category">
                            Category
                        </label>
                        <input
                            id="category"
                            type="text"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="edit-form-group">
                        <label htmlFor="description">
                            Description
                        </label>
                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows="4"
                        />
                    </div>

                    <div className="edit-form-group">
                        <label htmlFor="image">
                            Image URL
                        </label>
                        <input
                            id="image"
                            type="url"
                            name="image"
                            value={formData.image}
                            onChange={handleChange}
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>

                    {formData.image && (
                        <div className="edit-image-preview">
                            <p>Image Preview</p>
                            <img
                                src={formData.image}
                                alt="Product preview"
                                onError={(event) => {
                                    event.currentTarget.style.display =
                                        "none";
                                }}
                            />
                        </div>
                    )}

                    <div className="edit-form-actions">
                        <button
                            type="button"
                            className="edit-cancel-button"
                            onClick={() =>
                                navigate(`/products/${id}`)
                            }
                            disabled={saving}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="edit-save-button"
                            disabled={saving}
                        >
                            {saving
                                ? "Saving..."
                                : "Save Changes"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default EditProduct;
