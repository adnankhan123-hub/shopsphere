
import { useNavigate } from "react-router-dom";
import "../style/header.css";

function Header({ title = "ShopSphere" }) {
    const navigate = useNavigate();

    return (
        <header className="header">
            <div className="logo">{title}</div>

            <nav>
                <ul className="navList">
                    <li>
                        <button
                            className="navLink"
                            onClick={() => navigate("/")}
                        >
                            Home
                        </button>
                    </li>
                    <li>
                        <a href="#about" className="navLink">
                            About
                        </a>
                    </li>
                    <li>
                        <a href="#contact" className="navLink">
                            Contact
                        </a>
                    </li>
                </ul>
            </nav>

            <button
                type="button"
                onClick={() => navigate("/products/add")}
                style={{
                    display: "block",
                    backgroundColor: "#2563eb",
                    color: "#ffffff",
                    padding: "12px 18px",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontWeight: "bold",
                    minWidth: "150px",
                    flexShrink: 0,
                }}
            >
                + Add New Product
            </button>
        </header>
    );
}

export default Header;
