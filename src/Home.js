import { Link } from "react-router";
import useFetch from "./useFetch";
import { useState } from "react";

const Home = () => {
    const {data: products} = useFetch('https://fakestoreapi.com/products');
    const featured = products?.slice(0,5) || [];

    

    return (
        <div className="home">
            <div className="banner">
                <h1>Find Your Next Favourite.</h1>
                <p>Explore. Discover. Shop.</p>
                <p>Discover handpicked products across categories, bringing your everyday favourites closer than ever.</p>
                <Link><p>SHOP THE COLLECTION<ion-icon name="arrow-forward-outline"></ion-icon></p></Link>
            </div>
            <div className="featured">
                <h1>Featured products</h1>
                {featured.map(product => (
                    <div className="product-preview" key={product.id}>
                        <Link to={'/products/'+ product.id}><img src={product.image} alt={product.title} /></Link>
                        <h3>{ product.title }</h3>
                        <p>${ product.price }</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
 
export default Home;