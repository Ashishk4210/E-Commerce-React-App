import { useState } from "react";
import { Link } from "react-router";

const Navbar = () => {
    const [searchBar, setSearchBar] = useState(false);
    const handleSearchBar = () => {
        if(searchBar === false){
            setSearchBar(true);
        }
        else if(searchBar === true){
            setSearchBar(false);
        }
    }  
    const [categories, setCategories] = useState(false);
    const handleCategories = () => {
        if(categories === false){
            setCategories(true);
        }
        else if(categories === true){
            setCategories(false);
        }
    }  
    return (
        <div className="navigation">
            <div className="nav-bar">
                <Link to='/'><h1>The Goods Co.</h1></Link>
                <div className="nav-middle">
                    <p onMouseOver={handleCategories}>Categories</p>
                    <p>Today'sDeals</p>
                    <p>Coupons</p>
                </div>
                <div className="nav-right">
                    <p onClick={handleSearchBar}><ion-icon name="search-outline"></ion-icon></p>
                    <Link to='/wishlist'><p><ion-icon name="heart-outline"></ion-icon></p></Link>
                    <Link to='/cart'><p><ion-icon name="cart-outline"></ion-icon></p></Link>
                    <Link to='account'><p><ion-icon name="person-outline"></ion-icon></p></Link>
                </div>
            </div>
            <div className="search-bar" style={{ display: searchBar ? "block": "none"}}>
                <input type="text" placeholder="Search for Products"/>
                <button disabled>Search</button>
            </div>
            <div className="categories" style={{ display: categories ? "block": "none"}}>
                <ul>
                    <Link to='products/category/all'><li>All Products</li></Link>
                    <Link to='products/category/electronics'><li>Electronics</li></Link>
                    <Link to='products/category/jewelery'><li>Jewelery</li></Link>
                    <Link to="products/category/men's clothing"><li>Men's Clothing</li></Link>
                    <Link to="products/category/women's clothing"><li>Women's Clothing</li></Link>
                </ul>
            </div>
        </div>
    );
}
 
export default Navbar;