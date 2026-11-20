import "../style/main.css";
import { useNavigate } from "react-router-dom";
// import AddProduct from "..Pages/AddProduct"
function Main({ products, loading, onAddToCart }) {
    const navigate = useNavigate();
    if (loading) {
        return <p className="loading">Loading products...</p>;
    }

    return (
        <main className="main-content">
            <h1>Our Products</h1>
            <p className="subtitle">
                Discover products for your everyday needs.
            </p>


            {products.length === 0 ? (
                <p>No products found.</p>
            ) : (
                <div className="product-grid">
                    {products.map((product) => (
                        <div
                            className="product-card"
                            key={product._id}
                        >
                            <img
                                className="product-image"
                                src={product.image}
                                alt={product.name}
                            />

                            <div className="product-info">
                                <span className="product-category">
                                    {product.category}
                                </span>

                                <h3>{product.name}</h3>

                                <p className="product-description">
                                    {product.description}
                                </p>

                                <div className="product-bottom">
                                    <strong>
                                        Rs. {product.price.toLocaleString()} PKR
                                    </strong>

                                    <span>
                                        Stock: {product.stock}
                                    </span>
                                </div>

                                <button
                                    className="product-button"
                                    onClick={() => navigate(`/products/${product._id}`)}
                                >
                                    View Product
                                </button>
                                <button
                                    className="add-cart-btn"
                                    onClick={() => onAddToCart(product)}
                                >
                                    Add to Cart
                                </button>

                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}

export default Main;
