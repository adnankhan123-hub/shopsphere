
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./pd.css";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchProduct() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:8080/products/${id}`
                );

                if (!response.ok) {
                    throw new Error("Product not found");
                }

                const data = await response.json();
                setProduct(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);

    async function handleDelete() {
        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) return;

        try {
            console.log("Deleting product ID:", id);

            const response = await fetch(
                `http://localhost:8080/products/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            console.log("Delete response status:", response.status);
            console.log("Delete response data:", data);

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to delete product"
                );
            }

            alert("Product deleted successfully!");

            navigate("/");
        } catch (error) {
            console.error("Delete error:", error);
            alert(error.message);
        }
    }


    if (loading) {
        return (
            <p className="product-message">
                Loading product details...
            </p>
        );
    }

    if (error || !product) {
        return (
            <div className="product-message">
                <p>{error || "Product not found."}</p>

                <button onClick={() => navigate("/")}>
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <div className="product-details">
            <div className="product-image-container">
                <img
                    src={product.image}
                    alt={product.name}
                    className="details-image"
                />
            </div>

            <div className="product-info">
                <button
                    className="back-button"
                    onClick={() => navigate("/")}
                >
                    ← Back to Products
                </button>

                <p className="product-category">
                    {product.category}
                </p>

                <h1>{product.name}</h1>

                <h2>
                    Rs. {product.price?.toLocaleString()}
                </h2>

                <p className="product-description">
                    {product.description ||
                        "No description available."}
                </p>

                <p className="product-stock">
                    {product.stock > 0
                        ? `In Stock: ${product.stock} items`
                        : "Out of Stock"}
                </p>

                <div className="product-actions">
                    <button
                        className="edit-button"
                        onClick={() =>
                            navigate(`/products/${product._id}/edit`)
                        }
                    >
                        Edit Product
                    </button>

                    <button
                        className="delete-button"
                        onClick={handleDelete}
                    >
                        Delete Product
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductDetails;
