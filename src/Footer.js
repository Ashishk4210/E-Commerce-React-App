const Footer = () => {
    return (
        <div className="footer">
            <h1>Curated for you. <br /> Made to <span>inspire.</span></h1>
            <div className="footer-container">
                <ul>
                    <li><h2>The Goods Co.</h2></li>
                    <li>Quality, convenience, and a better shopping experience.</li>
                </ul>
                <ul>
                    <li><h2>Shop</h2></li>
                    <li>All Products</li>
                    <li>New Arrivals</li>
                    <li>Best Sellers</li>
                    <li>Special Offers</li>
                </ul>
                <ul>
                    <li><h2>Customer Support</h2></li>
                    <li>Contact Us</li>
                    <li>FAQs</li>
                    <li>Shipping Information</li>
                    <li>Return and Refunds</li>
                    <li>Track Order</li>
                </ul>
            </div>
            <h2>Stay in the loop</h2>
            <p>Get Updates on new arrivals and exclusive offers</p>
            <input type="text" placeholder="Enter your email address"/>
            <div className="copyright">
                <p>Copyright 2026 LOGO. All rights reserved.</p>
                <p>Privacy-Terms</p>
            </div>
        </div>
    );
}
 
export default Footer;