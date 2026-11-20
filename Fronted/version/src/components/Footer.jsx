import React from "react";
import "../style/Footer.css";

function Footer({ companyName = "StudentApp" }) {
    return (
        <footer className="footer">
            <div className="footer-container">
                <span className="footer-brand">&copy; {new Date().getFullYear()} {companyName}. All rights reserved.</span>
                
                <ul className="footer-links">
                    <li><a href="#facebook">facebook</a></li>
                    <li><a href="#about">Linkindin</a></li>
                    <li><a href="#privacy">Git Hub</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </div>
        </footer>
    );
}

export default Footer;